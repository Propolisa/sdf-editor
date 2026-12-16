// A small view of one node's subtree on its own, shaded or as a slice of its distance. It marches on the editor's
// engine into a target of its own, only when what it shows changed, and paints a 2D canvas from a read that never
// stalls the GPU; while a read is pending no march starts, so changes coalesce to the latest.
import { Scene, ArcRotateCamera, Vector3 } from '@babylonjs/core'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { distanceOf } from 'src/sdf/evaluate.js'

const AXES = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }
// the camera's angles looking along each axis, for the slice
const FACING = { x: [0, Math.PI / 2], y: [-Math.PI / 2, 0.01], z: [-Math.PI / 2, Math.PI / 2] }
const BACKGROUND = [32, 32, 36, 255]
const UNBOUNDED = [0, 0, 0, 2]
// cells a side of the grid the surface's box is found on
const GRID = 16
// the share of the view's shorter side the surface fills when framed
const FILL = 0.8

/** engine: the editor's Babylon engine; canvas: the 2D canvas painted; march(): the editor's raymarch settings */
export function createNodePreview({ engine, canvas, march }) {
  const scene = new Scene(engine, { virtual: true })
  const camera = new ArcRotateCamera('preview', 0.8, 1.1, 5, Vector3.Zero(), scene)
  camera.minZ = 0.01
  const view = { mode: 'shaded', axis: 'z', offset: 0 }
  let box = { centre: [0, 0, 0], half: [1, 1, 1] }
  // the surface's half size as framed: across the slice's plane, else its largest
  const across = () => [0, 1, 2].filter((a) => view.mode === 'shaded' || AXES[view.axis][a] === 0)
  const framedHalf = () => Math.max(...across().map((a) => box.half[a]))
  const slice = () => {
    const n = AXES[view.axis]
    return [...n, n[0] * box.centre[0] + n[1] * box.centre[1] + n[2] * box.centre[2] + view.offset]
  }
  // a light over the viewer's shoulder, so what faces the view is lit
  const light = new Vector3(0, 1, 0)
  const raymarcher = createRaymarcher({
    scene,
    camera,
    light,
    size: () => ({ width: canvas.width, height: canvas.height }),
    own: false,
    settings: () => ({ ...march(), occluded: false, selected: 0, debug: view.mode === 'distance' ? 'slice' : 'none', slice: slice() }),
  })
  const context = canvas.getContext('2d')
  let visible = true
  let reading = false
  let image = null
  // pictures left to refine the framing from what they show
  let fitting = 0

  // frames the surface's box, then refines on what the next pictures show
  function frame() {
    box = surfaceBox(raymarcher.program())
    camera.target.set(...box.centre)
    const main = engine.scenes[0]?.activeCamera
    if (view.mode === 'distance') [camera.alpha, camera.beta] = FACING[view.axis]
    else if (main?.alpha !== undefined) [camera.alpha, camera.beta] = [main.alpha, main.beta]
    const shorter = Math.tan(camera.fov / 2) * Math.min(1, canvas.width / canvas.height)
    camera.radius = framedHalf() / (FILL * shorter) + (view.mode === 'distance' ? 0 : framedHalf())
    fitting = 2
  }

  // centres what a picture shows, the surface or the slice's inside, and scales it to FILL the shorter side
  function fit(solid, width, height) {
    const lo = [width, height]
    const hi = [-1, -1]
    for (let row = 0; row < height; row++)
      for (let col = 0; col < width; col++) {
        if (!solid(row, col)) continue
        lo[0] = Math.min(lo[0], col)
        lo[1] = Math.min(lo[1], row)
        hi[0] = Math.max(hi[0], col + 1)
        hi[1] = Math.max(hi[1], row + 1)
      }
    if (hi[0] < 0) return
    const unit = (2 * camera.radius * Math.tan(camera.fov / 2)) / height
    const right = camera.getDirection(Vector3.Right()).scale(unit * ((lo[0] + hi[0] - width) / 2))
    const down = camera.getDirection(Vector3.Down()).scale(unit * ((lo[1] + hi[1] - height) / 2))
    camera.target.addInPlace(right).addInPlace(down)
    camera.radius *= Math.max(hi[0] - lo[0], hi[1] - lo[1]) / (FILL * Math.min(width, height))
  }

  // the camera's projection follows the main canvas's aspect; the viewport makes it the preview's
  function fitAspect() {
    camera.viewport.height = engine.getRenderWidth() / engine.getRenderHeight() / (canvas.width / canvas.height)
  }

  function tick() {
    if (!visible || reading || !canvas.width || !canvas.height) return
    fitAspect()
    camera.getDirection(Vector3.Backward()).add(camera.getDirection(Vector3.Up()).scale(0.7)).add(camera.getDirection(Vector3.Right()).scale(0.3)).normalizeToRef(light)
    const before = raymarcher.marches()
    raymarcher.march()
    if (raymarcher.marches() === before) return
    reading = true
    raymarcher.pixels().then(paint).finally(() => (reading = false))
  }
  const ticking = engine.onBeginFrameObservable.add(tick)
  // it goes with the editor's scene, before the engine does
  const owner = engine.scenes[0]
  const disposing = owner?.onDisposeObservable.add(() => dispose())

  function paint({ width, height, data }) {
    if (!data || width !== canvas.width || height !== canvas.height) return
    if (image?.width !== width || image.height !== height) image = context.createImageData(width, height)
    const pixel = (2 * camera.radius * Math.tan(camera.fov / 2)) / height
    const colour = view.mode === 'distance' ? distanceColour(framedHalf(), pixel) : shadedColour
    const out = image.data
    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        const from = 4 * ((height - 1 - row) * width + col)
        const to = 4 * (row * width + col)
        if (data[from + 2] > 0.5) colour(data[from], out, to)
        else out.set(BACKGROUND, to)
      }
    }
    context.putImageData(image, 0, 0)
    if (!fitting) return
    fitting--
    const distance = view.mode === 'distance'
    fit((row, col) => {
      const at = 4 * ((height - 1 - row) * width + col)
      return data[at + 2] > 0.5 && (!distance || data[at] <= 0)
    }, width, height)
  }

  let disposed = false
  function dispose() {
    if (disposed) return
    disposed = true
    engine.onBeginFrameObservable.remove(ticking)
    owner?.onDisposeObservable.remove(disposing)
    raymarcher.dispose()
    scene.dispose()
  }

  return {
    view,
    /** shows a node's subtree, framed on its surface when reframe */
    setNode(node, { reframe = false } = {}) {
      if (!node) return
      raymarcher.setTree(node, { prune: false })
      if (reframe) frame()
    },
    frame,
    /** the slice's offset reaches this far either side of the surface's centre */
    reach: () => 1.2 * box.half[AXES[view.axis].indexOf(1)],
    orbit(dx, dy) {
      camera.alpha -= dx
      camera.beta = Math.min(Math.PI - 0.01, Math.max(0.01, camera.beta - dy))
    },
    zoom(factor) {
      camera.radius *= factor
    },
    setVisible(on) {
      visible = on
    },
    dispose,
  }
}

