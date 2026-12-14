// In the browser: each op on the same random points and arguments, as WGSL on WebGPU and GLSL on WebGL 2; with the
// library's earlier WGSL body (the reference) where one is given. Driven by tests/sdf-ops.mjs.
const FLOATS = { f32: 1, vec2: 2, vec3: 3, vec4: 4 }
const WGSL_TYPE = { f32: 'f32', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f' }
const GLSL_TYPE = { f32: 'float', vec2: 'vec2', vec3: 'vec3', vec4: 'vec4' }

// the call's arguments read from row i of the data, k floats a row
const readArgs = (params, row, at, type) => {
  let o = 0
  return params.map((p) => {
    const n = FLOATS[p.type]
    const lanes = Array.from({ length: n }, (_, j) => at(`${row} + ${o + j}`))
    o += n
    return n === 1 ? lanes[0] : `${type[p.type]}(${lanes.join(', ')})`
  })
}

async function onWebGpu(device, code, call, params, data, width) {
  const n = data.length / width
  const module = device.createShaderModule({
    code: `${code}
@group(0) @binding(0) var<storage, read> data: array<f32>;
@group(0) @binding(1) var<storage, read_write> result: array<f32>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= ${n}u) { return; }
  result[i] = ${call}(${readArgs(params, `i * ${width}u`, (k) => `data[${k}u]`, WGSL_TYPE).join(', ')});
}`,
  })
  const info = await module.getCompilationInfo()
  const errors = info.messages.filter((m) => m.type === 'error')
  if (errors.length) return { error: errors.map((m) => `${m.lineNum}: ${m.message}`).join('; ') }
  const pipeline = device.createComputePipeline({ layout: 'auto', compute: { module, entryPoint: 'main' } })
  const input = device.createBuffer({ size: data.byteLength, usage: GPUBufferUsage.STORAGE, mappedAtCreation: true })
  new Float32Array(input.getMappedRange()).set(data)
  input.unmap()
  const output = device.createBuffer({ size: 4 * n, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC })
  const read = device.createBuffer({ size: 4 * n, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
  const encoder = device.createCommandEncoder()
  const pass = encoder.beginComputePass()
  pass.setPipeline(pipeline)
  pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: input } }, { binding: 1, resource: { buffer: output } }] }))
  pass.dispatchWorkgroups(Math.ceil(n / 64))
  pass.end()
  encoder.copyBufferToBuffer(output, 0, read, 0, 4 * n)
  device.queue.submit([encoder.finish()])
  await read.mapAsync(GPUMapMode.READ)
  const out = Array.from(new Float32Array(read.getMappedRange()))
  read.unmap()
  return { values: out }
}

function onWebGl(gl, code, call, params, data, width) {
  const n = data.length / width
  const side = Math.ceil(Math.sqrt(n))
  const texels = Math.ceil(data.length / 4)
  const dataWidth = 1024
  const compile = (type, source) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, source)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  const at = (k) => `fetchF(${k})`
  let program
  try {
    program = gl.createProgram()
    gl.attachShader(program, compile(gl.VERTEX_SHADER, `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`))
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D data;
out vec4 result;
float fetchF(int k) { vec4 t = texelFetch(data, ivec2((k / 4) % ${dataWidth}, (k / 4) / ${dataWidth}), 0); int l = k % 4; return l == 0 ? t.x : l == 1 ? t.y : l == 2 ? t.z : t.w; }
${code}
void main() {
  int i = int(gl_FragCoord.y) * ${side} + int(gl_FragCoord.x);
  if (i >= ${n}) { result = vec4(0.0); return; }
  int row = i * ${width};
  result = vec4(${call}(${readArgs(params, 'row', at, GLSL_TYPE).join(', ')}), 0.0, 0.0, 1.0);
}`))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  } catch (e) {
    return { error: e.message }
  }
  const padded = new Float32Array(dataWidth * 4 * Math.ceil(texels / dataWidth))
  padded.set(data)
  const input = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, input)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, dataWidth, padded.length / 4 / dataWidth, 0, gl.RGBA, gl.FLOAT, padded)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  const target = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, target)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, side, side, 0, gl.RGBA, gl.FLOAT, null)
  const fb = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0)
  gl.viewport(0, 0, side, side)
  gl.useProgram(program)
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, input)
  gl.uniform1i(gl.getUniformLocation(program, 'data'), 0)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  const pixels = new Float32Array(side * side * 4)
  gl.readPixels(0, 0, side, side, gl.RGBA, gl.FLOAT, pixels)
  return { values: Array.from({ length: n }, (_, i) => pixels[4 * i]) }
}

/** cases: [{ name, params, data, width, wgsl, glsl, reference }] (wgsl and glsl each the op's code with what it
 * calls) and reference (the earlier body as ref_<name>); answers { name: { wgsl, glsl, reference } } of values or an error. */
export async function run(cases) {
  const adapter = await navigator.gpu.requestAdapter()
  const device = await adapter.requestDevice()
  const gl = document.createElement('canvas').getContext('webgl2')
  gl.getExtension('EXT_color_buffer_float')
  const out = {}
  for (const c of cases) {
    const data = new Float32Array(c.data)
    out[c.name] = {
      wgsl: await onWebGpu(device, c.wgsl, c.name, c.params, data, c.width),
      glsl: onWebGl(gl, c.glsl, c.name, c.params, data, c.width),
      reference: c.reference ? await onWebGpu(device, c.reference, `ref_${c.name}`, c.params, data, c.width) : null,
    }
  }
  return { adapter: adapter.info?.description || adapter.info?.vendor, out }
}
