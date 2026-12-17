// Ctrl G as Blender's: the selection's top nodes wrapped in a new combination where the first of them stood. The
// preview shows the tree as it would be, the scene untouched.
import { roots } from 'src/lib/selection.js'

/** the nodes Ctrl G groups: the selection's tops, in the tree's order */
export function groupable(state, sdf) {
  // (by id: the scene hands out its nodes both as they are and through Vue's proxies)
  const tops = new Set(roots(state, sdf).map((n) => n.id))
  const ordered = []
  sdf.traverse((node) => tops.has(node.id) && ordered.push(node))
  return ordered
}

// the combination's own fields, as the library makes it
const combination = (sdf, op) => ({ material: {}, modifiers: [], ...sdf._makeConfigFromLib(op), children: [] })

/** the tree as grouping nodes in a new op would leave it: the scene's nodes shared, those it touches overlaid */
export function groupedTree(sdf, nodes, op) {
  const chosen = new Set(nodes.map((n) => n.id))
  const host = nodes[0].parent.id
  const visit = (n) => {
    if (!n.children?.length) return n
    const children = n.children.filter((c) => !chosen.has(c.id)).map(visit)
    if (n.id === host) children.splice(n.children.slice(0, n.children.findIndex((c) => c.id === nodes[0].id)).filter((c) => !chosen.has(c.id)).length, 0, { ...combination(sdf, op), children: nodes })
    const same = children.length === n.children.length && children.every((c, i) => c === n.children[i])
    return same ? n : Object.create(n, { children: { value: children } })
  }
  return visit(sdf.root)
}

/** groups nodes in a new op in the scene, as one undo step: answers the combination */
export function group(sdf, nodes, op) {
  const host = nodes[0].parent
  const at = host.children.findIndex((c) => c.id === nodes[0].id)
  const made = sdf.addNode(host, op)
  sdf.moveNode(made.id, host.id, at)
  for (const node of nodes) sdf.moveNode(node.id, made.id, made.children.length)
  return made
}

/** the tree as adding the modifier op to nodes would leave it, the scene untouched */
export function modifiedTree(sdf, nodes, op) {
  const chosen = new Set(nodes.map((n) => n.id))
  const visit = (n) => {
    const children = (n.children ?? []).map(visit)
    const extra = chosen.has(n.id) ? { modifiers: { value: [...n.modifiers, sdf._makeConfigFromLib(op)] } } : {}
    const same = children.every((c, i) => c === n.children[i])
    return same && !chosen.has(n.id) ? n : Object.create(n, { children: { value: children }, ...extra })
  }
  return visit(sdf.root)
}
