// The tree's B_LIB nodes as Babylon objects: each under a root at its node's world matrix (its handle's local times
// its ancestors'), so it moves with the groups it sits in; made again when its args change, unless its op updates in
// place. They take the tree's hiding, the SDF's selection outline and its box, circle and lasso select. Synced when the
// tree or selection changes, not each frame.
import { Color3, LinesMesh, Matrix, MeshBuilder, TransformNode, Vector3 } from '@babylonjs/core'
import { B_OPS } from './b-lib.js'
import { parentWorld } from './world-transform.js'
import { babylonMaterial } from 'src/sdf/babylon/pbr.js'

// the SDF outline's oranges (src/sdf/babylon/raymarch.js): the active node's light, the other selected ones' dark
const ACTIVE = new Color3(1.0, 0.667, 0.251)
const SELECTED = new Color3(0.945, 0.345, 0.0)
// a light's lines when not selected, as Blender's theme
const LIGHT = new Color3(0, 0, 0)

/** sdf: the tree; hiddenIn(): which hiding counts ('viewport' or 'render'); selected(): the selected ids; active(): the
 * active id; outline(): its width in pixels; wires(): whether meshes draw as wires (Wireframe), unoutlined. Returns { nodeAt(mesh), paint(picture), sync(), dispose() } */
