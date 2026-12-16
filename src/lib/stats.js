// What the stats panel shows: the render device and engine, frame timings, and each enabled step's own numbers.
import { AbstractEngine, EngineInstrumentation, SceneInstrumentation } from '@babylonjs/core'

const ms = (ns) => (ns > 0 ? ns / 1e6 : undefined)

function deviceOf(engine) {
  if (engine.isWebGPU) {
    const info = engine._adapterInfo ?? {}
    return {
      api: 'WebGPU',
      vendor: info.vendor,
      device: info.description || info.device || info.architecture,
      'max buffer': engine._adapterSupportedLimits?.maxStorageBufferBindingSize,
      'GPU timing': engine._device.features.has('timestamp-query') ? 'timestamp queries' : 'unavailable',
    }
  }
  const gl = engine.getGlInfo()
  return {
    api: `WebGL ${engine.webGLVersion}`,
    vendor: gl.vendor,
    device: gl.renderer,
    'GPU timing': engine.getCaps().timerQuery ? 'timer queries' : 'unavailable',
  }
}

/** sections() → { device, engine, frame, steps }; turns on the timing it reads while it lives */
export function createStats({ scene, raymarcher, surface, settings }) {
  const engine = scene.getEngine()
  engine.enableGPUTimingMeasurements = true
  const gpuFrame = new EngineInstrumentation(engine)
  gpuFrame.captureGPUFrameTime = true
  const frame = new SceneInstrumentation(scene)
  frame.captureFrameTime = true
  frame.captureRenderTime = true
  let marches = { at: performance.now(), count: raymarcher.stats().marches, rate: 0 }

  function marchRate(count) {
    const now = performance.now()
    if (now - marches.at > 1000) marches = { at: now, count, rate: ((count - marches.count) * 1000) / (now - marches.at) }
    return marches.rate
  }

  function steps() {
    const s = settings()
    const out = {}
    if (s.marching) {
      const r = raymarcher.stats()
      out.march = {
        shader: r.shader,
        'program texels': r.texels,
        size: `${r.size.width} × ${r.size.height}`,
        'edge pass': r.edged ? 'on' : 'off',
        'temporal upscaling': r.resolved ? 'on' : 'off',
        'marches a second': marchRate(r.marches).toFixed(1),
        'GPU ms': ms(r.gpu.march),
      }
      out['scene depth'] = { 'GPU ms': ms(r.gpu.depth) }
    }
    const m = s.meshing && surface()?.stats()
    if (m) {
      out.mesh = {
        on: m.on,
        grid: `${m.points}³`,
        vertices: m.vertices,
        triangles: m.triangles,
        'edit to shown ms': m.ms,
        ...Object.fromEntries(Object.entries(m.passes ?? {}).map(([pass, time]) => [`${pass} GPU ms`, time])),
      }
    }
    out['main pass'] = { 'GPU ms': ms(engine.gpuTimeInFrameForMainPass?.counter.lastSecAverage) }
    return out
  }

  return {
    sections: () => ({
      device: deviceOf(engine),
      engine: {
        Babylon: AbstractEngine.Version,
        canvas: `${engine.getRenderingCanvas().width} × ${engine.getRenderingCanvas().height}`,
        'hardware scaling': engine.getHardwareScalingLevel(),
      },
      frame: {
        fps: engine.getFps(),
        'CPU frame ms': frame.frameTimeCounter.lastSecAverage,
        'CPU render ms': frame.renderTimeCounter.lastSecAverage,
        'GPU frame ms': ms(gpuFrame.gpuFrameTimeCounter.lastSecAverage),
      },
      steps: steps(),
    }),
    dispose() {
      gpuFrame.dispose()
      frame.dispose()
      engine.enableGPUTimingMeasurements = false
    },
  }
}
