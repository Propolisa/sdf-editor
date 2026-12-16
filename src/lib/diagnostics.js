// What a device's GPU offers and which paths the editor takes on it, as plain text to read or send in a bug report.
const PRECISIONS = ['HIGH_FLOAT', 'MEDIUM_FLOAT', 'HIGH_INT', 'MEDIUM_INT']

function webgl(gl) {
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const precision = (stage) =>
    PRECISIONS.map((p) => {
      const f = gl.getShaderPrecisionFormat(gl[stage], gl[p])
      return `${p.toLowerCase()} ${f.rangeMin}/${f.rangeMax}/${f.precision}`
    }).join(', ')
  return {
    renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    vendor: info ? gl.getParameter(info.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR),
    version: gl.getParameter(gl.VERSION),
    glsl: gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
    'max texture': gl.getParameter(gl.MAX_TEXTURE_SIZE),
    'fragment precision (min/max/bits)': precision('FRAGMENT_SHADER'),
    'vertex precision (min/max/bits)': precision('VERTEX_SHADER'),
    extensions: gl.getSupportedExtensions().join(' '),
  }
}

function webgpu(engine) {
  const info = engine._adapterInfo ?? {}
  const limits = engine._device?.limits ?? {}
  return {
    renderer: [info.vendor, info.architecture, info.device, info.description].filter(Boolean).join(' '),
    'max texture': limits.maxTextureDimension2D,
    'max storage buffer': limits.maxStorageBufferBindingSize,
    features: [...(engine._device?.features ?? [])].join(' '),
  }
}

/** engine: the editor's Babylon engine; raymarcher: its main raymarcher; paths: the editor's switches */
export function diagnose({ engine, raymarcher, paths }) {
  // a WebGPU engine still starting has no caps yet
  const caps = engine.getCaps() ?? {}
  const stats = raymarcher?.stats()
  return {
    device: engine.isWebGPU ? 'WebGPU' : `WebGL ${engine.webGLVersion}`,
    ...(engine.isWebGPU ? webgpu(engine) : webgl(engine._gl)),
    'float render targets': caps.textureFloatRender,
    'half float render targets': caps.textureHalfFloatRender,
    'march target': engine.isWebGPU ? 'rgba32float' : 'RGBA32UI (float bits)',
    'meshes hide the SDF': raymarcher?.occluding?.() ?? 'n/a',
    'canvas (CSS px)': `${engine.getRenderingCanvas().clientWidth} x ${engine.getRenderingCanvas().clientHeight}, device pixel ratio ${devicePixelRatio}`,
    'render size': `${engine.getRenderWidth()} x ${engine.getRenderHeight()}, hardware scaling ${engine.getHardwareScalingLevel()}`,
    'march size': stats ? `${stats.size.width} x ${stats.size.height}` : 'n/a',
    shader: stats?.shader ?? 'n/a',
    'own shader check': stats?.check ?? 'n/a',
    'shader error': stats?.error ?? 'none',
    'program texels': stats?.texels ?? 'n/a',
    cells: stats?.cells ?? 'n/a',
    ...Object.fromEntries(Object.entries(paths).map(([k, v]) => [k, String(v)])),
    'user agent': navigator.userAgent,
  }
}
