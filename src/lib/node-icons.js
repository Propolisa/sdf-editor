// Each node's icon is a tiny render of its own subtree, as Blender's previews are: lit, in its materials' colours, on
// a transparent background, framed on its surface. Icons are made in idle time, one a frame, by the preview's
// raymarcher on the editor's engine, read back without stalling the GPU, and kept by the subtree's data, so only a
// changed subtree is drawn again.
import { Scene, ArcRotateCamera, Vector3 } from '@babylonjs/core'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { shadedColour } from './node-preview.js'
import { surfaceBox } from './surface-box.js'
import { distanceToFit } from './framing.js'

// CSS pixels a side, shown at twice that, and marched at twice that again then averaged, so edges are smooth
const SIZE = 20
const PIXELS = 2 * SIZE
const MARCHED = 2 * PIXELS
// steps enough for a ray grazing a small subtree's blends, which the view's budget would cut short into specks
const STEPS = 256
// the view every icon is drawn from, as the editor's first view
const ALPHA = (3 * Math.PI) / 4
const BETA = 1.1
// the share of the icon the subtree's box fills, across its wider side
const FILL = 0.85
// the rim light's strength, more than the view's so a dark material keeps its shape at this size
const RIM = 0.45
// ms an edit must settle before its icons are drawn
const SETTLE = 300

/** engine: the editor's Babylon engine; sdf: its SDFScene. Returns { iconFor(id) → { url, ready }, events, dispose }:
 * events (an EventTarget) dispatches 'icons' whenever icons were drawn */
export function createNodeIcons({ engine, sdf, march }) {
  const scene = new Scene(engine, { virtual: true })
  const camera = new ArcRotateCamera('icons', ALPHA, BETA, 5, Vector3.Zero(), scene)
  camera.minZ = 0.01
  const light = camera.getDirection(Vector3.Backward()).add(new Vector3(0, 0.7, 0)).normalize()
  const raymarcher = createRaymarcher({
    scene,
    camera,
    light,
    own: false,
    size: () => ({ width: MARCHED, height: MARCHED }),
    refines: false,
    settings: () => ({ ...march(), max_steps: STEPS, samples: 0, occluded: false, selected: 0, debug: 'none', shading: 'solid', grid: false, rim: RIM }),
  })
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = PIXELS
  // kept in memory: a GPU canvas's toDataURL waits for the GPU to finish everything queued, the view's frames too
  const context = canvas.getContext('2d', { willReadFrequently: true })
  const image = context.createImageData(PIXELS, PIXELS)
  const texel = new Uint8ClampedArray(4)
  const events = new EventTarget()
  // data of a subtree → its icon's URL
  const urls = new Map()
  // node id → the data its icon is for, and the last icon drawn for it
  const keys = new Map()
  const last = new Map()
  let queue = []
  let drawing = null
  let settling = 0
  let stale = true

  const keyOf = (node) => JSON.stringify(node.serialize(true))

  // what to draw: every node whose subtree's data has no icon yet; icons no node shows any more are let go
  function plan() {
    stale = false
    queue = []
    keys.clear()
    sdf.traverse((node) => {
      const key = keyOf(node)
      keys.set(node.id, key)
      if (!urls.has(key)) queue.push(node.id)
    })
    const shown = new Set(keys.values())
    for (const key of urls.keys()) if (!shown.has(key)) urls.delete(key)
  }

  // the subtree the raymarcher holds, by its data
  let shown = null
  function draw(id) {
    const node = sdf.findNodeById(id)
    const key = keys.get(id)
    if (!node || urls.has(key)) return null
    if (shown !== key) raymarcher.setTree(node)
    shown = key
    // until its shader is made and its cells are in place, the node keeps its turn
    if (['none', 'preparing'].includes(raymarcher.drawing())) {
      queue.unshift(id)
      return null
    }
    // the coarse box now; the fine box, once measured, draws the icon again
    const box = surfaceBox(raymarcher.program(), () => {
      urls.delete(key)
      queue.push(id)
    })
    camera.target.set(...box.centre)
    camera.radius = distanceToFit(camera, box, 1, FILL)
    camera.viewport.height = engine.getRenderWidth() / engine.getRenderHeight()
    raymarcher.march(true)
    return raymarcher.pixels().then(({ data }) => {
      if (!data) return
      for (let row = 0; row < PIXELS; row++)
        for (let col = 0; col < PIXELS; col++) {
          // the four marched pixels under this one, averaged by coverage (colour premultiplied)
          const sum = [0, 0, 0, 0]
          for (const [dy, dx] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
            const from = 4 * ((MARCHED - 1 - (2 * row + dy)) * MARCHED + 2 * col + dx)
            if (data[from + 1] <= 0.5) continue
            shadedColour(data[from], texel, 0)
            for (let k = 0; k < 3; k++) sum[k] += texel[k]
            sum[3]++
          }
          const to = 4 * (row * PIXELS + col)
          for (let k = 0; k < 3; k++) image.data[to + k] = sum[3] ? sum[k] / sum[3] : 0
          image.data[to + 3] = (255 * sum[3]) / 4
        }
      context.putImageData(image, 0, 0)
      const url = canvas.toDataURL()
      urls.set(key, url)
      last.set(id, url)
      events.dispatchEvent(new Event('icons'))
    })
  }

  // the view's last matrix: icons wait while it moves, so the frame is the view's
  const viewed = new Float32Array(16)
  function tick() {
    const view = engine.scenes[0]?.activeCamera?.getViewMatrix().m
    if (view && view.some((v, i) => v !== viewed[i])) {
      viewed.set(view)
      settling = performance.now() + SETTLE
    }
    if (drawing || performance.now() < settling) return
    if (stale) plan()
    if (!queue.length) return
    drawing = draw(queue.shift())?.finally(() => (drawing = null)) ?? null
  }
  const ticking = engine.onBeginFrameObservable.add(tick)
  const edited = sdf.onNeedsRedrawObservable.add(() => {
    settling = performance.now() + SETTLE
    stale = true
  })

  const owner = engine.scenes[0]
  const disposing = owner?.onDisposeObservable.add(() => dispose())
  function dispose() {
    engine.onBeginFrameObservable.remove(ticking)
    sdf.onNeedsRedrawObservable.remove(edited)
    owner?.onDisposeObservable.remove(disposing)
    raymarcher.dispose()
    scene.dispose()
  }

  return {
    /** a node's icon: its URL once drawn (the last one drawn while it is redrawn) and whether it is current */
    iconFor(id) {
      const url = urls.get(keys.get(id))
      return { url: url ?? last.get(id) ?? null, ready: !!url }
    },
    events,
    dispose,
  }
}
