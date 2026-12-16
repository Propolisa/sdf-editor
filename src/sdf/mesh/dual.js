// A program's surface as a mesh on WebGPU: dual contouring of its distance, each vertex painted with its surface.
import { image } from '../program.js'
import { specialised, interpreter } from '../shader.js'
import { wgsl } from '../dialect/wgsl.js'
import { LIBRARY } from '../gen/library.wgsl.js'
import { CODE as RENDER } from '../gen/raymarch.wgsl.js'
import { createDualContouring, PASS_NAMES } from './dual-contouring.js'
import { DISPATCH_ROWS } from './dual-contouring.wgsl.js'

const SPECIALISE_UP_TO = 2000
// the region meshed when a program has no bound, as one with an unbounded warp
const UNBOUNDED_REGION = [0, 0, 0, 5]
const PROGRAM_TEXTURE = '@group(1) @binding(0) var sdfProgram: texture_2d<f32>;'

export const programCode = (program) =>
  program.length <= SPECIALISE_UP_TO ? specialised(wgsl, LIBRARY, program) : interpreter(wgsl, LIBRARY, program.ops)

export const fieldOf = (code) => `${PROGRAM_TEXTURE}
${code}
fn sdfAt(p: vec3f, fine: f32) -> f32 { return sdfDistance(p); }
${RENDER}
fn sdf(p: vec3f) -> f32 { return sdfDistance(p); }
fn sdfNormal(p: vec3f, h: f32) -> vec3f {
  let a = vec3f(1.0, -1.0, -1.0); let b = vec3f(-1.0, -1.0, 1.0); let c = vec3f(-1.0, 1.0, -1.0); let d = vec3f(1.0, 1.0, 1.0);
  return normalize(a * sdfDistance(p + a * h) + b * sdfDistance(p + b * h) + c * sdfDistance(p + c * h) + d * sdfDistance(p + d * h));
}
`

const paintOf = (code) => `${PROGRAM_TEXTURE}
${code}
@group(0) @binding(0) var<storage, read> positions: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> colours: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> ids: array<f32>;
// [live bricks, crossings, active cells], as dual contouring counted them
@group(0) @binding(3) var<storage, read> counts: array<u32, 3>;

${DISPATCH_ROWS}
@compute @workgroup_size(64)
fn paintVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let vertex = dispatchedGroup(group) * 64u + lane;
  if (vertex >= counts[2]) { return; }
  let surface = sdfSurface(positions[vertex].xyz);
  colours[vertex] = surface.colour;
  ids[vertex] = surface.id;
}
`

/** A mesher on a WebGPU device. update(program, { points, region }) meshes a grid of `points` a side over a sphere's
 * cube [x, y, z, r] (by default the program's bound) into GPU buffers, reading back only the counts: { vertices,
 * triangles, buffers: { positions, normals, colours (xyzw each), ids, indices } }. mesh() also reads the arrays.
 * Value edits reuse the shaders; structural edits make new ones. */
