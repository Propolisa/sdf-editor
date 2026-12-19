import { DUAL_CONTOURING } from './dual-contouring.wgsl.js'

const BUFFERS = ['grid', 'counts', 'scanArgs', 'listArgs', 'blocks', 'cellGeneration', 'vertexOfCell', 'activeCells',
  'crossings', 'positions', 'normals', 'indices', 'crossingSamples', 'crossingPoints', 'crossingNormals', 'quadrics',
  'cellEdgeCrossings', 'level']
const PASSES = {
  refineBlocks: ['grid', 'counts', 'scanArgs', 'blocks', 'level'],
  scanBricks: ['grid', 'counts', 'listArgs', 'blocks', 'cellGeneration', 'vertexOfCell', 'activeCells', 'crossings',
    'crossingSamples'],
  placeCrossings: ['grid', 'counts', 'vertexOfCell', 'crossings', 'crossingSamples', 'crossingPoints', 'crossingNormals',
    'cellGeneration', 'cellEdgeCrossings'],
  placeVertices: ['grid', 'counts', 'activeCells', 'positions', 'normals', 'quadrics', 'crossingPoints', 'crossingNormals',
    'cellEdgeCrossings'],
  joinQuads: ['grid', 'counts', 'vertexOfCell', 'crossings', 'positions', 'indices'],
}
const ARGS_OF = { scanBricks: ['scanArgs', 0], placeCrossings: ['listArgs', 0], placeVertices: ['listArgs', 12], joinQuads: ['listArgs', 0] }
const MAX_POINTS = 512
/** where a cell's vertex goes, as PLACE_* in dual-contouring.wgsl.js */
export const PLACEMENTS = ['mass', 'projected', 'regularised', 'qef', 'surface']
const DISPATCH_ROW = 256
// (WebGPU's usage flags by value, so the module loads where WebGPU is missing)
const STORAGE = 0x80 | 0x04 | 0x08
const ARGS = 0x80 | 0x100 | 0x08
const UNIFORM = 0x40 | 0x08

/** The levels of blocks over a grid of `bricks` a side: level k's blocks are 4^k bricks a side, the top one block
 * covering the grid. Answers each level's most blocks and where its list starts. */
export function blockLevels(bricks) {
  const levels = []
  let start = 0
  for (let k = 0; k <= 1 || 4 ** (k - 1) < bricks; k++) {
    const most = Math.ceil(bricks / 4 ** k) ** 3
    levels.push({ most, start })
    start += most
  }
  return levels
}

/**
 * Meshes the zero set of a signed distance field on a WebGPU device by dual contouring.
 * `field` is WGSL defining `fn sdf(p: vec3f) -> f32` and `fn sdfNormal(p: vec3f, h: f32) -> vec3f`, with any
 * bindings it needs in group 1, given to encode as `fieldEntries`.
 */
