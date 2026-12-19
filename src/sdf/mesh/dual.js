// A program's surface as a mesh on WebGPU: dual contouring of its distance, each vertex painted with its surface.
import { image, LIPSCHITZ_UNKNOWN } from '../program.js'
import { specialised, interpreter } from '../shader.js'
import { wgsl } from '../dialect/wgsl.js'
import { LIBRARY } from '../gen/library.wgsl.js'
import { CODE as RENDER } from '../gen/raymarch.wgsl.js'
import { createDualContouring } from './dual-contouring.js'
import { createSimplifier } from './simplify.js'
import { DISPATCH_ROWS } from './dual-contouring.wgsl.js'

const SPECIALISE_UP_TO = 2000
// the region meshed when a program has no bound, as one with an unbounded warp
const UNBOUNDED_REGION = [0, 0, 0, 5]
const PROGRAM_TEXTURE = '@group(1) @binding(0) var sdfProgram: texture_2d<f32>;'

/** a program's WGSL, with its distance's gradient in the same walk (sdfNear) when analytic */
export const programCode = (program, analytic = false) =>
  program.length <= SPECIALISE_UP_TO
    ? specialised(wgsl, LIBRARY, program, { gradient: analytic })
    : interpreter(wgsl, LIBRARY, program.ops, { gradient: analytic })

// The normal from the gradient each op gives (src/sdf/gradients), exact where the distance is, in one walk; or from
// the tetrahedral differences h apart, in four. The near form answers within its reach, here a cell (20 h).
const DIFFERENCES = `fn sdfDifferenceNormal(p: vec3f, h: f32) -> vec3f {
  let a = vec3f(1.0, -1.0, -1.0); let b = vec3f(-1.0, -1.0, 1.0); let c = vec3f(-1.0, 1.0, -1.0); let d = vec3f(1.0, 1.0, 1.0);
  return normalize(a * sdfDistance(p + a * h) + b * sdfDistance(p + b * h) + c * sdfDistance(p + c * h) + d * sdfDistance(p + d * h));
}`
const NORMALS = {
  analytic: `fn sdfNormal(p: vec3f, h: f32) -> vec3f {
  let g = sdfNear(p, p, 20.0 * h).near.yzw;
  return select(vec3f(0.0, 1.0, 0.0), normalize(g), dot(g, g) > 0.0);
}`,
  differences: `fn sdfNormal(p: vec3f, h: f32) -> vec3f { return sdfDifferenceNormal(p, h); }`,
}

/** the field dual contouring takes from a program's code (programCode's), its normals from the gradient 'analytic' or
 * 'differences' */
export const fieldOf = (code, gradient = 'differences') => `${PROGRAM_TEXTURE}
${code}
fn sdfAt(p: vec3f, fine: f32) -> f32 { return sdfDistance(p); }
${RENDER}
fn sdf(p: vec3f) -> f32 { return sdfDistance(p); }
${DIFFERENCES}
${NORMALS[gradient]}
`

// Paints each vertex with its surface, and shades it by the field's differences a quarter cell apart there
// (normalStep), as the raymarcher shades: an exact gradient is one-sided at a crease, one vertex cannot shade both
// sides of a sharp one, and a moved or merged vertex's crossings no longer describe it. w keeps the sharp mark.
const paintOf = (field) => `${field}
struct Paint {
  normalStep: f32,
}
@group(0) @binding(4) var<storage, read_write> normals: array<vec4f>;
@group(0) @binding(5) var<uniform> paint: Paint;
@group(0) @binding(0) var<storage, read> positions: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> colours: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> ids: array<f32>;
// [vertices, triangles], as dual contouring or simplification counted them
@group(0) @binding(3) var<storage, read> counts: array<u32, 2>;

${DISPATCH_ROWS}
@compute @workgroup_size(64)
fn paintVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let vertex = dispatchedGroup(group) * 64u + lane;
  if (vertex >= counts[0]) { return; }
  let p = positions[vertex].xyz;
  let surface = sdfSurface(p);
  colours[vertex] = surface.colour;
  ids[vertex] = surface.id;
  normals[vertex] = vec4f(sdfDifferenceNormal(p, paint.normalStep), normals[vertex].w);
}
`

// the most passes timed in one update
const TIMED = 1024

/** A mesher on a WebGPU device. update(program, options) meshes a grid of `points` a side over a sphere's cube
 * [x, y, z, r] (by default the program's bound) into GPU buffers, reading back only the counts: { vertices,
 * triangles, buffers: { positions, normals, colours (xyzw each), ids, indices } }. mesh() also reads the arrays.
 * The buffers are the mesher's own, reused by the next update. Value edits reuse the shaders; structural edits make
 * new ones. Options:
 * - tile: { at: [i, j, k], cells }, only that tile of the grid, cells a side: tiles join the whole without seams.
 * - lipschitz: the field's gradient bound for culling, by default the program's; none culls nothing where it has none proven.
 * - zeroSteps, fieldChecks, placement ('mean', 'qef', 'surface'): quality against speed, as dual-contouring.js
 *   takes them.
 * - gradient: the normals' source, 'analytic' (the ops' own gradients, in one walk of the program) or 'differences'
 *   (four walks).
 * - simplify: { iterations, tolerance (in grid spacings), target (triangles), maxTurn }, edge collapse on the GPU;
 *   tile borders kept.
 * - timed: also measure each pass on the GPU, returned as passes ({ name: ms }) where the device can. */
