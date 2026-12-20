// Dynamic resolution for the march, as a game's dynamic resolution scaler: while the view changes, the share of the
// view's pixels it draws eases toward the most that holds the target frame time, and a still view draws every pixel.
// The share moves smoothly: it falls at once in proportion when frames run long, and otherwise rises toward a ceiling
// with an ease-out, slowing to a stop. A long frame lowers the ceiling, which then creeps back up slowly, so a display
// that waits on its refresh holds the share rather than hunting.
// The edges of a smaller march, marched again at the view's resolution, cost more the smaller the march: a long frame
// drops them first, and they come back once the frames have room for what they were measured to cost.
const IDLE_FRAMES = 3
// frame intervals the measure takes the median of, so one hitch moves nothing
const WINDOW = 5
// the share of the gap to the ceiling closed each frame, and the ceiling's rise a frame
const EASE = 0.08
const RECOVERY = 1.0005
const SLOW = 1.15
// the least rise of the share drawn: each new size resamples every pixel, so a moving view keeps one for many frames
const STEP = 0.08

/** engine: the Babylon engine; floor(): the least share of the view's pixels on a side; frameTime(refresh): the target
 * in ms, given the display's refresh interval. Call frame(changes) once a frame with the raymarcher's count of view
 * changes; size() is the march's size */
export function createAdaptiveResolution({ engine, floor, frameTime, view = () => ({ width: engine.getRenderWidth(true), height: engine.getRenderHeight(true) }) }) {
  let measure = null
  let share = floor()
  // the share drawn: it falls with share at once and rises a STEP at a time
  let drawn = share
  let ceiling = 1
  let idle = 0
  let seen = -1
  let last = performance.now()
  const intervals = []
  let edges = true
  // ms the edges were last measured to add, and frames to wait after turning them on or off before measuring again
  let edgeCost = 0
  let withEdges = null
  let settle = 0
  // the display's refresh, from the browser's animation frames: they come at its rate whatever a frame draws, where
  // drawn frames (a still view's at full size) can be far slower
  const ticks = []
  let refresh = 1000 / 60
  let lastTick = null
  let ticking = requestAnimationFrame(function tick(t) {
    if (lastTick !== null) {
      ticks.push(t - lastTick)
      if (ticks.length > 120) ticks.shift()
      refresh = Math.max(4, [...ticks].sort((a, b) => a - b)[Math.floor(ticks.length / 10)])
    }
    lastTick = t
    ticking = requestAnimationFrame(tick)
  })

  function frame(changes) {
    const now = performance.now()
    intervals.push(now - last)
    if (intervals.length > WINDOW) intervals.shift()
    last = now
    idle = changes === seen ? idle + 1 : 0
    seen = changes
    ceiling = Math.min(1, ceiling * RECOVERY)
    const interval = [...intervals].sort((a, b) => a - b)[intervals.length >> 1]
    // the GPU's own time where measured: the gaps between frames include those paced away
    const took = measure?.() ?? interval
    if (idle) return
    const target = frameTime(refresh)
    if (settle > 0 && --settle) return
    if (withEdges !== null) {
      edgeCost = Math.max(0, withEdges - took)
      withEdges = null
    }
    if (edges && took > SLOW * target) {
      edges = false
      withEdges = took
      settle = WINDOW
      return
    }
    if (!edges && took + edgeCost < target / SLOW) {
      edges = true
      settle = WINDOW
      return
    }
    if (took > SLOW * target) {
      ceiling = Math.max(floor(), share * 0.97)
      // a march's cost goes with its pixels, the square of the share
      share *= Math.sqrt(target / took)
    } else share += (ceiling - share) * EASE
    share = Math.min(1, Math.max(floor(), share))
    if (share < drawn || share - drawn >= STEP || share === 1) drawn = share
  }

  const current = () => (idle >= IDLE_FRAMES ? 1 : drawn)
  return {
    frame,
    /** gives the GPU's frame time in ms (null until known), to drive on in place of the gaps between frames */
    measureBy(fn) {
      measure = fn
    },
    dispose: () => cancelAnimationFrame(ticking),
    /** whether the view changed within the last few frames */
    moving: () => idle < IDLE_FRAMES,
    /** whether a smaller march refines its edges at the view's resolution this frame */
    edges: () => edges,
    /** the share of the view's pixels drawn on a side */
    share: current,
    size() {
      const s = current(), { width, height } = view()
      return { width: Math.max(1, Math.round(width * s)), height: Math.max(1, Math.round(height * s)) }
    },
  }
}
