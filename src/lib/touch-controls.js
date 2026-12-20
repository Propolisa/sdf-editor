// The viewport's touch gestures, as mobile 3D editors have them. One finger orbits, or moves the selection when it
// starts on it; two fingers pan and pinch-zoom about their centre, or on the selection move, scale and turn it at once.
// A tap selects what is under it, a double tap frames it (or everything), a long press adds it to the selection, a
// two-finger tap asks for its menu. Mouse
// and pen go to the camera as before.
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core'
import { selectOnly, toggle } from './selection.js'
import { screenViewport, verticalFov } from './view-camera.js'

// px a finger may stray and still tap; ms of a long press; ms and px between the taps of a double tap
const SLOP = 8
const LONG_PRESS = 500
// ms within which two fingers that barely moved are a tap
const TWO_TAP = 300
const DOUBLE_TAP = { ms: 300, px: 30 }
// radians of orbit a CSS pixel
const ORBIT = 0.008
// a fling's speed kept each frame, and the least speed it keeps going at
const FRICTION = 0.9
const REST = 1e-4
// snapping, as Blender's increments: within ROTATE_NEAR of a ROTATE_STEP angle, within SCALE_NEAR of a SCALE_STEP
// factor, within MOVE_NEAR of a MOVE_STEP grid line
const ROTATE_STEP = Math.PI / 12
const ROTATE_NEAR = (3 * Math.PI) / 180
const SCALE_STEP = 0.25
const SCALE_NEAR = 0.03
const MOVE_STEP = 0.25
const MOVE_NEAR = 0.02

const snap = (v, step, near) => {
  const nearest = Math.round(v / step) * step
  return Math.abs(v - nearest) < near ? nearest : v
}

/** canvas, scene, camera(): the view and the camera it drives now; pick(x, y): the id under a CSS point, async; state: the editor's (selected_shape_id);
 * redraw(): after the selection moves; frame(id): frames a node, or everything given 0; tool(): the one-finger tool
 * on the selection ('move', 'rotate' or 'scale') */