// the box the surface lies in: of a grid's cells over the program's bound, those the surface may cross
export function surfaceBox(program) {
  const [x, y, z, r] = program.bound && program.bound[3] < 1e30 ? program.bound : UNBOUNDED
  const sdf = distanceOf(program, { bounds: false })
  const h = (2 * r) / GRID
  const lo = [Infinity, Infinity, Infinity]
  const hi = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < GRID; i++)
    for (let j = 0; j < GRID; j++)
      for (let k = 0; k < GRID; k++) {
        const p = [x - r + (i + 0.5) * h, y - r + (j + 0.5) * h, z - r + (k + 0.5) * h]
        if (Math.abs(sdf(...p)) > 0.87 * h) continue
        p.forEach((v, a) => {
          lo[a] = Math.min(lo[a], v - h / 2)
          hi[a] = Math.max(hi[a], v + h / 2)
        })
      }
  if (lo[0] > hi[0] || r < 1e-6) return { centre: [x, y, z], half: [1, 1, 1] }
  return { centre: lo.map((l, a) => (l + hi[a]) / 2), half: lo.map((l, a) => (hi[a] - l) / 2) }
}

// colours write a pixel's RGBA into out at `at`
export function shadedColour(packed, out, at) {
  out[at] = packed % 256
  out[at + 1] = Math.floor(packed / 256) % 256
  out[at + 2] = Math.floor(packed / 65536)
  out[at + 3] = 255
}

const OUTSIDE = [0.9, 0.6, 0.3]
const INSIDE = [0.65, 0.85, 1.0]
// Inigo Quilez's distance colouring: orange outside, blue inside, darker near the surface, banded, a white zero line
// about two pixels wide. Bands scale with the node's size
function distanceColour(size, pixel) {
  const unit = size / 2
  return (d, out, at) => {
    const s = d / unit
    const base = s > 0 ? OUTSIDE : INSIDE
    const shade = (1 - Math.exp(-4 * Math.abs(s))) * (0.8 + 0.2 * Math.cos(4 * Math.PI * s))
    const line = 1 - smoothstep(0.5 * pixel, 1.5 * pixel, Math.abs(d))
    for (let c = 0; c < 3; c++) out[at + c] = 255 * (base[c] * shade + (1 - base[c] * shade) * line)
    out[at + 3] = 255
  }
}

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
