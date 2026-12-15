import { DUAL_CONTOURING } from './dual-contouring.wgsl.js'

const BUFFERS = ['grid', 'counts', 'scanArgs', 'listArgs', 'liveBricks', 'cellGeneration', 'vertexOfCell',
  'activeCells', 'crossings', 'positions', 'normals', 'indices', 'crossingSamples', 'crossingPoints', 'crossingNormals',
  'cellEdgeMasks', 'cellEdgeCrossings']
const PASSES = {
  findLiveBricks: ['grid', 'counts', 'scanArgs', 'liveBricks'],
  scanBricks: ['grid', 'counts', 'listArgs', 'liveBricks', 'cellGeneration', 'vertexOfCell', 'activeCells',
    'crossings', 'crossingSamples'],
  placeCrossings: ['grid', 'counts', 'vertexOfCell', 'crossings', 'crossingSamples', 'crossingPoints', 'crossingNormals',
    'cellEdgeMasks', 'cellEdgeCrossings'],
  placeVertices: ['grid', 'counts', 'activeCells', 'positions', 'normals', 'cellEdgeMasks', 'cellEdgeCrossings',
    'crossingPoints', 'crossingNormals'],
  joinQuads: ['grid', 'counts', 'vertexOfCell', 'crossings', 'positions', 'indices'],
}
// placeVertices alone reads no field
const SAMPLES_FIELD = new Set(['findLiveBricks', 'scanBricks', 'placeCrossings', 'joinQuads'])
const ARGS_OF = { scanBricks: ['scanArgs', 0], placeCrossings: ['listArgs', 0], placeVertices: ['listArgs', 12], joinQuads: ['listArgs', 0] }
const MAX_POINTS = 512
const STORAGE = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST
const ARGS = GPUBufferUsage.STORAGE | GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_DST

/**
 * Meshes the zero set of a signed distance field on a WebGPU device by dual contouring.
 * `field` is WGSL defining `fn sdf(p: vec3f) -> f32` and `fn sdfNormal(p: vec3f, h: f32) -> vec3f`, with any
 * bindings it needs in group 1, given to encode as `fieldEntries`.
 */
