// The parity harness: the original demo's page around createWater, on WebGPU or WebGL2 (?engine=webgl|webgpu),
// at the window's size or a fixed one (?size=1280x720)
import * as BABYLON from '@babylonjs/core'
import { createWater } from './water.js'

const { Engine, WebGPUEngine, Scene, TargetCamera, Vector3, Color4, Matrix } = BABYLON
const params = new URLSearchParams(location.search)
const canvas = document.getElementById('canvas')
const fixed = params.get('size')?.split('x').map(Number)

async function makeEngine(kind) {
  if (kind !== 'webgl' && navigator.gpu) {
    try {
      const engine = new WebGPUEngine(canvas, { antialias: true, powerPreference: 'high-performance', enableAllFeatures: true, setMaximumLimits: true, alpha: false })
      await engine.initAsync()
      return engine
    } catch (e) {
      console.warn('WebGPU failed, using WebGL2', e)
    }
  }
  return new Engine(canvas, true, { powerPreference: 'high-performance', alpha: false, stencil: false })
}

function fitCanvas() {
  const [width, height] = fixed ?? [innerWidth, innerHeight]
  Object.assign(canvas, { width, height })
  Object.assign(canvas.style, { width: `${width}px`, height: `${height}px` })
}

fitCanvas()
const engine = await makeEngine(params.get('engine'))
const scene = new Scene(engine)
scene.useRightHandedSystem = true
scene.clearColor = new Color4(0, 0, 0, 1)
const camera = new TargetCamera('camera', Vector3.Zero(), scene)
Object.assign(camera, { fov: Math.PI / 4, minZ: 0.01, maxZ: 100 })

const assets = Object.fromEntries(['tiles', 'xneg', 'xpos', 'ypos', 'zneg', 'zpos'].map((n) => [`${n}.jpg`, new URL(`./assets/${n}.jpg`, import.meta.url).href]))
const water = await createWater({ BABYLON, scene, assets })
const { sphere } = water

// the original's orbit: angles in degrees about the pool's centre, 4 away
let angleX = -25
let angleY = -200.5
function placeCamera() {
  const [ax, ay] = [angleX, angleY].map((a) => (a * Math.PI) / 180)
  camera.position.set(4 * Math.cos(ax) * Math.sin(ay), -4 * Math.sin(ax) - 0.5, 4 * Math.cos(ax) * Math.cos(ay))
  camera.setTarget(new Vector3(0, -0.5, 0))
}
placeCamera()

let paused = false
const keys = new Set()
const MODE = { none: -1, drops: 0, sphere: 1, orbit: 2 }
let mode = MODE.none
let prevHit = null
let planeNormal = null
let old = [0, 0]

const rayAt = (x, y) => scene.createPickingRay(x, y, Matrix.Identity(), camera).direction
const onPlane = (ray) => camera.position.add(ray.scale(-camera.position.y / ray.y))
function hitSphere(ray) {
  const offset = camera.position.subtract(Vector3.FromArray(sphere.center))
  const b = 2 * Vector3.Dot(ray, offset)
  const c = offset.lengthSquared() - sphere.radius ** 2
  const discriminant = b * b - 4 * c
  return discriminant > 0 ? camera.position.add(ray.scale((-b - Math.sqrt(discriminant)) / 2)) : null
}

function startDrag(x, y) {
  old = [x, y]
  const ray = rayAt(x, y)
  const point = onPlane(ray)
  const hit = hitSphere(ray)
  if (hit) {
    mode = MODE.sphere
    water.held = true
    prevHit = hit
    planeNormal = rayAt(canvas.width / 2, canvas.height / 2).negate()
  } else if (Math.abs(point.x) < 1 && Math.abs(point.z) < 1) {
    mode = MODE.drops
    duringDrag(x, y)
  } else mode = MODE.orbit
}

function duringDrag(x, y) {
  if (mode === MODE.drops) {
    const point = onPlane(rayAt(x, y))
    water.addDrop(point.x, point.z, 0.03, 0.01)
    if (paused) water.refresh()
  } else if (mode === MODE.sphere) {
    const ray = rayAt(x, y)
    const t = -Vector3.Dot(planeNormal, camera.position.subtract(prevHit)) / Vector3.Dot(planeNormal, ray)
    const nextHit = camera.position.add(ray.scale(t))
    const c = sphere.center
    const move = nextHit.subtract(prevHit)
    const r = sphere.radius
    c[0] = Math.max(r - 1, Math.min(1 - r, c[0] + move.x))
    c[1] = Math.max(r - 1, Math.min(10, c[1] + move.y))
    c[2] = Math.max(r - 1, Math.min(1 - r, c[2] + move.z))
    prevHit = nextHit
    if (paused) water.refresh()
  } else if (mode === MODE.orbit) {
    angleY -= x - old[0]
    angleX = Math.max(-89.999, Math.min(89.999, angleX - (y - old[1])))
    placeCamera()
  }
  old = [x, y]
}

canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId)
  startDrag(e.offsetX, e.offsetY)
})
canvas.addEventListener('pointermove', (e) => duringDrag(e.offsetX, e.offsetY))
canvas.addEventListener('pointerup', () => {
  mode = MODE.none
  water.held = false
})
addEventListener('keydown', (e) => {
  keys.add(e.code)
  if (e.code === 'Space') paused = !paused
  else if (e.code === 'KeyG') water.gravity = !water.gravity
})
addEventListener('keyup', (e) => keys.delete(e.code))
addEventListener('resize', () => {
  fitCanvas()
  engine.resize()
})

// the benchmark's hooks: the same calls the original's globals take
window.bench = {
  engine: engine.isWebGPU ? 'webgpu' : 'webgl2',
  drop: (x, z) => water.addDrop(x, z, 0.03, 0.01),
  sphere: (x, y, z) => (sphere.center = [x, y, z]),
}

let prev = performance.now()
engine.runRenderLoop(() => {
  const now = performance.now()
  if (keys.has('KeyL')) {
    const [theta, phi] = [((90 - angleY) * Math.PI) / 180, (-angleX * Math.PI) / 180]
    water.light = [Math.cos(theta) * Math.cos(phi), Math.sin(phi), Math.sin(theta) * Math.cos(phi)]
    if (paused) water.refresh()
  }
  if (!paused) water.step((now - prev) / 1000)
  prev = now
  scene.render()
})
window.bench.ready = true
