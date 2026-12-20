// Box, circle and lasso select as Blender's (and Aya's): B waits for a press then draws a box, C paints with a circle
// (the wheel resizes it, Return or the right button ends it), Ctrl right drag draws a lasso. The left button adds, the
// middle or Shift subtracts. Hits come from the shapes' ids in the march's picture, read once a gesture.
import { shallowRef } from 'vue'

// what SelectGesture.vue draws, in client pixels: { kind: 'box' | 'circle' | 'lasso' | 'cross', ..., subtract }
export const gesture = shallowRef(null)

const rectOf = (a, b) => ({ x0: Math.min(a.x, b.x), y0: Math.min(a.y, b.y), x1: Math.max(a.x, b.x), y1: Math.max(a.y, b.y) })
const combine = (start, hits, mode) => (mode === 'subtract' ? start.filter((id) => !hits.has(id)) : [...new Set([...(mode === 'add' ? start : []), ...hits])])

function inLasso(points, x, y) {
  let inside = false
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i], [xj, yj] = points[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

/** region(): the element of the viewport the gestures act in; state: the editor's selection; picture(): the march's ids, { width, height, ids } rows
 * from the top, or null. Returns { box(), circle(), stop() } */
export function createSelectGestures({ region, state, picture }) {
  let pointer = { x: 0, y: 0 }, active = null
  const at = (e) => ({ x: e.clientX, y: e.clientY })

  // the ids under the client region bounds whose pixel centres pass test(x, y)
  function hits(read, { x0, y0, x1, y1 }, test) {
    const found = new Set()
    if (!read) return found
    const r = region().getBoundingClientRect(), sx = read.width / r.width, sy = read.height / r.height
    const left = Math.max(0, Math.floor((x0 - r.left) * sx)), right = Math.min(read.width, Math.ceil((x1 - r.left) * sx))
    const top = Math.max(0, Math.floor((y0 - r.top) * sy)), bottom = Math.min(read.height, Math.ceil((y1 - r.top) * sy))
    for (let y = top; y < bottom; y++)
      for (let x = left; x < right; x++) {
        const id = read.ids[y * read.width + x]
        if (id && !found.has(id) && test(r.left + (x + 0.5) / sx, r.top + (y + 0.5) / sy)) found.add(id)
      }
    return found
  }
  // the gesture drawn clipped to the view; a circle or the waiting cross only while the pointer is over it
  const show = (g) => {
    const r = region().getBoundingClientRect(), over = pointer.x >= r.left && pointer.x < r.right && pointer.y >= r.top && pointer.y < r.bottom
    gesture.value = over || g.kind === 'box' || g.kind === 'lasso' ? { ...g, area: [r.top, innerWidth - r.right, innerHeight - r.bottom, r.left] } : null
  }
  const select = (ids) => {
    state.selection = ids
    if (!ids.includes(state.selected_shape_id)) state.selected_shape_id = ids.at(-1) ?? 0
  }

  // a modal gesture: its handlers take the window's pointer, wheel and keys before the view's camera
  function run(handlers) {
    const swallow = (fn) => (e) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.clientX !== undefined) pointer = at(e)
      fn?.(e)
    }
    const listeners = {
      pointermove: swallow(handlers.move),
      pointerdown: swallow((e) => (e.button === 2 && !handlers.right ? end(true) : handlers.down?.(e))),
      pointerup: swallow(handlers.up),
      wheel: swallow(handlers.wheel),
      contextmenu: swallow(),
      // the click a drag's release makes would select again what lies under it
      click: swallow(),
      keydown: (e) => {
        if (e.key === 'Escape') swallow(() => end(true))(e)
        else if (e.key === 'Enter') swallow(() => end(false))(e)
      },
    }
    const options = { capture: true, passive: false }
    for (const [type, fn] of Object.entries(listeners)) window.addEventListener(type, fn, options)
    const end = (cancelled) => {
      // the click comes after the release, in the same task
      for (const [type, fn] of Object.entries(listeners)) type === 'click' ? setTimeout(() => window.removeEventListener(type, fn, options)) : window.removeEventListener(type, fn, options)
      gesture.value = null
      active = null
      handlers.end?.(cancelled)
    }
    active = end
    return end
  }

  function box() {
    if (active) return
    const start = state.selection.slice()
    let from = null, mode = 'add', read = null, reading = null
    const draw = () => show(from ? { kind: 'box', ...rectOf(from, pointer), subtract: mode === 'subtract' } : { kind: 'cross', ...pointer })
    const apply = () => from && select(combine(start, hits(read, rectOf(from, pointer), () => true), mode))
    run({
      async down(e) {
        if (from) return
        mode = e.button === 1 || e.shiftKey ? 'subtract' : 'add'
        from = pointer
        draw()
        read = await (reading = picture())
      },
      move: () => (draw(), apply()),
      async up() {
        if (!from) return
        read = await reading
        apply()
        active(false)
      },
      end: (cancelled) => cancelled && select(start),
    })
    draw()
  }

  function circle() {
    if (active) return
    let radius = 25, mode = null, read = null
    picture().then((r) => (read = r))
    const draw = () => show({ kind: 'circle', ...pointer, radius, subtract: mode === 'subtract' })
    const paint = () => {
      draw()
      if (!mode || !read) return
      const { x, y } = pointer
      select(combine(state.selection, hits(read, { x0: x - radius, y0: y - radius, x1: x + radius, y1: y + radius }, (px, py) => Math.hypot(px - x, py - y) <= radius), mode))
    }
    run({
      down: (e) => ((mode = e.button === 1 || e.shiftKey ? 'subtract' : 'add'), paint()),
      move: paint,
      up: () => (mode = null),
      wheel: (e) => ((radius = Math.max(4, radius - Math.sign(e.deltaY) * (2 + radius / 10))), draw()),
    })
    draw()
  }

  // Ctrl right drag on the view: a lasso from the press
  async function lasso(e) {
    if (active || e.button !== 2 || !(e.ctrlKey || e.metaKey) || !region().contains(e.target)) return
    e.preventDefault()
    e.stopPropagation()
    pointer = at(e)
    const start = state.selection.slice(), mode = e.shiftKey ? 'subtract' : 'add', points = [[pointer.x, pointer.y]]
    const reading = picture()
    window.addEventListener('contextmenu', (c) => c.preventDefault(), { capture: true, once: true })
    const draw = () => show({ kind: 'lasso', points: points.slice(), subtract: mode === 'subtract' })
    run({
      move: () => (points.push([pointer.x, pointer.y]), draw()),
      async up() {
        active(false)
        if (points.length < 3) return
        const xs = points.map((p) => p[0]), ys = points.map((p) => p[1])
        const bounds = { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }
        select(combine(start, hits(await reading, bounds, (x, y) => inLasso(points, x, y)), mode))
      },
      right: true,
    })
    draw()
  }
  // where the pointer is, for a gesture a key starts
  const track = (e) => (pointer = at(e))
  window.addEventListener('pointerdown', lasso, { capture: true })
  window.addEventListener('pointermove', track, { passive: true })

  return {
    box,
    circle,
    stop() {
      active?.(true)
      window.removeEventListener('pointerdown', lasso, { capture: true })
      window.removeEventListener('pointermove', track)
    },
  }
}
