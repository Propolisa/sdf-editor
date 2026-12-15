// Headless grab, rotate and scale of a scene node, as a modal tool the host's input drives: pointer(x, y), axis('x' |
// 'y' | 'z'), type(character), confirm(), cancel(). The host gives its camera as view: { toScreen(point) → [x, y],
// ray(x, y) → { origin, dir } }. A node moves by its transform modifier where it has one, else by its points (a
// capsule's ends) about their centre, else by its move modifier (a sphere), a scale also scaling its radii. While the
// tool runs, each change is written as a preview (store.write(next, label, { preview: true })); confirm writes the
// result once, so it undoes as one step.
import { find, setArg } from './edit.js'
import { compose, decompose } from './fields.js'

const AXES = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }
// sizes a uniform scale scales: these numbers, and the vectors some shapes keep as sizes rather than points
const SIZES = new Set(['r', 'r1', 'r2', 'ra', 'rb', 'R', 're', 'e', 'h', 'le'])
const SIZE_VECTORS = { sdBox: ['b'], sdRoundBox: ['b'], sdBoxFrame: ['b'], sdEllipsoid: ['r'], sdPlane: ['n'] }
const isSize = (op, name, v) => (Array.isArray(v) ? SIZE_VECTORS[op]?.includes(name) : SIZES.has(name))
const add = (a, b) => a.map((v, i) => v + b[i])
const sub = (a, b) => a.map((v, i) => v - b[i])
const scale = (a, s) => a.map((v) => v * s)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a) => scale(a, 1 / (Math.hypot(...a) || 1))

// v rotated by angle about the unit axis (Rodrigues)
const rotate = (v, axis, angle) => {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return add(add(scale(v, c), scale(cross(axis, v), s)), scale(axis, dot(axis, v) * (1 - c)))
}

// where a ray meets the plane through point with normal n
const onPlane = ({ origin, dir }, point, n) => add(origin, scale(dir, dot(sub(point, origin), n) / (dot(dir, n) || 1e-12)))

// the point of the line through point along axis nearest the ray
function onAxis({ origin, dir }, point, axis) {
  const w = sub(point, origin)
  const b = dot(axis, dir)
  const denominator = 1 - b * b || 1e-12
  return add(point, scale(axis, (b * dot(dir, w) - dot(axis, w)) / denominator))
}

// the node's placement: its transform modifier, else its vec3 arguments with their centre, else its move modifier (a
// sphere's place)
function placementOf(node) {
  const transform = node.modifiers?.find((m) => m.op === 'opTransform')
  if (transform) return { kind: 'transform', modifier: transform, pivot: decompose(transform.args.transform).position }
  const points = Object.entries(node.args ?? {}).filter(([name, v]) => Array.isArray(v) && v.length === 3 && !isSize(node.op, name, v))
  if (points.length) return { kind: 'points', points, pivot: scale(points.reduce((s, [, p]) => add(s, p), [0, 0, 0]), 1 / points.length) }
  const translate = node.modifiers?.find((m) => m.op === 'opTranslate')
  return translate ? { kind: 'translate', modifier: translate, pivot: translate.args.t } : null
}

/** starts mode ('grab', 'rotate' or 'scale') on node id at pointer [x, y]; null when the node cannot move */
export function startTool({ store, view, id, mode, pointer }) {
  const base = store.read()
  const node = find(base, id)
  const placement = node && placementOf(node)
  if (!placement) return null
  const start = view.ray(...pointer)
  const viewDir = unit(start.dir)
  const pivotScreen = view.toScreen(placement.pivot)
  let axis = null
  let typed = ''
  let last = pointer

  // the change as { offset, angle, factor } from the pointer, or from what was typed
  function amount() {
    const number = typed && Number(typed)
    if (mode === 'grab') {
      if (Number.isFinite(number) && typed) return { offset: scale(AXES[axis] ?? [1, 0, 0], number) }
      const ray = view.ray(...last)
      if (axis) return { offset: sub(onAxis(ray, placement.pivot, AXES[axis]), onAxis(start, placement.pivot, AXES[axis])) }
      return { offset: sub(onPlane(ray, placement.pivot, viewDir), onPlane(start, placement.pivot, viewDir)) }
    }
    if (mode === 'rotate') {
      const turn = axis ? AXES[axis] : viewDir
      // a turn seen from behind its axis runs the other way on screen
      const facing = dot(turn, viewDir) < 0 ? -1 : 1
      if (Number.isFinite(number) && typed) return { axis: turn, angle: (number * Math.PI) / 180 }
      const a0 = Math.atan2(pointer[1] - pivotScreen[1], pointer[0] - pivotScreen[0])
      const a1 = Math.atan2(last[1] - pivotScreen[1], last[0] - pivotScreen[0])
      return { axis: turn, angle: -(a1 - a0) * facing }
    }
    if (Number.isFinite(number) && typed) return { factor: number }
    const d0 = Math.hypot(pointer[0] - pivotScreen[0], pointer[1] - pivotScreen[1]) || 1
    return { factor: Math.hypot(last[0] - pivotScreen[0], last[1] - pivotScreen[1]) / d0 }
  }

  // the scene with the node changed by amount()
  function result() {
    const { offset, axis: turn, angle, factor } = amount()
    const along = axis && AXES[axis]
    if (placement.kind === 'transform') {
      const shown = decompose(placement.modifier.args.transform)
      const next = { ...shown }
      if (offset) next.position = add(shown.position, offset)
      if (angle) next.rotation = shown.rotation.map((d, i) => d + (turn[i] * angle * 180) / Math.PI)
      if (factor) next.scale = shown.scale.map((s, i) => (along && !along[i] ? s : s * factor))
      return setArg(base, placement.modifier.id, 'transform', compose(next))
    }
    let next = base
    if (placement.kind === 'translate') {
      if (offset) next = setArg(next, placement.modifier.id, 't', add(placement.pivot, offset))
    } else for (const [name, p] of placement.points) {
      const local = sub(p, placement.pivot)
      const moved = offset ? add(p, offset)
        : angle ? add(placement.pivot, rotate(local, turn, angle))
        : add(placement.pivot, local.map((v, i) => (along && !along[i] ? v : v * factor)))
      next = setArg(next, id, name, moved)
    }
    // a uniform scale also scales the shape's sizes
    if (factor && !along) {
      for (const [name, v] of Object.entries(node.args)) if (isSize(node.op, name, v)) next = setArg(next, id, name, Array.isArray(v) ? scale(v, factor) : v * factor)
    }
    return next
  }

  const preview = () => store.write(result(), mode, { preview: true })
  return {
    mode,
    pivot: placement.pivot,
    locked: () => axis,
    typed: () => typed,
    pointer(x, y) {
      last = [x, y]
      preview()
    },
    /** locks to an axis, or frees it when that axis is already locked */
    axis(name) {
      axis = axis === name ? null : name
      preview()
    },
    /** a digit, '.', '-' or Backspace, as in Blender's numeric input */
    type(character) {
      typed = character === 'Backspace' ? typed.slice(0, -1) : typed + character
      preview()
    },
    confirm() {
      const next = result()
      store.write(base, mode, { preview: true })
      store.write(next, mode[0].toUpperCase() + mode.slice(1))
    },
    cancel: () => store.write(base, mode, { preview: true }),
  }
}