export function setupTouch({ canvas, scene, camera, pick, state, holder, redraw, frame, tool = () => 'move', onHandle = () => false }) {
  canvas.style.touchAction = 'none'
  const fingers = new Map()
  let gesture = null
  let lastTap = null
  let fling = null

  const local = (e) => {
    const r = canvas.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const centre = () => {
    const all = [...fingers.values()]
    return { x: all.reduce((s, f) => s + f.x, 0) / all.length, y: all.reduce((s, f) => s + f.y, 0) / all.length }
  }
  const spread = () => {
    const [a, b] = [...fingers.values()]
    return { length: Math.hypot(b.x - a.x, b.y - a.y), angle: Math.atan2(b.y - a.y, b.x - a.x) }
  }
  // world units a CSS pixel spans at the camera's target
  const unit = () => (2 * camera().radius * Math.tan(verticalFov(camera()) / 2)) / canvas.clientHeight

  function pan(dx, dy) {
    const right = camera().getDirection(Vector3.Right())
    const up = camera().getDirection(Vector3.Up())
    camera().target.addInPlace(right.scale(-dx * unit())).addInPlace(up.scale(dy * unit()))
  }
  function orbit(dx, dy) {
    camera().alpha -= dx * ORBIT
    camera().beta = Math.min(Math.PI - 0.01, Math.max(0.01, camera().beta - dy * ORBIT))
  }
  // zooms by ratio toward the point under (x, y) on the target's plane, so it stays under the fingers
  function zoom(ratio, x, y) {
    const toward = camera().getDirection(Vector3.Right()).scale((x - canvas.clientWidth / 2) * unit())
    toward.addInPlace(camera().getDirection(Vector3.Up()).scale(-(y - canvas.clientHeight / 2) * unit()))
    camera().target.addInPlace(toward.scale(1 - 1 / ratio))
    camera().radius = Math.max(camera().lowerRadiusLimit ?? 0.01, camera().radius / ratio)
  }

  // the selection's handle and its transform as the gesture found it
  function grab() {
    const mesh = holder.handle()
    if (!mesh) return null
    holder.hold()
    const scale = new Vector3()
    const rotation = new Quaternion()
    const position = new Vector3()
    mesh.getWorldMatrix().decompose(scale, rotation, position)
    const screen = Vector3.Project(position, Matrix.Identity(), camera().getTransformationMatrix(), screenViewport(camera(), canvas.clientWidth, canvas.clientHeight))
    return { mesh, scale, rotation, position, screen }
  }
  // places the selection: moved by (dx, dy) CSS px in the view's plane, turned by angle about the view's axis, scaled
  function place(held, { dx = 0, dy = 0, angle = 0, factor = 1 }) {
    const { mesh } = held
    const along = held.position.subtract(camera().position).length() / camera().radius
    const move = camera().getDirection(Vector3.Right()).scale(dx * unit() * along).add(camera().getDirection(Vector3.Up()).scale(-dy * unit() * along))
    const at = held.position.add(move)
    if (dx || dy) at.set(snap(at.x, MOVE_STEP, MOVE_NEAR), snap(at.y, MOVE_STEP, MOVE_NEAR), snap(at.z, MOVE_STEP, MOVE_NEAR))
    const turn = Quaternion.RotationAxis(camera().getDirection(Vector3.Forward()), -snap(angle, ROTATE_STEP, ROTATE_NEAR))
    mesh.rotationQuaternion ??= Quaternion.FromEulerVector(mesh.rotation)
    mesh.rotationQuaternion.copyFrom(turn.multiply(held.rotation))
    mesh.scaling.copyFrom(held.scale.scale(snap(factor, SCALE_STEP, SCALE_NEAR)))
    mesh.position.copyFrom(at)
    redraw()
  }

  function down(e) {
    // the host holds the sheets too: only a finger on the view itself is the view's
    if (e.pointerType !== 'touch' || e.target !== canvas) return
    // a finger on a handle is the handle's
    if (!fingers.size && onHandle(local(e).x, local(e).y)) return
    e.preventDefault()
    e.stopPropagation()
    // (a pointer the browser no longer tracks cannot be captured)
    try { canvas.setPointerCapture?.(e.pointerId) } catch { /* gone */ }
    fling = null
    const p = local(e)
    fingers.set(e.pointerId, { ...p, start: p, time: e.timeStamp })
    if (fingers.size === 1) {
      const hit = pick(p.x, p.y)
      const started = { kind: 'pending', hit, hitId: undefined, moved: false, last: p, velocity: [0, 0], pressing: setTimeout(() => press(p, hit), LONG_PRESS) }
      hit.then((id) => (started.hitId = id ?? 0))
      gesture = started
    } else if (fingers.size === 2) {
      clearTimeout(gesture?.pressing)
      const hit = gesture?.hit ?? Promise.resolve(0)
      const pair = { kind: 'two', start: spread(), centre: centre(), last: { ...spread(), ...centre() }, velocity: [0, 0], time: e.timeStamp, travel: 0, hit }
      gesture = pair
      // the first finger's pick says whether the pair holds the selection
      hit.then((id) => {
        if (gesture !== pair) return
        const onSelection = !!id && state.selection.includes(id)
        pair.kind = onSelection ? 'transform' : 'camera'
        pair.held = onSelection ? grab() : null
        Object.assign(pair, { start: spread(), centre: centre(), last: { ...spread(), ...centre() } })
      })
    }
  }

  // a long press adds to the selection, or takes the active one out, as Shift+click
  async function press(p, hit) {
    if (!gesture || gesture.moved) return
    const id = await hit
    gesture = { kind: 'done' }
    toggle(state, id)
    navigator.vibrate?.(10)
  }
  // a two-finger tap asks for the node's menu
  const menu = (id, at) => canvas.dispatchEvent(new CustomEvent('node-menu', { bubbles: true, detail: { id, x: at.x, y: at.y } }))

  function move(e) {
    if (e.pointerType !== 'touch' || !fingers.has(e.pointerId)) return
    e.preventDefault()
    e.stopPropagation()
    const finger = fingers.get(e.pointerId)
    Object.assign(finger, local(e))
    if (!gesture) return
    if (fingers.size === 1) one(finger)
    else if (fingers.size === 2) two()
  }

  function one(finger) {
    if (gesture.kind === 'pending') {
      // a drag waits for the pick (a frame or two) to know whether it starts on the selection
      if (Math.hypot(finger.x - finger.start.x, finger.y - finger.start.y) < SLOP || gesture.hitId === undefined) return
      clearTimeout(gesture.pressing)
      gesture.moved = true
      if (gesture.hitId && state.selection.includes(gesture.hitId)) gesture = { kind: 'selection', held: grab(), start: finger.start, last: finger }
      else gesture.kind = 'orbit'
    }
    const dx = finger.x - gesture.last.x
    const dy = finger.y - gesture.last.y
    if (gesture.kind === 'orbit') {
      orbit(dx, dy)
      gesture.velocity = [dx, dy]
    } else if (gesture.kind === 'selection' && gesture.held) {
      const { held, start } = gesture
      const from = { x: start.x - held.screen.x, y: start.y - held.screen.y }
      const to = { x: finger.x - held.screen.x, y: finger.y - held.screen.y }
      const t = tool()
      if (t === 'rotate') place(held, { angle: Math.atan2(to.y, to.x) - Math.atan2(from.y, from.x) })
      else if (t === 'scale') place(held, { factor: Math.hypot(to.x, to.y) / Math.max(1, Math.hypot(from.x, from.y)) })
      else place(held, { dx: finger.x - start.x, dy: finger.y - start.y })
    }
    gesture.last = { x: finger.x, y: finger.y }
  }

  function two() {
    const now = { ...spread(), ...centre() }
    gesture.travel = Math.max(gesture.travel ?? 0, Math.hypot(now.x - gesture.centre.x, now.y - gesture.centre.y), Math.abs(now.length - gesture.start.length))
    if (gesture.kind === 'transform' && gesture.held) {
      place(gesture.held, { dx: now.x - gesture.centre.x, dy: now.y - gesture.centre.y, angle: now.angle - gesture.start.angle, factor: now.length / Math.max(1, gesture.start.length) })
    } else if (gesture.kind === 'camera') {
      const dx = now.x - gesture.last.x
      const dy = now.y - gesture.last.y
      pan(dx, dy)
      zoom(now.length / Math.max(1, gesture.last.length), now.x, now.y)
      gesture.velocity = [dx, dy]
    }
    gesture.last = now
  }

  async function up(e) {
    if (e.pointerType !== 'touch' || !fingers.has(e.pointerId)) return
    e.preventDefault()
    e.stopPropagation()
    const finger = fingers.get(e.pointerId)
    fingers.delete(e.pointerId)
    if (!gesture) return
    clearTimeout(gesture.pressing)
    if (fingers.size === 1 && gesture.hit && gesture.travel < SLOP && e.timeStamp - gesture.time < TWO_TAP) {
      if (gesture.held) holder.release()
      gesture.held = null
      const at = gesture.centre
      gesture.hit.then((id) => menu(id ?? 0, at))
      gesture = { kind: 'done' }
      return
    }
    if (fingers.size === 1) {
      // the finger left stays still until it moves on its own
      const [rest] = fingers.values()
      rest.start = { x: rest.x, y: rest.y }
      gesture = { kind: gesture.kind === 'camera' ? 'orbit' : 'done', last: { ...rest }, velocity: [0, 0] }
      return
    }
    if (fingers.size) return
    const ended = gesture
    gesture = null
    if (ended.held) holder.release()
    if (ended.kind === 'orbit' || ended.kind === 'camera') fling = { kind: ended.kind, velocity: ended.velocity }
    if (ended.kind !== 'pending' || e.type === 'pointercancel') return
    const id = await ended.hit
    // a tap selects at once; a second one soon after, near the first, frames
    const double = lastTap && e.timeStamp - lastTap.time < DOUBLE_TAP.ms && Math.hypot(finger.x - lastTap.x, finger.y - lastTap.y) < DOUBLE_TAP.px
    selectOnly(state, id ?? 0)
    if (double) {
      frame(id ?? 0)
      lastTap = null
    } else lastTap = { time: e.timeStamp, x: finger.x, y: finger.y }
  }

  // a fling keeps its speed and slows
  const coasting = scene.onBeforeRenderObservable.add(() => {
    if (!fling) return
    const [dx, dy] = fling.velocity
    if (fling.kind === 'orbit') orbit(dx, dy)
    else pan(dx, dy)
    fling.velocity = [dx * FRICTION, dy * FRICTION]
    if (Math.hypot(dx, dy) * ORBIT < REST) fling = null
  })

  // the capture phase on the canvas's parent comes before Babylon's own listeners on the canvas
  const host = canvas.parentElement
  const listeners = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up }
  const options = { capture: true, passive: false }
  for (const [type, fn] of Object.entries(listeners)) host.addEventListener(type, fn, options)
  const stopTouchDefault = (e) => e.target === canvas && e.preventDefault()
  host.addEventListener('touchstart', stopTouchDefault, options)

  return {
    dispose() {
      for (const [type, fn] of Object.entries(listeners)) host.removeEventListener(type, fn, options)
      host.removeEventListener('touchstart', stopTouchDefault, options)
      scene.onBeforeRenderObservable.remove(coasting)
    },
  }
}