export function createProgramMesher(device) {
  let made = null
  let texture = null
  let simplifier = null
  const painted = {}
  const paintParams = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })

  async function make(program, gradient) {
    const field = fieldOf(programCode(program, gradient === 'analytic'), gradient)
    if (made?.field === field) return made
    made?.contouring.dispose()
    const [contouring, paint] = await Promise.all([
      createDualContouring(device, { field }),
      device.createComputePipelineAsync({
        layout: 'auto',
        compute: { module: device.createShaderModule({ code: paintOf(field) }), entryPoint: 'paintVertices' },
      }),
    ])
    return (made = { field, contouring, paint })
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

  const timing = device.features.has('timestamp-query') && {
    queries: device.createQuerySet({ type: 'timestamp', count: 2 * TIMED }),
    resolved: device.createBuffer({ size: 16 * TIMED, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }),
  }

  // each pass's timestampWrites, its name kept in names
  const timerOf = (names) => (name) => {
    if (names.length === TIMED) return undefined
    const i = names.push(name) - 1
    return { querySet: timing.queries, beginningOfPassWriteIndex: 2 * i, endOfPassWriteIndex: 2 * i + 1 }
  }

  /** each named pass's GPU time in ms, summed over its runs, from the timestamps the last timed update wrote */
  async function passTimes(names) {
    const stamps = await readBack(device, timing.resolved, BigUint64Array, 4 * names.length)
    const times = {}
    names.forEach((name, i) => (times[name] = (times[name] ?? 0) + Number(stamps[2 * i + 1] - stamps[2 * i]) / 1e6))
    return times
  }

  async function update(program, { points = 128, region = program.bound ?? UNBOUNDED_REGION, tile, lipschitz, zeroSteps, fieldChecks, placement, gradient = 'analytic', simplify, timed = false } = {}) {
    const names = timed && timing ? [] : null
    const timer = names ? timerOf(names) : undefined
    const { contouring, paint } = await make(program, gradient)
    if (simplify?.iterations > 0) simplifier ??= await createSimplifier(device)
    const fieldEntries = [{ binding: 0, resource: programTexture(program).createView() }]
    const [cx, cy, cz, r] = region
    const spacing = (2 * r) / (points - 5)
    const origin = [cx - r - 2 * spacing, cy - r - 2 * spacing, cz - r - 2 * spacing]
    const first = tile ? tile.at.map((i) => i * tile.cells) : [0, 0, 0]
    const tilePoints = tile ? Math.min(tile.cells, ...first.map((f) => points - 2 - f)) + 2 : points
    // with no proven constant nothing is culled
    const bound = lipschitz ?? (program.lipschitz < LIPSCHITZ_UNKNOWN ? program.lipschitz : Infinity)

    const encoder = device.createCommandEncoder()
    const { listed } = contouring.encode(encoder, { origin, spacing, points: tilePoints, first, lipschitz: bound, zeroSteps, fieldChecks, placement, fieldEntries, timer })
    let { positions, normals, indices } = contouring.buffers
    const { counts, quadrics, listArgs } = contouring.buffers
    if (simplify?.iterations > 0) {
      const { iterations, tolerance = 0.25, target, maxTurn } = simplify
      ;({ positions, normals, indices } = simplifier.encode(encoder, {
        mesh: { counts, positions, normals, indices, quadrics }, vertices: listed, triangles: 2 * listed, iterations, tolerance: tolerance * spacing, target, maxTurn, timer, timeEach: timed !== 'whole',
      }))
    }
    device.queue.writeBuffer(paintParams, 0, new Float32Array([0.25 * spacing]))
    const colours = paintBuffer('colours', 16 * listed)
    const ids = paintBuffer('ids', 4 * listed)
    const pass = encoder.beginComputePass({ timestampWrites: timer?.('paintVertices') })
    pass.setPipeline(paint)
    pass.setBindGroup(0, device.createBindGroup({
      layout: paint.getBindGroupLayout(0),
      entries: [positions, colours, ids, counts, normals, paintParams].map((buffer, binding) => ({ binding, resource: { buffer } })),
    }))
    pass.setBindGroup(1, device.createBindGroup({ layout: paint.getBindGroupLayout(1), entries: fieldEntries }))
    pass.dispatchWorkgroupsIndirect(listArgs, 12)
    pass.end()
    if (names) encoder.resolveQuerySet(timing.queries, 0, 2 * names.length, timing.resolved, 0)
    device.queue.submit([encoder.finish()])
    const [{ vertices, triangles }, passes] = await Promise.all([contouring.counted(listed), names ? passTimes(names) : null])
    return {
      passes,
      vertices,
      triangles,
      origin: first.map((f, i) => origin[i] + f * spacing),
      spacing,
      points: tilePoints,
      first,
      simplified: simplify?.iterations > 0,
      buffers: { positions, normals, colours, ids, indices },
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
      result.simplified ? null : readBack(device, made.contouring.buffers.activeCells, Uint32Array, vertices),
    ])
    return { ...result, positions, normals, colours, ids, indices, cells }
  }

  return {
    update,
    mesh,
    dispose() {
      made?.contouring.dispose()
      simplifier?.dispose()
      paintParams.destroy()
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
