import { MeshBuilder, Quaternion, Vector3 } from '@babylonjs/core'

// The editor's selection, as Blender's: state.selection holds the selected nodes' ids and state.selected_shape_id the
// active one, the last clicked, which may be 0 while others stay selected.

/** selects id alone, or nothing given 0 */
export function selectOnly(state, id) {
  state.selection = id ? [id] : []
  state.selected_shape_id = id || 0
}

/** Shift+click: adds id and makes it active; the active one clicked again leaves the selection */
export function toggle(state, id) {
  if (!id) return
  if (state.selected_shape_id === id) {
    state.selection = state.selection.filter((s) => s !== id)
    state.selected_shape_id = 0
    return
  }
  if (!state.selection.includes(id)) state.selection = [...state.selection, id]
  state.selected_shape_id = id
}

/** Ctrl+click: adds ids, a range of rows ending at the one clicked, which becomes active */
export function selectRange(state, ids) {
  state.selection = [...new Set([...state.selection, ...ids])]
  state.selected_shape_id = ids.at(-1) ?? state.selected_shape_id
}

/** A: every node but the root */
export function selectAll(state, sdf) {
  const ids = []
  sdf.traverse((node) => node.parent && ids.push(node.id))
  state.selection = ids
  if (!ids.includes(state.selected_shape_id)) state.selected_shape_id = ids.at(-1) ?? 0
}

/** Alt+A */
export function deselectAll(state) {
  selectOnly(state, 0)
}

/** the selected nodes with no selected ancestor: what moving, deleting or duplicating the selection acts on; the scene's
 * root only for a transform (withRoot), as it can be moved but never deleted or duplicated */
export function roots(state, sdf, withRoot = false) {
  const chosen = new Set(state.selection)
  const nodes = [...chosen].map((id) => sdf.findNodeById(id)).filter((node) => node && (withRoot || node.parent))
  return nodes.filter((node) => {
    for (let p = node.parent; p; p = p.parent) if (chosen.has(p.id)) return false
    return true
  })
}

/** keeps the selection holding the active node, when something sets the active one alone */
export function followActive(state, id) {
  if (id && !state.selection.includes(id)) state.selection = [id]
}

/** What a transform moves: the selection's one top node's mesh, or for several a pivot at their median that holds them
 * while a transform runs (hold, then release). Returns { handle(), hold(), release() } */
export function createHandle(scene, state, sdf) {
  let pivot = null
  let held = []
  const meshes = () => roots(state, sdf, true).map((node) => scene.getMeshByName('node_' + node.id)).filter(Boolean)
  function handle() {
    const all = meshes()
    if (all.length < 2) return all[0] ?? null
    pivot ??= Object.assign(MeshBuilder.CreateBox('selection', { size: 1 }, scene), { isVisible: false, isPickable: false })
    if (!held.length) {
      pivot.rotationQuaternion = Quaternion.Identity()
      pivot.scaling.setAll(1)
      pivot.position = all.reduce((sum, m) => sum.addInPlace(m.getAbsolutePosition()), Vector3.Zero()).scaleInPlace(1 / all.length)
      pivot.computeWorldMatrix(true)
    }
    return pivot
  }
  function hold() {
    if (held.length || handle() !== pivot) return
    held = meshes()
    for (const m of held) m.setParent(pivot)
  }
  function release() {
    for (const m of held) m.setParent(null)
    held = []
  }
  return { handle, hold, release }
}
