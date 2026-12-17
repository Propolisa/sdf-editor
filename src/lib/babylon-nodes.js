// The tree's B_LIB nodes as Babylon objects: each under a root at its node's world matrix (its handle's local times
// its ancestors'), so it moves with the groups it sits in; made again when its args change, unless its op updates in
// place. They take the tree's hiding, and an outline while selected. Synced when the tree changes, not each frame.
import { Color3, TransformNode } from '@babylonjs/core'
import { B_OPS } from './b-lib.js'
import { parentWorld } from './world-transform.js'
import { babylonMaterial } from 'src/sdf/babylon/pbr.js'

const SELECTED = Color3.FromHexString('#f2a65a')

/** sdf: the tree; hiddenIn(): which hiding counts ('viewport' or 'render'); selected(): the outlined ids. Returns
 * { nodeAt(mesh), sync(), dispose() } */
export function babylonNodes({ scene, sdf, hiddenIn, selected }) {
  const made = new Map()

  function place(node, one) {
    const handle = scene.getMeshByName('node_' + node.id)
    const world = (handle ? handle.computeWorldMatrix(true) : null)?.multiply(parentWorld(scene, node))
    const key = world?.m.join()
    if (world && key !== one.world) (one.root.freezeWorldMatrix(world), (one.world = key))
  }

  function sync() {
    const seen = new Set(), outlined = new Set(selected())
    const walk = (node, hidden, lit) => {
      hidden ||= !!node.hidden?.[hiddenIn()]
      lit ||= outlined.has(node.id)
      const type = B_OPS[node.op]
      if (type) {
        seen.add(node.id)
        const key = JSON.stringify([node.args, node.material])
        let one = made.get(node.id)
        if (one && one.key !== key && type.update && !type.material) (type.update(one.object, node.args), (one.key = key))
        if (!one || one.key !== key) {
          one?.root.dispose()
          const root = new TransformNode('bjs_' + node.id, scene)
          root.metadata = { sdfNode: node.id }
          one = { key, root, object: type.create(scene, node.args, root), world: null }
          // a mesh of its own takes the node's material, as an SDF shape's surface does
          if (node.material?.r !== undefined) for (const m of root.getChildMeshes()) m.material = babylonMaterial(scene, root.name, node.material)
          made.set(node.id, one)
        }
        place(node, one)
        one.root.setEnabled(!hidden)
        for (const m of one.root.getChildMeshes()) Object.assign(m, { renderOutline: lit, outlineColor: SELECTED, outlineWidth: 0.02, isPickable: true })
      }
      for (const c of node.children ?? []) walk(c, hidden, lit)
    }
    walk(sdf.root, false, false)
    for (const [id, one] of made) if (!seen.has(id)) (one.root.dispose(), made.delete(id))
  }

  const changed = sdf.onNeedsRedrawObservable.add(sync)
  sync()
  return {
    /** the tree node a picked mesh belongs to, or 0 */
    nodeAt: (mesh) => { for (let m = mesh; m; m = m.parent) if (m.metadata?.sdfNode) return m.metadata.sdfNode; return 0 },
    sync,
    dispose() {
      sdf.onNeedsRedrawObservable.remove(changed)
      for (const one of made.values()) one.root.dispose()
    },
  }
}
