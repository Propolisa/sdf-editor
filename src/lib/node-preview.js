// A small view of one node's subtree on its own, shaded or as a slice of its distance. It marches on the editor's
// engine into a target of its own, only when what it shows changed, and paints a 2D canvas from a read that never
// stalls the GPU; while a read is pending no march starts, so changes coalesce to the latest.
import { Scene, ArcRotateCamera, Vector3 } from '@babylonjs/core'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { surfaceBox } from './surface-box.js'
import { distanceToFit } from './framing.js'
export { surfaceBox }

const AXES = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }
// the camera's angles looking along each axis, for the slice
const FACING = { x: [0, Math.PI / 2], y: [-Math.PI / 2, 0.01], z: [-Math.PI / 2, Math.PI / 2] }
const BACKGROUND = [32, 32, 36, 255]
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
    refines: false,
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
    // the measured box, when it comes, sizes the distance colours and the slice's reach; the pictures fit the view
    const program = raymarcher.program()
    box = surfaceBox(program, (measured) => raymarcher.program() === program && (box = measured))
    camera.target.set(...box.centre)
    const main = engine.scenes[0]?.activeCamera
    if (view.mode === 'distance') [camera.alpha, camera.beta] = FACING[view.axis]
    else if (main?.alpha !== undefined) [camera.alpha, camera.beta] = [main.alpha, main.beta]
    const aspect = canvas.width / canvas.height
    if (view.mode === 'distance') camera.radius = framedHalf() / (FILL * Math.tan(camera.fov / 2) * Math.min(1, aspect))
    else camera.radius = distanceToFit(camera, box, aspect, FILL)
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
    if (raymarcher.drawing() === 'preparing') return waiting()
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

  // while a big subtree's cells are made, the preview says so rather than keep the last picture
  function waiting() {
    context.fillStyle = `rgb(${BACKGROUND.slice(0, 3).join()})`
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#bbb'
    context.font = `${Math.round(canvas.height / 14)}px sans-serif`
    context.textAlign = 'center'
    context.fillText('Preparing…', canvas.width / 2, canvas.height / 2)
  }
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
        if (data[from + 1] > 0.5) colour(data[from], out, to)
        else out.set(BACKGROUND, to)
      }
    }
    context.putImageData(image, 0, 0)
    if (!fitting) return
    fitting--
    const distance = view.mode === 'distance'
    fit((row, col) => {
      const at = 4 * ((height - 1 - row) * width + col)
      return data[at + 1] > 0.5 && (!distance || data[at] <= 0)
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
    raymarcher,
    /** shows a node's subtree, framed on its surface when reframe */
    setNode(node, { reframe = false } = {}) {
      if (!node) return
      raymarcher.setTree(node)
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