export async function createDualContouring(device, { field }) {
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
  const levelBuffers = []
  let generation = 0

  /**
   * Records the passes into `encoder` for a grid of `points` a side, `spacing` apart, whose point 0 is point `first`
   * of a larger grid from `origin`; tiles of that grid stepping by points - 2 join without seams.
   * lipschitz: a bound on the field's gradient, for culling; zeroSteps: bisections finding each crossing;
   * fieldChecks: whether the field picks quads' diagonals and thin features' vertices (2 samples a quad, a few a
   * vertex); placement: one of PLACEMENTS, regularisation its weight for 'regularised'; timer(pass):
   * timestampWrites for a pass, or undefined.
   */
  function encode(encoder, { origin, spacing, points, first = [0, 0, 0], lipschitz = 1, zeroSteps = 4, fieldChecks = true, placement = 'qef', regularisation = 0.05, fieldEntries = [], timer = () => undefined }) {
    if (points > MAX_POINTS) throw new Error(`a grid of at most ${MAX_POINTS} points a side`)
    const cells = points ** 3
    const levels = blockLevels(Math.ceil(points / 4))
    const largest = Math.min(device.limits.maxBufferSize, device.limits.maxStorageBufferBindingSize)
    if (4 * cells > largest) throw new Error(`a grid of ${points} points a side needs buffers of ${4 * cells} bytes, over this device's ${largest}`)
    // a surface crosses each cell slab about once: lists hold 8 such slabs a side, as far as the device's buffers allow
    const listed = Math.min(cells, 8 * 3 * points * points, Math.floor(largest / 48))

    // generation marks start at zero once and are never cleared: each run marks with a new generation
    const marksBefore = buffers.cellGeneration
    bufferOf('cellGeneration', 4 * cells)
    generation = buffers.cellGeneration === marksBefore ? generation + 1 : 1
    const grid = new ArrayBuffer(64)
    new Float32Array(grid, 0, 4).set([...origin, spacing])
    new Int32Array(grid, 16, 3).set(first)
    new Uint32Array(grid, 28, 2).set([points, generation])
    new Float32Array(grid, 36, 1).set([lipschitz])
    if (!PLACEMENTS.includes(placement)) throw new Error(`placement is one of ${PLACEMENTS.join(', ')}`)
    new Uint32Array(grid, 40, 3).set([zeroSteps, fieldChecks ? 1 : 0, PLACEMENTS.indexOf(placement)])
    new Float32Array(grid, 52, 1).set([regularisation])
    device.queue.writeBuffer(bufferOf('grid', 64, UNIFORM), 0, grid)
    // the top level's one block, the grid's whole, is live
    const top = levels.length - 1
    const counts = new Uint32Array(12)
    counts[4 + top] = 1
    device.queue.writeBuffer(bufferOf('counts', 48), 0, counts)
    const { start: topStart, most } = levels[top]
    device.queue.writeBuffer(bufferOf('blocks', 4 * (topStart + most)), 4 * topStart, new Uint32Array([0]))
    device.queue.writeBuffer(bufferOf('scanArgs', 12, ARGS), 0, new Uint32Array([0, 0, 1]))
    device.queue.writeBuffer(bufferOf('listArgs', 24, ARGS), 0, new Uint32Array([0, 0, 1, 0, 0, 1]))
    bufferOf('vertexOfCell', 4 * cells)
    bufferOf('activeCells', 4 * listed)
    bufferOf('crossings', 4 * listed)
    bufferOf('positions', 16 * listed, STORAGE | GPUBufferUsage.VERTEX)
    bufferOf('normals', 16 * listed, STORAGE | GPUBufferUsage.VERTEX)
    bufferOf('indices', 24 * listed, STORAGE | GPUBufferUsage.INDEX)
    bufferOf('quadrics', 48 * listed)
    bufferOf('crossingSamples', 8 * listed)
    bufferOf('crossingPoints', 16 * listed)
    bufferOf('crossingNormals', 16 * listed)
    bufferOf('cellEdgeCrossings', 48 * listed)

    const run = (name, dispatch) => {
      const pass = encoder.beginComputePass({ timestampWrites: timer(name) })
      const pipeline = pipelines[name]
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: PASSES[name].map((buffer) => ({ binding: BUFFERS.indexOf(buffer), resource: { buffer: buffers[buffer] } })),
      }))
      if (fieldEntries.length) pass.setBindGroup(1, device.createBindGroup({ layout: pipeline.getBindGroupLayout(1), entries: fieldEntries }))
      dispatch(pass)
      pass.end()
    }
    // each level's live blocks refine into the next's, down to bricks, sampling the field once a child
    for (let k = top; k > 0; k--) {
      levelBuffers[k] ??= device.createBuffer({ size: 16, usage: UNIFORM })
      device.queue.writeBuffer(levelBuffers[k], 0, new Uint32Array([k, levels[k].start, levels[k - 1].start]))
      buffers.level = levelBuffers[k]
      const groups = levels[k].most
      run('refineBlocks', (pass) => pass.dispatchWorkgroups(Math.min(groups, DISPATCH_ROW), Math.ceil(groups / DISPATCH_ROW)))
    }
    for (const name of Object.keys(ARGS_OF)) run(name, (pass) => pass.dispatchWorkgroupsIndirect(buffers[ARGS_OF[name][0]], ARGS_OF[name][1]))
    return { listed }
  }

  /** Meshes and reads the mesh back: { positions, normals (xyzw), indices, cells (each vertex's cell index),
   * vertices, triangles }. */
  async function mesh(options) {
    const encoder = device.createCommandEncoder()
    const { listed } = encode(encoder, options)
    device.queue.submit([encoder.finish()])
    const { vertices, triangles } = await counted(listed)
    const [positions, normals, indices, cells] = await Promise.all([
      read('positions', 16 * vertices, Float32Array),
      read('normals', 16 * vertices, Float32Array),
      read('indices', 12 * triangles, Uint32Array),
      read('activeCells', 4 * vertices, Uint32Array),
    ])
    return { positions, normals, indices, cells, vertices, triangles }
  }

  /** The counts of the last run submitted, checked against the lists it had: { vertices, triangles }. */
  async function counted(listed) {
    const [vertices, triangles, crossings] = await read('counts', 12, Uint32Array)
    if (crossings > listed || vertices > listed) throw new Error('the surface is too detailed for this grid\'s lists')
    return { vertices, triangles }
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
      for (const buffer of [...Object.values(buffers), ...levelBuffers]) buffer?.destroy()
    },
  }
}
