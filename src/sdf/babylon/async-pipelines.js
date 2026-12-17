// WebGPU pipelines compiled off the main path: Babylon makes a draw's pipeline at once (createRenderPipeline), so a long
// shader's first draw held every frame while the GPU process compiled it. A shader waiting here is given the descriptor
// Babylon would make for it, taken as another shader draws in the same pass (its states the same) with the device's
// createRenderPipeline caught, and compiled by createRenderPipelineAsync; drawn once that is done, Babylon's own
// creation of the same descriptor finds it made.

/** engine: a WebGPU engine. Returns compile(effect, beside) → a promise true once effect's pipeline is made (false if
 * it fails), taken when beside next draws */
export function asyncPipelines(engine) {
  if (engine._asyncPipelines) return engine._asyncPipelines
  const cache = engine._cacheRenderPipeline, device = engine._device
  const waiting = new Map()
  const get = cache.getRenderPipeline.bind(cache)

  // the descriptor Babylon makes for effect in the pass now drawn, made by its own code with nothing compiled
  function descriptorOf(effect, fillMode, sampleCount, drawn) {
    const create = device.createRenderPipeline
    let descriptor = null
    device.createRenderPipeline = (d) => ((descriptor = d), null)
    try {
      cache._setVertexState(effect)
      cache._createRenderPipeline(effect, cache.constructor._GetTopology(fillMode), sampleCount)
    } finally {
      device.createRenderPipeline = create
      cache._setVertexState(drawn)
    }
    return descriptor
  }

  cache.getRenderPipeline = (fillMode, effect, sampleCount, textureState) => {
    const pipeline = get(fillMode, effect, sampleCount, textureState)
    for (const [own, job] of waiting) {
      if (job.beside !== effect || !own.isReady()) continue
      waiting.delete(own)
      const descriptor = descriptorOf(own, fillMode, pipeline ? sampleCount : 1, effect)
      device.createRenderPipelineAsync(descriptor).then(() => job.done(true), () => job.done(false))
    }
    return pipeline
  }

  return (engine._asyncPipelines = (effect, beside) => new Promise((done) => waiting.set(effect, { beside, done })))
}
