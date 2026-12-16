// In the browser: each scene's program on the GPU with its cells (src/sdf/prune) and with none, by the interpreter
// and the specialised shader, WGSL on WebGPU and GLSL on WebGL 2, at points of its region and near its surface.
// Driven by tests/prune-gpu.mjs.
import { compile, image } from '../src/sdf/program.js'
import { pointEvaluator } from '../src/sdf/evaluate.js'
import { interpreter, specialised } from '../src/sdf/shader.js'
import { pruneCells } from '../src/sdf/prune/prune.cpu.js'
import { createPruner } from '../src/sdf/prune/prune.wgsl.js'
import { cellOf, listOf, noCells, WIDTH } from '../src/sdf/prune/cells.js'
import { wgsl } from '../src/sdf/dialect/wgsl.js'
import { glsl } from '../src/sdf/dialect/glsl.js'
import { LIBRARY as W } from '../src/sdf/gen/library.wgsl.js'
import { LIBRARY as G } from '../src/sdf/gen/library.glsl.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const UNBOUNDED_REGION = [0, 0, 0, 5]
// the device's levels: 16 cells a side, split twice to 256
const GPU_LEVELS = { n: 16, depth: 2 }
const COUNT = 4096
const BUILDS = 3
const rows = (data) => data.length / 4 / WIDTH