export async function createDualContouring(device, { field, lipschitz = 1 }) {
  const module = device.createShaderModule({ code: `${field}\n${DUAL_CONTOURING}` })
  const pipelines = Object.fromEntries(
    await Promise.all(
      Object.keys(PASSES).map(async (entryPoint) => [
        entryPoint,
        await device.createComputePipelineAsync({ layout: 'auto', compute: { module, entryPoint } }),
      ]),
    ),
  )

  const buffers = {}
  const bufferOf = (name, bytes, usage = STORAGE) => {
    if (buffers[name]?.size >= bytes) return buffers[name]
    buffers[name]?.destroy()
    return (buffers[name] = device.createBuffer({ size: Math.max(16, bytes), usage }))
  }
  let generation = 0

  /** Records the passes (timing each in `timestamps`, a query set of 2 a pass, when given) into `encoder` for a grid of `points` a side from `origin`, `spacing` apart. */
  function encode(encoder, { origin, spacing, points, fieldEntries = [], timestamps }) {
    if (points > MAX_POINTS) throw new Error(`a grid of at most ${MAX_POINTS} points a side`)
    const cells = points ** 3
    const bricks = Math.floor((points + 2) / 4) ** 3
    const largest = Math.min(device.limits.maxBufferSize, device.limits.maxStorageBufferBindingSize)
    if (4 * cells > largest) throw new Error(`a grid of ${points} points a side needs buffers of ${4 * cells} bytes, over this device's ${largest}`)
    // a surface crosses each cell slab about once: lists hold 8 such slabs a side, as far as the device's buffers allow
    const listed = Math.min(cells, 8 * 3 * points * points, Math.floor(largest / 48))

    // generation marks start at zero once and are never cleared: each run marks with a new generation
    const marksBefore = buffers.cellGeneration
    bufferOf('cellGeneration', 4 * cells)
    generation = buffers.cellGeneration === marksBefore ? generation + 1 : 1
    const grid = new ArrayBuffer(32)
    new Float32Array(grid, 0, 4).set([...origin, spacing])
    new Uint32Array(grid, 16, 2).set([points, generation])
    new Float32Array(grid, 24, 1).set([lipschitz])
    device.queue.writeBuffer(bufferOf('grid', 32, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST), 0, grid)
    device.queue.writeBuffer(bufferOf('counts', 16), 0, new Uint32Array(4))
    device.queue.writeBuffer(bufferOf('scanArgs', 12, ARGS), 0, new Uint32Array([0, 0, 1]))
    device.queue.writeBuffer(bufferOf('listArgs', 24, ARGS), 0, new Uint32Array([0, 0, 1, 0, 0, 1]))
    bufferOf('liveBricks', 4 * bricks)
    bufferOf('vertexOfCell', 4 * cells)
    bufferOf('activeCells', 4 * listed)
    bufferOf('crossings', 4 * listed)
    bufferOf('positions', 16 * listed, STORAGE | GPUBufferUsage.VERTEX)
    bufferOf('normals', 16 * listed, STORAGE | GPUBufferUsage.VERTEX)
    bufferOf('indices', 24 * listed, STORAGE | GPUBufferUsage.INDEX)
    bufferOf('crossingSamples', 8 * listed)
    bufferOf('crossingPoints', 16 * listed)
    bufferOf('crossingNormals', 16 * listed)
    bufferOf('cellEdgeMasks', 4 * listed)
    bufferOf('cellEdgeCrossings', 48 * listed)

    Object.entries(PASSES).forEach(([name, uses], i) => {
      const timestampWrites = timestamps && { querySet: timestamps, beginningOfPassWriteIndex: 2 * i, endOfPassWriteIndex: 2 * i + 1 }
      const pass = encoder.beginComputePass({ timestampWrites })
      const pipeline = pipelines[name]
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: uses.map((buffer) => ({ binding: BUFFERS.indexOf(buffer), resource: { buffer: buffers[buffer] } })),
      }))
      if (fieldEntries.length && SAMPLES_FIELD.has(name)) pass.setBindGroup(1, device.createBindGroup({ layout: pipeline.getBindGroupLayout(1), entries: fieldEntries }))
      if (ARGS_OF[name]) pass.dispatchWorkgroupsIndirect(buffers[ARGS_OF[name][0]], ARGS_OF[name][1])
      else pass.dispatchWorkgroups(Math.ceil(bricks / 64))
      pass.end()
    })
    return { listed }
  }

  /** Meshes and reads the mesh back: { positions, normals (xyzw), indices, cells (each vertex's cell index),
   * vertices, triangles }. */
  async function mesh(options) {
    const encoder = device.createCommandEncoder()
    const { listed } = encode(encoder, options)
    device.queue.submit([encoder.finish()])
    const { vertices, triangles } = await counted(listed)
    const crossings = triangles / 2
    const [positions, normals, indices, cells] = await Promise.all([
      read('positions', 16 * vertices, Float32Array),
      read('normals', 16 * vertices, Float32Array),
      read('indices', 24 * crossings, Uint32Array),
      read('activeCells', 4 * vertices, Uint32Array),
    ])
    return { positions, normals, indices, cells, vertices, triangles: 2 * crossings }
  }

  /** The counts of the last run submitted, checked against the lists it had: { vertices, triangles }. */
  async function counted(listed) {
    const [, crossings, vertices] = await read('counts', 12, Uint32Array)
    if (crossings > listed || vertices > listed) throw new Error('the surface is too detailed for this grid\'s lists')
    return { vertices, triangles: 2 * crossings }
  }

  async function read(name, bytes, Type) {
    const size = Math.max(16, Math.ceil(bytes / 4) * 4)
    const staging = device.createBuffer({ size, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
    const encoder = device.createCommandEncoder()
    encoder.copyBufferToBuffer(buffers[name], 0, staging, 0, size)
    device.queue.submit([encoder.finish()])
    await staging.mapAsync(GPUMapMode.READ)
    const values = new Type(staging.getMappedRange().slice(0, bytes))
    staging.destroy()
    return values
  }

  return {
    encode,
    counted,
    mesh,
    buffers,
    dispose() {
      for (const buffer of Object.values(buffers)) buffer.destroy()
    },
  }
}
