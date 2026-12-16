// The box a program's surface lies in: the cells the surface may cross on a coarse grid over the program's bound,
// then on a finer grid over those, each pass's box one cell wider. With it come those cells' centres, so a view can
// fit the surface itself. The coarse box comes at once; a worker measures the fine one, kept by the program's numbers
// so a scene is measured once.
import { distanceOf } from 'src/sdf/evaluate.js'

const UNBOUNDED = [0, 0, 0, 2]
// cells a side of the coarse grid; the fine one has twice as many
const GRID = 16
const KEPT = 256
// a program past this many texels gets its bound's box at once, sparing the page its coarse pass
const QUICK = 2048

const measured = new Map()
const waiting = new Map()
let worker = null
let asked = 0

/** the tightest box known now; then(box) is called once the fine box is measured, if it was not yet */
export function surfaceBox(program, then) {
  const key = keyOf(program)
  if (measured.has(key)) return measured.get(key)
  const fine = measure(program, key)
  if (then) fine.then(then)
  return program.length > QUICK ? unknown(program) : coarseBox(program)
}

/** both passes, at once: for the worker and for Node */
export function fineBox(program) {
  const { sdf, region } = start(program)
  const coarse = region && crossed(sdf, region.lo, region.hi, GRID)
  const fine = coarse && crossed(sdf, coarse.lo, coarse.hi, 2 * GRID)
  return fine ? boxOf(fine) : unknown(program)
}

function coarseBox(program) {
  const { sdf, region } = start(program)
  const coarse = region && crossed(sdf, region.lo, region.hi, GRID)
  return coarse ? boxOf(coarse) : unknown(program)
}

function measure(program, key) {
  if (!waiting.has(key)) {
    worker ??= startWorker()
    const id = ++asked
    // a worker takes the program's data, not its methods (refill)
    const data = Object.fromEntries(Object.entries(program).filter(([, v]) => typeof v !== 'function'))
    waiting.set(key, new Promise((resolve) => worker.pending.set(id, resolve)).then((box) => {
      waiting.delete(key)
      if (measured.size >= KEPT) measured.delete(measured.keys().next().value)
      measured.set(key, box)
      return box
    }))
    worker.postMessage({ id, program: data })
  }
  return waiting.get(key)
}

function startWorker() {
  const started = new Worker(new URL('./surface-box.worker.js', import.meta.url), { type: 'module' })
  started.pending = new Map()
  started.onmessage = ({ data: { id, box } }) => {
    started.pending.get(id)?.(box)
    started.pending.delete(id)
  }
  return started
}

function start(program) {
  const [x, y, z, r] = program.bound && program.bound[3] < 1e30 ? program.bound : UNBOUNDED
  const region = r < 1e-6 ? null : { lo: [x - r, y - r, z - r], hi: [x + r, y + r, z + r] }
  return { sdf: distanceOf(program, { bounds: false }), region }
}

// the cube about the program's bound sphere
const unknown = ({ bound }) => {
  const [x, y, z, r] = bound && bound[3] < 1e30 ? bound : UNBOUNDED
  return { centre: [x, y, z], half: [r, r, r] }
}
const boxOf = ({ lo, hi, points }) => ({ centre: lo.map((l, a) => (l + hi[a]) / 2), half: lo.map((l, a) => (hi[a] - l) / 2), points: Float32Array.from(points) })

// the cells of an n-cell grid over [lo, hi] nearer the surface than half their diagonal: their centres, and their
// extent one cell wider
function crossed(sdf, lo, hi, n) {
  const points = []
  const h = lo.map((l, a) => (hi[a] - l) / n)
  const reach = 0.5 * Math.hypot(...h)
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        const p = [lo[0] + (i + 0.5) * h[0], lo[1] + (j + 0.5) * h[1], lo[2] + (k + 0.5) * h[2]]
        if (Math.abs(sdf(...p)) >= reach) continue
        points.push(...p)
        for (let a = 0; a < 3; a++) {
          min[a] = Math.min(min[a], p[a] - 1.5 * h[a])
          max[a] = Math.max(max[a], p[a] + 1.5 * h[a])
        }
      }
  return min[0] <= max[0] ? { lo: min, hi: max, points } : null
}

function keyOf(program) {
  let hash = 2166136261
  for (const bits of new Uint32Array(program.texels.buffer, program.texels.byteOffset, program.texels.length)) hash = Math.imul(hash ^ bits, 16777619)
  return `${program.structure}|${hash >>> 0}`
}
