// In the browser: a program's shader (sdfDistance and sdfSurface) on many points, WGSL on WebGPU and GLSL on WebGL 2.
// Each answers per point [distance, r, g, b, a, id]. Driven by tests/sdf-program-gpu.mjs.
const SIZE = 6

async function onWebGpu(device, code, image, points) {
  const n = points.length / 3
  const module = device.createShaderModule({
    code: `@group(0) @binding(0) var sdfProgram: texture_2d<f32>;
${code}
@group(0) @binding(1) var<storage, read> points: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= ${n}u) { return; }
  let p = vec3f(points[3u * i], points[3u * i + 1u], points[3u * i + 2u]);
  let s = sdfSurface(p);
  result[${SIZE}u * i] = sdfDistance(p);
  result[${SIZE}u * i + 1u] = s.colour.r;
  result[${SIZE}u * i + 2u] = s.colour.g;
  result[${SIZE}u * i + 3u] = s.colour.b;
  result[${SIZE}u * i + 4u] = s.colour.a;
  result[${SIZE}u * i + 5u] = s.id;
}`,
  })
  const errors = (await module.getCompilationInfo()).messages.filter((m) => m.type === 'error')
  if (errors.length) return { error: errors.map((m) => `${m.lineNum}: ${m.message}`).join('; ') }
  const texture = device.createTexture({ size: [image.width, image.height], format: 'rgba32float', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
  device.queue.writeTexture({ texture }, image.data, { bytesPerRow: 16 * image.width }, [image.width, image.height])
  const buffer = (data, usage) => {
    const b = device.createBuffer({ size: data.byteLength, usage, mappedAtCreation: true })
    new Float32Array(b.getMappedRange()).set(data)
    b.unmap()
    return b
  }
  const input = buffer(points, GPUBufferUsage.STORAGE)
  const output = device.createBuffer({ size: 4 * SIZE * n, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC })
  const read = device.createBuffer({ size: 4 * SIZE * n, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
  const pipeline = device.createComputePipeline({ layout: 'auto', compute: { module, entryPoint: 'main' } })
  const encoder = device.createCommandEncoder()
  const pass = encoder.beginComputePass()
  pass.setPipeline(pipeline)
  pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: texture.createView() }, { binding: 1, resource: { buffer: input } }, { binding: 2, resource: { buffer: output } }] }))
  pass.dispatchWorkgroups(Math.ceil(n / 64))
  pass.end()
  encoder.copyBufferToBuffer(output, 0, read, 0, 4 * SIZE * n)
  device.queue.submit([encoder.finish()])
  await read.mapAsync(GPUMapMode.READ)
  const values = Array.from(new Float32Array(read.getMappedRange()))
  read.unmap()
  return { values }
}

function onWebGl(gl, code, image, points) {
  const n = points.length / 3
  const side = Math.ceil(Math.sqrt(n))
  const compile = (type, source) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, source)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  const texture = (width, height, data) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, data)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    return t
  }
  // one pass for distance and id, one for colour
  const passes = [
    'SdfSurface s = sdfSurface(p); result = vec4(sdfDistance(p), s.id, 0.0, 0.0);',
    'result = sdfSurface(p).colour;',
  ]
  const where = new Float32Array(4 * side * side)
  for (let i = 0; i < n; i++) where.set(points.subarray(3 * i, 3 * i + 3), 4 * i)
  const program = texture(image.width, image.height, image.data)
  const input = texture(side, side, where)
  const target = texture(side, side, null)
  const fb = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0)
  gl.viewport(0, 0, side, side)
  const read = []
  for (const body of passes) {
    let p
    try {
      p = gl.createProgram()
      gl.attachShader(p, compile(gl.VERTEX_SHADER, `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`))
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, `#version 300 es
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
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, program)
    gl.uniform1i(gl.getUniformLocation(p, 'sdfProgram'), 0)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, input)
    gl.uniform1i(gl.getUniformLocation(p, 'where'), 1)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    const pixels = new Float32Array(4 * side * side)
    gl.readPixels(0, 0, side, side, gl.RGBA, gl.FLOAT, pixels)
    read.push(pixels)
  }
  const values = []
  for (let i = 0; i < n; i++) values.push(read[0][4 * i], ...read[1].subarray(4 * i, 4 * i + 4), read[0][4 * i + 1])
  return { values }
}

/** cases: [{ name, wgsl, glsl, image, points }] → { name: { wgsl, glsl } } of values or an error */
export async function run(cases) {
  const adapter = await navigator.gpu.requestAdapter()
  const device = await adapter.requestDevice()
  const gl = document.createElement('canvas').getContext('webgl2')
  gl.getExtension('EXT_color_buffer_float')
  const out = {}
  for (const c of cases) {
    const image = { ...c.image, data: new Float32Array(c.image.data) }
    const points = new Float32Array(c.points)
    out[c.name] = { wgsl: await onWebGpu(device, c.wgsl, image, points), glsl: onWebGl(gl, c.glsl, image, points) }
  }
  return out
}
