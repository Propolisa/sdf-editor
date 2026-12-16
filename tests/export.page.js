// In the browser: exported shaders run as their platforms run them. Shadertoy's GLSL in WebGL 2 under its uniforms and
// main wrapper; compute.toys' WGSL in WebGPU under its prelude (screen texture, time, mouse, custom). Each export draws
// a picture and answers map(p) and colourAt(p) at points. Driven by tests/export-shaders.mjs.

const SHADERTOY = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec3 iResolution;
uniform float iTime;
uniform float iTimeDelta;
uniform float iFrameRate;
uniform int iFrame;
uniform float iChannelTime[4];
uniform vec3 iChannelResolution[4];
uniform vec4 iMouse;
uniform vec4 iDate;
uniform float iSampleRate;
uniform sampler2D iChannel0;
uniform sampler2D iChannel1;
uniform sampler2D iChannel2;
uniform sampler2D iChannel3;
`
const COMPUTE_TOYS = `alias int = i32;
alias uint = u32;
alias float = f32;
alias int2 = vec2<i32>;
alias int3 = vec3<i32>;
alias int4 = vec4<i32>;
alias uint2 = vec2<u32>;
alias uint3 = vec3<u32>;
alias uint4 = vec4<u32>;
alias float2 = vec2<f32>;
alias float3 = vec3<f32>;
alias float4 = vec4<f32>;
alias bool2 = vec2<bool>;
alias bool3 = vec3<bool>;
alias bool4 = vec4<bool>;
alias float2x2 = mat2x2<f32>;
alias float3x3 = mat3x3<f32>;
alias float4x4 = mat4x4<f32>;
struct Time { frame: uint, elapsed: float, delta: float }
struct Mouse { pos: uint2, click: int }
struct Custom { _dummy: float }
struct DispatchInfo { id: uint }
@group(0) @binding(0) var<uniform> time: Time;
@group(0) @binding(1) var<uniform> mouse: Mouse;
@group(0) @binding(2) var<uniform> custom: Custom;
@group(0) @binding(3) var<uniform> dispatch: DispatchInfo;
@group(0) @binding(4) var screen: texture_storage_2d<rgba16float, write>;
`

const lines = (log) => log.split('\n').filter((l) => /ERROR|error/.test(l)).slice(0, 4).join(' | ')

// a GLSL program over the full screen, or the error that stopped it
function glProgram(gl, fragment) {
  const make = (type, source) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, source)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(lines(gl.getShaderInfoLog(s)) || gl.getShaderInfoLog(s))
    return s
  }
  const program = gl.createProgram()
  gl.attachShader(program, make(gl.VERTEX_SHADER, '#version 300 es\nin vec2 at;\nvoid main() { gl_Position = vec4(at, 0.0, 1.0); }'))
  gl.attachShader(program, make(gl.FRAGMENT_SHADER, fragment))
  gl.bindAttribLocation(program, 0, 'at')
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  return program
}
function drawFloats(gl, program, width, height, setup) {
  const target = gl.createTexture()
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, target)
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, width, height)
  const fb = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0)
  gl.viewport(0, 0, width, height)
  gl.useProgram(program)
  setup?.(program)
  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  const out = new Float32Array(4 * width * height)
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.FLOAT, out)
  gl.deleteFramebuffer(fb)
  gl.deleteTexture(target)
  return out
}
// a points texture a fragment reads by its pixel, row-major from the bottom
function pointsTexture(gl, points, side) {
  const data = new Float32Array(4 * side * side)
  for (let i = 0; i < points.length / 3; i++) data.set(points.slice(3 * i, 3 * i + 3), 4 * i)
  const t = gl.createTexture()
  gl.activeTexture(gl.TEXTURE4)
  gl.bindTexture(gl.TEXTURE_2D, t)
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, side, side)
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, side, side, gl.RGBA, gl.FLOAT, data)
  // (a float texture is complete only unfiltered)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  return t
}

/** Shadertoy: the picture (rgb per pixel, bottom row first) and per point [distance, r, g, b] */
function onShadertoy(gl, code, { width, height, points, mouse = [0, 0, 0, 0], picture = true }) {
  const result = {}
  try {
    if (picture) {
      const program = glProgram(gl, `${SHADERTOY}out vec4 shadertoyColour;\n${code}\nvoid main() {\n  vec4 c = vec4(0.0);\n  mainImage(c, gl_FragCoord.xy);\n  shadertoyColour = vec4(c.rgb, 1.0);\n}`)
      result.picture = Array.from(drawFloats(gl, program, width, height, (p) => {
        gl.uniform3f(gl.getUniformLocation(p, 'iResolution'), width, height, 1)
        gl.uniform4f(gl.getUniformLocation(p, 'iMouse'), ...mouse)
      }))
    }
    if (points) {
      const side = Math.ceil(Math.sqrt(points.length / 3))
      const t = pointsTexture(gl, points, side)
      const program = glProgram(gl, `${SHADERTOY}uniform highp sampler2D probePoints;\nout vec4 probeOut;\n${code}\nvoid main() {\n  vec3 p = texelFetch(probePoints, ivec2(gl_FragCoord.xy), 0).xyz;\n  probeOut = vec4(map(p), colourAt(p));\n}`)
      result.values = Array.from(drawFloats(gl, program, side, side, (p) => gl.uniform1i(gl.getUniformLocation(p, 'probePoints'), 4))).slice(0, (4 * points.length) / 3)
      gl.deleteTexture(t)
    }
  } catch (e) {
    result.error = String(e.message ?? e)
  }
  return result
}

const half = (h) => {
  const s = h >> 15 ? -1 : 1, e = (h >> 10) & 31, m = h & 1023
  return e === 0 ? s * m * 2 ** -24 : e === 31 ? (m ? NaN : s * Infinity) : s * (1 + m / 1024) * 2 ** (e - 15)
}
/** compute.toys: the picture (linear rgb per pixel, top row first, as stored) and per point [distance, r, g, b] */
async function onComputeToys(device, code, { width, height, points, mouse = [0, 0], picture = true }) {
  const probe = points
    ? `\n@group(1) @binding(0) var<storage, read> probePoints: array<f32>;\n@group(1) @binding(1) var<storage, read_write> probeOut: array<vec4f>;\n@compute @workgroup_size(64) fn probe(@builtin(global_invocation_id) id: vec3u) {\n  if (id.x >= ${points.length / 3}u) { return; }\n  let p = vec3f(probePoints[3u * id.x], probePoints[3u * id.x + 1u], probePoints[3u * id.x + 2u]);\n  probeOut[id.x] = vec4f(map(p), colourAt(p));\n}\n`
    : ''
  device.pushErrorScope('validation')
  const module = device.createShaderModule({ code: `${COMPUTE_TOYS}${code}${probe}` })
  const errors = (await module.getCompilationInfo()).messages.filter((m) => m.type === 'error')
  if (errors.length) {
    await device.popErrorScope()
    return { error: errors.slice(0, 4).map((m) => `${m.lineNum}: ${m.message}`).join(' | ') }
  }
  const result = {}
  const uniform = (data) => {
    const b = device.createBuffer({ size: Math.max(16, data.byteLength), usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
    device.queue.writeBuffer(b, 0, data)
    return b
  }
  const read = async (source, size, copy) => {
    const r = device.createBuffer({ size, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST })
    const encoder = device.createCommandEncoder()
    copy(encoder, r)
    device.queue.submit([encoder.finish()])
    await r.mapAsync(GPUMapMode.READ)
    const out = r.getMappedRange().slice(0)
    r.unmap()
    return out
  }
  if (picture) {
    const screen = device.createTexture({ size: [width, height], format: 'rgba16float', usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.COPY_SRC })
    // (compute.toys binds every resource of its prelude, used or not)
    const visibility = GPUShaderStage.COMPUTE
    const layout = device.createBindGroupLayout({
      entries: [
        ...[0, 1, 2, 3].map((binding) => ({ binding, visibility, buffer: { type: 'uniform' } })),
        { binding: 4, visibility, storageTexture: { access: 'write-only', format: 'rgba16float' } },
      ],
    })
    const pipeline = device.createComputePipeline({ layout: device.createPipelineLayout({ bindGroupLayouts: [layout] }), compute: { module, entryPoint: 'main_image' } })
    const mouseData = new ArrayBuffer(16)
    new Uint32Array(mouseData, 0, 2).set(mouse)
    const resources = [uniform(new Float32Array([0, 0, 0])), uniform(new Uint8Array(mouseData)), uniform(new Float32Array([0])), uniform(new Uint32Array([0]))]
    const entries = [...resources.map((buffer, binding) => ({ binding, resource: { buffer } })), { binding: 4, resource: screen.createView() }]
    const encoder = device.createCommandEncoder()
    const pass = encoder.beginComputePass()
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, device.createBindGroup({ layout, entries }))
    pass.dispatchWorkgroups(Math.ceil(width / 16), Math.ceil(height / 16))
    pass.end()
    device.queue.submit([encoder.finish()])
    const row = Math.ceil((8 * width) / 256) * 256
    const bytes = await read(screen, row * height, (e, r) => e.copyTextureToBuffer({ texture: screen }, { buffer: r, bytesPerRow: row }, [width, height]))
    const halves = new Uint16Array(bytes)
    const picture = new Array(4 * width * height)
    for (let y = 0; y < height; y++) for (let x = 0; x < 4 * width; x++) picture[4 * width * y + x] = half(halves[(row / 2) * y + x])
    result.picture = picture
  }
  if (points) {
    const n = points.length / 3
    const input = device.createBuffer({ size: 4 * points.length, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST })
    device.queue.writeBuffer(input, 0, new Float32Array(points))
    const output = device.createBuffer({ size: 16 * n, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC })
    const pipeline = device.createComputePipeline({ layout: 'auto', compute: { module, entryPoint: 'probe' } })
    const encoder = device.createCommandEncoder()
    const pass = encoder.beginComputePass()
    pass.setPipeline(pipeline)
    pass.setBindGroup(1, device.createBindGroup({ layout: pipeline.getBindGroupLayout(1), entries: [{ binding: 0, resource: { buffer: input } }, { binding: 1, resource: { buffer: output } }] }))
    pass.dispatchWorkgroups(Math.ceil(n / 64))
    pass.end()
    device.queue.submit([encoder.finish()])
    result.values = Array.from(new Float32Array(await read(output, 16 * n, (e, r) => e.copyBufferToBuffer(output, 0, r, 0, 16 * n))))
  }
  const failure = await device.popErrorScope()
  if (failure) result.error = failure.message
  return result
}

/** the editor's own drawing of a program: its specialised shader and its raymarch (trace, lit) under the same camera,
 * rgb per pixel bottom row first (fragment: the GLSL with sdfDistance, sdfSurface, trace and lit) */
function onEditor(gl, fragment, { width, height, camera }) {
  try {
    const program = glProgram(gl, fragment)
    return { picture: Array.from(drawFloats(gl, program, width, height, (p) => {
      const set = (name, v) => gl[`uniform${v.length}f`](gl.getUniformLocation(p, name), ...v)
      set('size', [width, height])
      for (const [k, v] of Object.entries(camera)) set(k, Array.isArray(v) ? v : [v])
    })) }
  } catch (e) {
    return { error: String(e.message ?? e) }
  }
}

// pictures by case name, rgb bottom row first in display colour, kept here for comparing and the contact sheet
const pictures = new Map()
const displayed = (c, result) => {
  if (!result.picture) return result
  const { width, height } = c
  const rgb = new Float32Array(3 * width * height)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      for (let k = 0; k < 3; k++) {
        const v = c.platform === 'computetoys' ? result.picture[4 * (width * (height - 1 - y) + x) + k] ** (1 / 2.2) : result.picture[4 * (width * y + x) + k]
        rgb[3 * (width * y + x) + k] = v
      }
  pictures.set(c.name, { width, height, rgb })
  const { picture, ...rest } = result
  return rest
}

/** how two pictures differ: the share of pixels off by more than 0.1 in a channel, and the mean difference */
export function compare(a, b) {
  const [p, q] = [pictures.get(a), pictures.get(b)]
  if (!p || !q) return null
  let differ = 0
  let sum = 0
  for (let i = 0; i < p.rgb.length; i += 3) {
    const d = Math.max(...[0, 1, 2].map((k) => Math.abs(p.rgb[i + k] - q.rgb[i + k])))
    if (d > 0.1) differ++
    sum += d
  }
  const n = p.rgb.length / 3
  return { differ: differ / n, mean: sum / n }
}

/** a contact sheet of rows of [label, picture names], drawn into a canvas with the id sheet */
export function sheet(title, rows, columns) {
  const any = pictures.values().next().value
  const [w, h, label, gap] = [any.width, any.height, 150, 18]
  const canvas = Object.assign(document.createElement('canvas'), { id: 'sheet', width: label + columns.length * (w + 4), height: 28 + gap + rows.length * (h + 4) })
  const g = canvas.getContext('2d')
  g.fillStyle = '#1d1f23'
  g.fillRect(0, 0, canvas.width, canvas.height)
  g.fillStyle = '#eee'
  g.font = '600 15px system-ui'
  g.fillText(title, 8, 19)
  g.font = '12px system-ui'
  columns.forEach((c, i) => g.fillText(c, label + i * (w + 4), 28 + 13))
  rows.forEach(([name, names], r) => {
    const top = 28 + gap + r * (h + 4)
    g.fillText(name, 8, top + h / 2)
    names.forEach((n, i) => {
      const p = pictures.get(n)
      if (!p) return
      const image = g.createImageData(w, h)
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++)
          for (let k = 0; k < 3; k++) image.data[4 * (w * y + x) + k] = Math.round(255 * Math.min(1, Math.max(0, p.rgb[3 * (w * (h - 1 - y) + x) + k])))
      for (let i = 3; i < image.data.length; i += 4) image.data[i] = 255
      g.putImageData(image, label + i * (w + 4), top)
    })
  })
  document.body.replaceChildren(canvas)
  document.body.style.margin = '0'
}

export async function run(cases) {
  const gl = document.createElement('canvas').getContext('webgl2')
  gl.getExtension('EXT_color_buffer_float')
  const adapter = await navigator.gpu?.requestAdapter()
  const device = await adapter?.requestDevice()
  const out = {}
  for (const c of cases) {
    const result = c.kind === 'editor' ? onEditor(gl, c.code, c) : c.platform === 'shadertoy' ? onShadertoy(gl, c.code, c) : device ? await onComputeToys(device, c.code, c) : { error: 'no WebGPU' }
    out[c.name] = displayed(c, result)
  }
  return out
}