export function createProgramMesher(device, { lipschitz = 1 } = {}) {
  let made = null
  let texture = null
  const painted = {}

  async function make(program) {
    const code = programCode(program)
    if (made?.code === code) return made
    made?.contouring.dispose()
    const [contouring, paint] = await Promise.all([
      createDualContouring(device, { field: fieldOf(code), lipschitz }),
      device.createComputePipelineAsync({
        layout: 'auto',
        compute: { module: device.createShaderModule({ code: paintOf(code) }), entryPoint: 'paintVertices' },
      }),
    ])
    return (made = { code, contouring, paint })
  }

  function programTexture(program) {
    const { width, height, data } = image(program)
    if (!texture || texture.height < height) {
      texture?.destroy()
      texture = device.createTexture({ size: [width, height], format: 'rgba32float', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
    }
    device.queue.writeTexture({ texture }, data, { bytesPerRow: 16 * width }, [width, height])
    return texture
  }

  function paintBuffer(name, bytes) {
    if (painted[name]?.size >= bytes) return painted[name]
    painted[name]?.destroy()
    return (painted[name] = device.createBuffer({ size: bytes, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_SRC }))
  }

  const TIMED = [...PASS_NAMES, 'paintVertices']
  const timing = device.features.has('timestamp-query') && {
    queries: device.createQuerySet({ type: 'timestamp', count: 2 * TIMED.length }),
    resolved: device.createBuffer({ size: 16 * TIMED.length, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }),
  }

  /** each pass's GPU time in ms, from the timestamps the last timed update wrote */
  async function passTimes() {
    const stamps = await readBack(device, timing.resolved, BigUint64Array, 4 * TIMED.length)
    return Object.fromEntries(TIMED.map((name, i) => [name, Number(stamps[2 * i + 1] - stamps[2 * i]) / 1e6]))
  }

  /** timed: also measure each pass on the GPU, returned as passes ({ name: ms }) where the device can */
  async function update(program, { points = 128, region = program.bound ?? UNBOUNDED_REGION, timed = false } = {}) {
    const timestamps = timed && timing ? timing.queries : undefined
    const { contouring, paint } = await make(program)
    const fieldEntries = [{ binding: 0, resource: programTexture(program).createView() }]
    const [cx, cy, cz, r] = region
    const spacing = (2 * r) / (points - 5)
    const origin = [cx - r - 2 * spacing, cy - r - 2 * spacing, cz - r - 2 * spacing]

    const encoder = device.createCommandEncoder()
    const { listed } = contouring.encode(encoder, { origin, spacing, points, fieldEntries, timestamps })
    const { buffers } = contouring
    const colours = paintBuffer('colours', 16 * listed)
    const ids = paintBuffer('ids', 4 * listed)
    const paintIndex = PASS_NAMES.length
    const pass = encoder.beginComputePass(timestamps ? { timestampWrites: { querySet: timestamps, beginningOfPassWriteIndex: 2 * paintIndex, endOfPassWriteIndex: 2 * paintIndex + 1 } } : {})
    pass.setPipeline(paint)
    pass.setBindGroup(0, device.createBindGroup({
      layout: paint.getBindGroupLayout(0),
      entries: [buffers.positions, colours, ids, buffers.counts].map((buffer, binding) => ({ binding, resource: { buffer } })),
    }))
    pass.setBindGroup(1, device.createBindGroup({ layout: paint.getBindGroupLayout(1), entries: fieldEntries }))
    pass.dispatchWorkgroupsIndirect(buffers.listArgs, 12)
    pass.end()
    if (timestamps) encoder.resolveQuerySet(timestamps, 0, 2 * TIMED.length, timing.resolved, 0)
    device.queue.submit([encoder.finish()])
    const [{ vertices, triangles }, passes] = await Promise.all([contouring.counted(listed), timestamps ? passTimes() : null])
    return {
      passes,
      vertices,
      triangles,
      origin,
      spacing,
      buffers: { positions: buffers.positions, normals: buffers.normals, colours, ids, indices: buffers.indices },
    }
  }

  async function mesh(program, options) {
    const result = await update(program, options)
    const { vertices, triangles, buffers } = result
    const [positions, normals, colours, ids, indices, cells] = await Promise.all([
      readBack(device, buffers.positions, Float32Array, 4 * vertices),
      readBack(device, buffers.normals, Float32Array, 4 * vertices),
      readBack(device, buffers.colours, Float32Array, 4 * vertices),
      readBack(device, buffers.ids, Float32Array, vertices),
      readBack(device, buffers.indices, Uint32Array, 3 * triangles),
      readBack(device, made.contouring.buffers.activeCells, Uint32Array, vertices),
    ])
    return { ...result, positions, normals, colours, ids, indices, cells }
  }

  return {
    update,
    mesh,
    dispose() {
      made?.contouring.dispose()
      texture?.destroy()
      for (const buffer of Object.values(painted)) buffer.destroy()
    },
  }
}

async function readBack(device, buffer, Type, length) {
  const bytes = Math.max(16, 4 * length)
  const staging = device.createBuffer({ size: bytes, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
  const encoder = device.createCommandEncoder()
  encoder.copyBufferToBuffer(buffer, 0, staging, 0, bytes)
  device.queue.submit([encoder.finish()])
  await staging.mapAsync(GPUMapMode.READ)
  const values = new Type(staging.getMappedRange().slice(0, 4 * length))
  staging.destroy()
  return values
}