async function onWebGpu(device, code, program, cells, points) {
  const module = device.createShaderModule({
    code: `@group(0) @binding(0) var sdfProgram: texture_2d<f32>;
@group(0) @binding(3) var sdfCells: texture_2d<u32>;
${code}
@group(0) @binding(1) var<storage, read> points: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&points) / 3u) { return; }
  let p = vec3f(points[3u * i], points[3u * i + 1u], points[3u * i + 2u]);
  let s = sdfSurface(p);
  result[6u * i] = sdfDistance(p);
  result[6u * i + 1u] = s.colour.r;
  result[6u * i + 2u] = s.colour.g;
  result[6u * i + 3u] = s.colour.b;
  result[6u * i + 4u] = s.colour.a;
  result[6u * i + 5u] = s.id;
}`,
  })
  const errors = (await module.getCompilationInfo()).messages.filter((m) => m.type === 'error')
  if (errors.length) return { error: errors.map((m) => `${m.lineNum}: ${m.message}`).join('; ') }
  const texture = (format, data) => {
    const t = device.createTexture({ size: [WIDTH, rows(data)], format, usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
    device.queue.writeTexture({ texture: t }, data, { bytesPerRow: 16 * WIDTH }, [WIDTH, rows(data)])
    return t
  }
  const { data } = image(program)
  const input = device.createBuffer({ size: points.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST })
  device.queue.writeBuffer(input, 0, points)
  const size = (24 * points.length) / 3
  const output = device.createBuffer({ size, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC })
  const read = device.createBuffer({ size, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
  const pipeline = device.createComputePipeline({ layout: 'auto', compute: { module, entryPoint: 'main' } })
  const encoder = device.createCommandEncoder()
  const pass = encoder.beginComputePass()
  pass.setPipeline(pipeline)
  const entries = [texture('rgba32float', data), input, output, texture('rgba32uint', cells)].map((r, binding) => ({ binding, resource: r instanceof GPUTexture ? r.createView() : { buffer: r } }))
  pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries }))
  pass.dispatchWorkgroups(Math.ceil(points.length / 3 / 64))
  pass.end()
  encoder.copyBufferToBuffer(output, 0, read, 0, size)
  device.queue.submit([encoder.finish()])
  await read.mapAsync(GPUMapMode.READ)
  const values = new Float32Array(read.getMappedRange().slice(0))
  read.unmap()
  return { values }
}

function onWebGl(gl, code, program, cells, points) {
  const n = points.length / 3
  const side = Math.ceil(Math.sqrt(n))
  const compileShader = (type, source) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, source)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  const texture = (width, height, data, integer) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    if (integer) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32UI, width, height, 0, gl.RGBA_INTEGER, gl.UNSIGNED_INT, data)
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, data)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    return t
  }
  const passes = ['SdfSurface s = sdfSurface(p); result = vec4(sdfDistance(p), s.id, 0.0, 0.0);', 'result = sdfSurface(p).colour;']
  const where = new Float32Array(4 * side * side)
  for (let i = 0; i < n; i++) where.set(points.subarray(3 * i, 3 * i + 3), 4 * i)
  const { data } = image(program)
  const textures = { sdfProgram: texture(WIDTH, rows(data), data), sdfCells: texture(WIDTH, rows(cells), cells, true), where: texture(side, side, where) }
  const target = texture(side, side, null)
  gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer())
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0)
  gl.viewport(0, 0, side, side)
  const read = []
  for (const body of passes) {
    const p = gl.createProgram()
    try {
      gl.attachShader(p, compileShader(gl.VERTEX_SHADER, `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`))
      gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;
precision highp int;
${code}
uniform highp sampler2D where;
out vec4 result;
void main() {
  vec3 p = texelFetch(where, ivec2(gl_FragCoord.xy), 0).xyz;
  ${body}
}`))
      gl.linkProgram(p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
    } catch (e) {
      return { error: e.message }
    }
    gl.useProgram(p)
    Object.entries(textures).forEach(([name, t], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.uniform1i(gl.getUniformLocation(p, name), unit)
    })
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    const pixels = new Float32Array(4 * side * side)
    gl.readPixels(0, 0, side, side, gl.RGBA, gl.FLOAT, pixels)
    read.push(pixels)
  }
  Object.values(textures).forEach((t) => gl.deleteTexture(t))
  gl.deleteTexture(target)
  const values = new Float32Array(6 * n)
  for (let i = 0; i < n; i++) values.set([read[0][4 * i], ...read[1].subarray(4 * i, 4 * i + 4), read[0][4 * i + 1]], 6 * i)
  return { values }
}

// per point, against the same shader without cells: whether a near cell's answer is identical, a far cell's bound
// keeps the sign and is no further from the surface; and the largest difference from the CPU's pruned answer
function compare(withCells, whole, cpu, far) {
  let differ = 0
  let beyond = 0
  let fromCpu = 0
  let example = null
  for (let i = 0; i < far.length; i++) {
    const [d, w] = [withCells[6 * i], whole[6 * i]]
    if (far[i]) {
      if (Math.sign(d) !== Math.sign(w) || Math.abs(d) > Math.abs(w)) beyond++
    } else if ([0, 1, 2, 3, 4, 5].some((k) => withCells[6 * i + k] !== whole[6 * i + k])) {
      if (!differ) example = [Array.from(withCells.subarray(6 * i, 6 * i + 6)), Array.from(whole.subarray(6 * i, 6 * i + 6))]
      differ++
    }
    fromCpu = Math.max(fromCpu, Math.abs(d - cpu[i]) / (1 + Math.abs(cpu[i])))
  }
  return { differ, beyond, fromCpu, example }
}

/** names → { name: { cells, results: { 'form target': { differ, beyond, fromCpu } or { error } } } } */
export async function run(names) {
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'low-power' })
  const device = await adapter.requestDevice({ requiredLimits: { maxTextureDimension2D: adapter.limits.maxTextureDimension2D } })
  const gl = document.createElement('canvas').getContext('webgl2')
  gl.getExtension('EXT_color_buffer_float')
  const out = { adapter: `${adapter.info?.vendor} ${adapter.info?.architecture} ${adapter.info?.description}` }
  const pruner = createPruner(device, GPU_LEVELS)
  let seed
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
  for (const name of names) {
    // a scene's points are its own: adding a scene moves no other's
    seed = [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 5)
    const program = compile({ ...SCENES, ...IMPORTED }[name])
    const region = program.bound ?? UNBOUNDED_REGION
    const cells = pruneCells(program, { region })
    const whole = pointEvaluator(program, {})
    const pruned = pointEvaluator(program, { cells })
    const points = new Float32Array(3 * COUNT)
    for (let i = 0; i < COUNT; ) {
      const p = [0, 1, 2].map((k) => Math.fround(region[k] + (2 * random() - 1) * region[3]))
      if (i < COUNT / 2 || Math.abs(whole(...p)) < 0.02 * region[3]) points.set(p, 3 * i++)
    }
    const cpu = Array.from({ length: COUNT }, (_, i) => pruned(...points.subarray(3 * i, 3 * i + 3)))
    const far = Array.from({ length: COUNT }, (_, i) => !listOf(cells, cellOf(cells, ...points.subarray(3 * i, 3 * i + 3)).record)[1])
    const none = noCells(program.length)
    const results = {}
    const forms = { interpreter: (t, lib) => interpreter(t, lib, program.ops, { cells: true }), specialised: (t, lib) => specialised(t, lib, program, { cells: true }) }
    for (const [form, make] of Object.entries(forms)) {
      if (form === 'specialised' && program.length > 2000) continue
      const gpu = await onWebGpu(device, make(wgsl, W), program, cells, points)
      const gpuWhole = await onWebGpu(device, make(wgsl, W), program, none, points)
      results[`${form} wgsl`] = gpu.error ?? gpuWhole.error ? { error: gpu.error ?? gpuWhole.error } : compare(gpu.values, gpuWhole.values, cpu, far)
      const gl1 = onWebGl(gl, make(glsl, G), program, cells, points)
      const glWhole = onWebGl(gl, make(glsl, G), program, none, points)
      results[`${form} glsl`] = gl1.error ?? glWhole.error ? { error: gl1.error ?? glWhole.error } : compare(gl1.values, glWhole.values, cpu, far)
    }
    results['gpu build'] = await builtOnGpu(device, pruner, program, region, points, whole)
    out[name] = { cells: cells.length / 4, results }
  }
  return out
}

// the cells built on the device, read back and run on the CPU: exact in near cells, a bound in far ones, and the
// CPU's build of the same levels wherever both call the cell near or both far (f32 and f64 centres may split a cell
// at the threshold)
async function builtOnGpu(device, pruner, program, region, points, whole) {
  const errors = (await pruner.compilation(program)).messages.filter((m) => m.type === 'error')
  if (errors.length) return { error: errors.map((m) => `${m.lineNum}: ${m.message}`).join('; ') }
  if (program.lipschitz >= 3e38) return { differ: 0, beyond: 0, fromCpu: 0 }
  const times = []
  for (let i = 0; i < BUILDS; i++) {
    const t0 = performance.now()
    pruner.build(program, { region })
    await device.queue.onSubmittedWorkDone()
    times.push(performance.now() - t0)
  }
  const read = device.createBuffer({ size: pruner.cells.size, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
  const encoder = device.createCommandEncoder()
  encoder.copyBufferToBuffer(pruner.cells, 0, read, 0, pruner.cells.size)
  device.queue.submit([encoder.finish()])
  await read.mapAsync(GPUMapMode.READ)
  const cells = new Uint32Array(read.getMappedRange().slice(0))
  read.unmap()
  read.destroy()
  const pruned = pointEvaluator(program, { cells })
  const cpuCells = pruneCells(program, { region, ...GPU_LEVELS })
  const onCpu = pointEvaluator(program, { cells: cpuCells })
  const near = (cs, p) => !!listOf(cs, cellOf(cs, ...p).record)[1]
  let differ = 0
  let beyond = 0
  let fromCpu = 0
  let example = null
  for (let i = 0; i < points.length / 3; i++) {
    const p = points.subarray(3 * i, 3 * i + 3)
    const d = whole(...p)
    const bound = pruned(...p)
    if (near(cells, p) === near(cpuCells, p)) fromCpu = Math.max(fromCpu, Math.abs(bound - onCpu(...p)))
    if (!listOf(cells, cellOf(cells, ...p).record)[1]) {
      if (Math.sign(bound) !== Math.sign(d) || Math.abs(bound) > Math.abs(d)) {
        beyond++
        example ??= { p: [...p], d, bound }
      }
    } else if (bound !== d) {
      differ++
      example ??= { p: [...p], d, bound }
    }
  }
  return { differ, beyond, fromCpu, example, ms: Math.min(...times).toFixed(1) }
}
