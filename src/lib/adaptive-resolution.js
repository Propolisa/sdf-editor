// Dynamic resolution for the march, as a game's dynamic resolution scaler: while the view changes, the share of the
// view's pixels it draws eases toward the most that holds the target frame time, and a still view draws every pixel.
// The share moves smoothly: it falls at once in proportion when frames run long, and otherwise rises toward a ceiling
// with an ease-out, slowing to a stop. A long frame lowers the ceiling, which then creeps back up slowly, so a display
// that waits on its refresh holds the share rather than hunting.
const IDLE_FRAMES = 3
// frame intervals the measure takes the median of, so one hitch moves nothing
const WINDOW = 5
// the share of the gap to the ceiling closed each frame, and the ceiling's rise a frame
const EASE = 0.08
const RECOVERY = 1.0005
const SLOW = 1.15

/** engine: the Babylon engine; floor(): the least share of the view's pixels on a side; frameTime(refresh): the target
 * in ms, given the display's refresh interval. Call frame(changes) once a frame with the raymarcher's count of view
 * changes; size() is the march's size */
export function createAdaptiveResolution({ engine, floor, frameTime }) {
  let measure = null
  let share = floor()
  let ceiling = 1
  let idle = 0
  let seen = -1
  let last = performance.now()
  let refresh = 1000 / 60
  const intervals = []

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
    // a still view's frames come at the display's refresh
    if (idle) {
      refresh = Math.min(refresh * 1.001, interval)
      return
    }
    const target = frameTime(refresh)
    if (took > SLOW * target) {
      ceiling = Math.max(floor(), share * 0.97)
      // a march's cost goes with its pixels, the square of the share
      share *= Math.sqrt(target / took)
    } else share += (ceiling - share) * EASE
    share = Math.min(1, Math.max(floor(), share))
  }

  const current = () => (idle >= IDLE_FRAMES ? 1 : share)
  return {
    frame,
    /** gives the GPU's frame time in ms (null until known), to drive on in place of the gaps between frames */
    measureBy(fn) {
      measure = fn
    },
    /** the share of the view's pixels drawn on a side */
    share: current,
    size() {
      const s = current()
      return { width: Math.max(1, Math.round(engine.getRenderWidth(true) * s)), height: Math.max(1, Math.round(engine.getRenderHeight(true) * s)) }
    },
  }
}
