// At most one frame on the GPU at a time, so input never waits behind frames queued for a slow GPU, and the time from
// an input to the frame that shows it, measured as the GPU finishes that frame.
const KEPT = 30
// frames a draw waits for the GPU at most, so a fence the driver never signals stalls nothing
const PATIENCE = 3

/** engine: the Babylon engine. Call submitted() after each frame is drawn; busy() says whether the last is still on
 * the GPU; input(timeStamp) notes an input event; latency() is the median ms from input to its frame done */
export function createFramePacing(engine) {
  const gl = engine.isWebGPU ? null : engine._gl
  let pending = null
  let since = null
  let waited = 0
  let waiting = 0
  const latencies = []
  const gpuTimes = []
  const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1] ?? null

  function done(inputAt) {
    gpuTimes.push(performance.now() - pending.at)
    if (gpuTimes.length > 5) gpuTimes.shift()
    pending = null
    if (inputAt === null) return
    latencies.push(performance.now() - inputAt)
    if (latencies.length > KEPT) latencies.shift()
  }

  return {
    input(timeStamp) {
      since ??= timeStamp
    },
    submitted() {
      if (pending) return
      const inputAt = since
      since = null
      if (gl) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        gl.flush()
        pending = { sync, inputAt, at: performance.now() }
      } else {
        const p = { inputAt, at: performance.now() }
        pending = p
        engine._device.queue.onSubmittedWorkDone().then(() => pending === p && done(inputAt))
      }
    },
    busy() {
      if (!pending) return false
      // WebGPU's pending frame clears itself when done
      const signalled = !!pending.sync && gl.getSyncParameter(pending.sync, gl.SYNC_STATUS) === gl.SIGNALED
      if (!signalled && waiting < PATIENCE) {
        waiting++
        waited++
        return true
      }
      waiting = 0
      if (pending.sync) gl.deleteSync(pending.sync)
      done(pending.inputAt)
      return false
    },
    /** frames skipped while the GPU finished the last */
    waited: () => waited,
    latency: () => median(latencies),
    /** ms from a frame's submission to the GPU finishing it, the median of the last few */
    gpuTime: () => median(gpuTimes),
  }
}
