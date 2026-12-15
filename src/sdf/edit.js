// Edits of a scene tree ({ id, op, name, args, material, modifiers: [{ id, op, args }], children }) as pure functions:
// each returns a new scene and leaves the old one as it was, sharing what it did not change. Ids are numbers unique in
// the scene, kept by every edit, so a selection or a shape picked on screen keeps naming the same node.
import { CATALOGUE } from './catalogue.js'

const idsOf = (scene) => {
  const ids = []
  walk(scene, (n) => {
    ids.push(n.id)
    for (const m of n.modifiers ?? []) ids.push(m.id)
  })
  return ids.filter((id) => id != null)
}

/** calls visit(node, parent) for every node, parents first */
export function walk(node, visit, parent = null) {
  visit(node, parent)
  for (const child of node.children ?? []) walk(child, visit, node)
}

/** the node or modifier with id, or null */
export function find(scene, id) {
  let found = null
  walk(scene, (n) => {
    if (n.id === id) found = n
    for (const m of n.modifiers ?? []) if (m.id === id) found = m
  })
  return found
}

/** the scene with an id on every node and modifier that has none */
export function withIds(scene) {
  let next = Math.max(0, ...idsOf(scene)) + 1
  const give = (n) => ({
    ...n,
    id: n.id ?? next++,
    modifiers: (n.modifiers ?? []).map((m) => ({ ...m, id: m.id ?? next++ })),
    children: (n.children ?? []).map(give),
  })
  return give(scene)
}

// the scene with the node holding id (as a node, or by one of its modifiers) replaced by change(node)
function change(scene, id, update) {
  const visit = (n) => {
    if (n.id === id || n.modifiers?.some((m) => m.id === id)) return update(n)
    if (!n.children?.length) return n
    const children = n.children.map(visit)
    return children.some((c, i) => c !== n.children[i]) ? { ...n, children } : n
  }
  return visit(scene)
}

/** a new node for op with the catalogue's defaults (overridden by args), and no id yet */
export function nodeFor(op, args = {}) {
  const { kind, defaults } = CATALOGUE[op]
  return { op, args: { ...structuredClone(defaults), ...args }, material: kind === 'shape' ? { r: 0.8, g: 0.8, b: 0.8, a: 1 } : {}, modifiers: [], children: [] }
}

/** { scene, id }: node (from nodeFor) added as parent's child at index (last by default) */
export function add(scene, parentId, node, index = Infinity) {
  const id = Math.max(0, ...idsOf(scene)) + 1
  const next = change(scene, parentId, (p) => {
    const children = [...(p.children ?? [])]
    children.splice(Math.min(index, children.length), 0, renumbered({ ...node, id }, scene))
    return { ...p, children }
  })
  return { scene: next, id }
}

// a node's ids moved past every id in scene, its root keeping the id it was given
function renumbered(node, scene) {
  let next = Math.max(0, ...idsOf(scene), node.id) + 1
  const give = (n, root = false) => ({
    ...n,
    id: root ? n.id : next++,
    modifiers: (n.modifiers ?? []).map((m) => ({ ...m, id: next++ })),
    children: (n.children ?? []).map((c) => give(c)),
  })
  return give(node, true)
}

/** the scene without the node id (the root stays) */
export function remove(scene, id) {
  if (scene.id === id) return scene
  const visit = (n) => {
    if (!n.children?.length) return n
    const children = n.children.filter((c) => c.id !== id).map(visit)
    return children.length !== n.children.length || children.some((c, i) => c !== n.children[i]) ? { ...n, children } : n
  }
  return visit(scene)
}

/** { scene, id }: a copy of node id beside it, with new ids */
export function duplicate(scene, id) {
  let parent = null
  walk(scene, (n, p) => n.id === id && (parent = p))
  if (!parent) return { scene, id }
  const index = parent.children.findIndex((c) => c.id === id)
  const { id: _, ...copy } = structuredClone(find(scene, id))
  return add(scene, parent.id, copy, index + 1)
}

/** the scene with node id moved under parentId at index; refused (the same scene) into its own subtree */
export function move(scene, id, parentId, index = Infinity) {
  const node = find(scene, id)
  if (!node || scene.id === id || find(node, parentId)) return scene
  const without = remove(scene, id)
  return change(without, parentId, (p) => {
    const children = [...(p.children ?? [])]
    children.splice(Math.min(index, children.length), 0, node)
    return { ...p, children }
  })
}

/** the scene with argument name of node or modifier id set to value */
export function setArg(scene, id, name, value) {
  return change(scene, id, (n) =>
    n.id === id
      ? { ...n, args: { ...n.args, [name]: value } }
      : { ...n, modifiers: n.modifiers.map((m) => (m.id === id ? { ...m, args: { ...m.args, [name]: value } } : m)) },
  )
}

/** the scene with fields (name, material, op) of node id replaced */
export const setNode = (scene, id, fields) => change(scene, id, (n) => ({ ...n, ...fields }))

/** { scene, id }: a modifier for op added last on node id */
export function addModifier(scene, id, op) {
  const modifier = { id: Math.max(0, ...idsOf(scene)) + 1, op, args: structuredClone(CATALOGUE[op].defaults) }
  return { scene: change(scene, id, (n) => ({ ...n, modifiers: [...(n.modifiers ?? []), modifier] })), id: modifier.id }
}

/** the scene without modifier id */
export const removeModifier = (scene, id) => change(scene, id, (n) => ({ ...n, modifiers: n.modifiers.filter((m) => m.id !== id) }))