export function babylonNodes({ scene, sdf, hiddenIn, selected, active, outline, wires }) {
  const made = new Map()
  let outlined = []

  function place(node, one) {
    const handle = scene.getMeshByName('node_' + node.id)
    const world = handle?.computeWorldMatrix(true).multiply(parentWorld(scene, node))
    const key = world?.m.join()
    if (!world || key === one.world) return
    one.root.freezeWorldMatrix(world)
    one.world = key
    // a light's line to the floor: down the world's Y to y = 0, in the root's space
    const ground = one.root.getChildMeshes(true).find((m) => m.metadata?.ground)
    if (ground) {
      const origin = world.getTranslation(), local = Matrix.Invert(world)
      const end = Vector3.TransformCoordinates(new Vector3(origin.x, Math.min(0, origin.y), origin.z), local)
      ground.dispose()
      const line = MeshBuilder.CreateDashedLines(one.root.name + '_ground', { points: [Vector3.Zero(), end], dashNb: 24 }, scene)
      Object.assign(line, { parent: one.root, isPickable: false, color: ground.color, alpha: 0.5 }).metadata = { ground: true }
    }
  }

  function sync() {
    const seen = new Set(), chosen = new Set(selected())
    outlined = []
    const walk = (node, hidden, lit) => {
      hidden ||= !!node.hidden?.[hiddenIn()]
      if (chosen.has(node.id)) lit = node.id === active() ? ACTIVE : lit === ACTIVE ? ACTIVE : SELECTED
      const type = B_OPS[node.op]
      if (type) {
        seen.add(node.id)
        const key = JSON.stringify([node.args, node.material])
        let one = made.get(node.id)
        if (one && one.key !== key && type.update) (type.update(one.object, node.args), (one.key = key))
        if (!one || one.key !== key) {
          one?.root.dispose()
          const root = new TransformNode('bjs_' + node.id, scene)
          root.metadata = { sdfNode: node.id }
          one = { key, root, object: type.create(scene, node.args, root), world: null }
          made.set(node.id, one)
          // a mesh of its own takes the node's material, as an SDF shape's surface does
          if (node.material?.r !== undefined) for (const m of root.getChildMeshes()) m.material = babylonMaterial(scene, root.name, node.material)
        }
        place(node, one)
        one.root.setEnabled(!hidden)
        for (const m of one.root.getChildMeshes()) {
          if (m instanceof LinesMesh) {
            m.color = lit || LIGHT
            continue
          }
          Object.assign(m, { renderOutline: !!lit && m.isVisible && !wires(), outlineColor: lit || SELECTED, isPickable: true })
          if (lit && m.isVisible) outlined.push(m)
        }
      }
      for (const c of node.children ?? []) walk(c, hidden, lit)
    }
    walk(sdf.root, false, null)
    for (const [id, one] of made) if (!seen.has(id)) (one.root.dispose(), made.delete(id))
  }

  // an outline as wide on screen as the SDF's, and light icons a fixed size: a pixel's size at each one's distance, in
  // its own units, for each view's camera as it draws
  const widen = scene.onBeforeCameraRenderObservable.add((camera) => {
    const pixel = (2 / camera.getProjectionMatrix().m[5]) / (scene.getEngine().getRenderHeight() * camera.viewport.height)
    for (const one of made.values())
      for (const icon of one.root.getChildTransformNodes(true)) {
        if (!icon.metadata?.screen) continue
        const scale = one.root.getWorldMatrix().getRow(0).toVector3().length() || 1
        icon.scaling.setAll((icon.metadata.screen * pixel * Vector3.Distance(camera.globalPosition, one.root.getAbsolutePosition())) / scale)
      }
    for (const m of outlined) {
      // a mesh drawn as wires (Wireframe) draws lines, which WebGPU cannot offset in depth as the outline does
      m.renderOutline = !wires()
      // a skinned mesh's outline lies in the world's units, as its bones place it, not its own transform's
      const scale = m.skeleton ? 1 : m.getWorldMatrix().getRow(0).toVector3().length() || 1
      m.outlineWidth = (outline() * pixel * Vector3.Distance(camera.globalPosition, m.getBoundingInfo().boundingSphere.centerWorld)) / scale / 2
    }
  })

  /** picture ({width, height, ids}, the SDF's ids by pixel) with the shown Babylon meshes' triangles painted in by
   * their node's id, for box, circle and lasso select, as camera sees them */
  function paint(picture, camera = scene.activeCamera) {
    if (!picture) return picture
    const { width, height, ids } = picture
    const transform = camera.getTransformationMatrix(), viewport = { x: 0, y: 0, width, height }
    const at = new Vector3()
    for (const one of made.values()) {
      if (!one.root.isEnabled()) continue
      const id = one.root.metadata.sdfNode
      for (const m of one.root.getChildMeshes()) {
        const positions = m.getVerticesData('position'), indices = m.getIndices()
        if (!positions || !indices || m instanceof LinesMesh) continue
        const world = m.computeWorldMatrix(true)
        const screen = []
        for (let i = 0; i < positions.length; i += 3) {
          Vector3.ProjectToRef(at.set(positions[i], positions[i + 1], positions[i + 2]), world, transform, viewport, at)
          screen.push(at.x, at.y, at.z)
        }
        for (let t = 0; t < indices.length; t += 3) fill(screen, indices[t], indices[t + 1], indices[t + 2], width, height, ids, id)
      }
    }
    return picture
  }

  const changed = sdf.onNeedsRedrawObservable.add(sync)
  sync()
  return {
    /** the tree node a picked mesh belongs to, or 0 */
    nodeAt: (mesh) => { for (let m = mesh; m; m = m.parent) if (m.metadata?.sdfNode) return m.metadata.sdfNode; return 0 },
    paint,
    sync,
    dispose() {
      sdf.onNeedsRedrawObservable.remove(changed)
      scene.onBeforeCameraRenderObservable.remove(widen)
      for (const one of made.values()) one.root.dispose()
    },
  }
}

// a projected triangle's pixels set to id, those whose centres it covers (z outside 0..1 lies off the view's depth)
function fill(s, a, b, c, width, height, ids, id) {
  const [ax, ay, az, bx, by, bz, cx, cy, cz] = [a, b, c].flatMap((i) => [s[3 * i], s[3 * i + 1], s[3 * i + 2]])
  if ([az, bz, cz].some((z) => z < 0 || z > 1)) return
  const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
  if (!area) return
  const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx))), x1 = Math.min(width - 1, Math.ceil(Math.max(ax, bx, cx)))
  const y0 = Math.max(0, Math.floor(Math.min(ay, by, cy))), y1 = Math.min(height - 1, Math.ceil(Math.max(ay, by, cy)))
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5
      const u = ((bx - px) * (cy - py) - (by - py) * (cx - px)) / area, v = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) / area
      if (u >= 0 && v >= 0 && u + v <= 1) ids[y * width + x] = id
    }
}
