// Blender's Object Mode select keys, for the view and the Scene list alike: A all, Alt A none, Ctrl I invert, [ and ]
// the parents or children (Shift keeps the rest), Ctrl + and Ctrl - more and less, Shift G Select Grouped
import { deselectAll, selectAll } from './selection.js'

const nodesOf = (state, sdf) => state.selection.map((id) => sdf.findNodeById(id)).filter(Boolean)
const idsOf = (nodes) => [...new Set(nodes.filter((n) => n?.parent).map((n) => n.id))]
const descendants = (node) => node.children.flatMap((c) => [c, ...descendants(c)])

/** sets the selection to ids (keeping it when extend), the active node kept if still in it, else the last */
function choose(state, ids, extend = false) {
  const next = extend ? [...new Set([...state.selection, ...ids])] : ids
  state.selection = next
  if (!next.includes(state.selected_shape_id)) state.selected_shape_id = next.at(-1) ?? 0
}

/** Select Grouped's kinds, as Blender's Shift G menu: each the ids it selects */
export const GROUPED = {
  children: { label: 'Children', of: (nodes) => nodes.flatMap(descendants) },
  immediate: { label: 'Immediate Children', of: (nodes) => nodes.flatMap((n) => n.children) },
  parent: { label: 'Parent', of: (nodes) => nodes.map((n) => n.parent) },
  siblings: { label: 'Siblings', of: (nodes) => nodes.flatMap((n) => n.parent?.children ?? []) },
  type: { label: 'Type', of: (nodes, sdf) => { const ops = new Set(nodes.map((n) => n.op)), all = []; sdf.traverse((n) => ops.has(n.op) && all.push(n)); return all } },
}

/** selects by kind of GROUPED, adding to the selection as Blender's does */
export const selectGrouped = (state, sdf, kind) => choose(state, idsOf(GROUPED[kind].of(nodesOf(state, sdf), sdf)), true)

/** handles a select key (a KeyboardEvent); true if it was one */
export function selectKey(e, state, sdf) {
  const key = e.key.toLowerCase(), ctrl = e.ctrlKey || e.metaKey, nodes = () => nodesOf(state, sdf)
  const action =
    key === 'a' && !ctrl && !e.shiftKey ? () => (e.altKey ? deselectAll(state) : selectAll(state, sdf))
    : key === 'i' && ctrl ? () => { const all = []; sdf.traverse((n) => n.parent && !state.selection.includes(n.id) && all.push(n.id)); choose(state, all) }
    : (e.code === 'BracketLeft' || e.code === 'BracketRight') && !ctrl ? () => {
        const up = e.code === 'BracketLeft'
        choose(state, idsOf(nodes().flatMap((n) => (up ? [n.parent] : n.children))), e.shiftKey)
      }
    : ctrl && (key === '+' || key === '=' || e.code === 'NumpadAdd') ? () => choose(state, idsOf(nodes().flatMap((n) => [n.parent, ...n.children])), true)
    : ctrl && (key === '-' || e.code === 'NumpadSubtract') ? () => {
        // less: those whose parent and children are all selected stay, as the selection's edge goes
        const chosen = new Set(state.selection)
        choose(state, nodes().filter((n) => (!n.parent?.parent || chosen.has(n.parent.id)) && n.children.every((c) => chosen.has(c.id))).map((n) => n.id))
      }
    : key === 'g' && e.shiftKey && !ctrl && !e.altKey ? () => (state.selectGrouped = (state.selectGrouped ?? 0) + 1)
    : null
  if (!action) return false
  e.preventDefault()
  action()
  return true
}
