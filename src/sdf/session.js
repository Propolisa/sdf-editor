// A headless editing session over one scene, for any UI. Where the scene lives and how changes are undone is the
// host's: store.read() gives the scene, store.write(next, label) keeps a change (an app passes its own undoable
// command; historyStore below is a plain one). The session keeps only the selection.
import * as edit from './edit.js'

/** a store keeping its own undo and redo: { read, write, undo(), redo(), canUndo(), canRedo(), onChange(listener) } */
export function historyStore(initial, { limit = 200 } = {}) {
  let scene = initial
  const past = []
  const future = []
  const listeners = new Set()
  const notify = () => listeners.forEach((l) => l(scene))
  return {
    read: () => scene,
    write(next) {
      if (next === scene) return
      past.push(scene)
      if (past.length > limit) past.shift()
      future.length = 0
      scene = next
      notify()
    },
    undo() {
      if (!past.length) return
      future.push(scene)
      scene = past.pop()
      notify()
    },
    redo() {
      if (!future.length) return
      past.push(scene)
      scene = future.pop()
      notify()
    },
    canUndo: () => past.length > 0,
    canRedo: () => future.length > 0,
    onChange: (listener) => (listeners.add(listener), () => listeners.delete(listener)),
  }
}

/** { scene(), selected(), select(id), add(op, args), remove(), duplicate(), move(id, parentId, index), setArg(id, name,
 * value), setNode(id, fields), addModifier(op), removeModifier(id) }; edits act on the selection where they take none */
export function createSession(store, { onSelect = () => {} } = {}) {
  let selected = null
  const scene = () => store.read()
  const select = (id) => {
    selected = id
    onSelect(id)
  }
  // a node to add into: the selection if it can hold children, else its parent, else the root
  const into = () => {
    const s = scene()
    const node = selected != null && edit.find(s, selected)
    if (node?.children && node.op && !node.op.startsWith('sd')) return node.id
    let parent = s.id
    edit.walk(s, (n, p) => n.id === selected && p && (parent = p.id))
    return parent
  }
  const write = (next, label) => next !== scene() && store.write(next, label)

  return {
    scene,
    selected: () => selected,
    select,
    add(op, args) {
      const { scene: next, id } = edit.add(scene(), into(), edit.nodeFor(op, args))
      write(next, `Add ${op}`)
      select(id)
      return id
    },
    remove(id = selected) {
      write(edit.remove(scene(), id), 'Delete')
      if (id === selected) select(null)
    },
    duplicate(id = selected) {
      const { scene: next, id: copy } = edit.duplicate(scene(), id)
      write(next, 'Duplicate')
      select(copy)
      return copy
    },
    move: (id, parentId, index) => write(edit.move(scene(), id, parentId, index), 'Move'),
    setArg: (id, name, value) => write(edit.setArg(scene(), id, name, value), `Set ${name}`),
    setNode: (id, fields) => write(edit.setNode(scene(), id, fields), 'Set'),
    addModifier(op, id = selected) {
      const { scene: next, id: added } = edit.addModifier(scene(), id, op)
      write(next, `Add ${op}`)
      return added
    },
    removeModifier: (id) => write(edit.removeModifier(scene(), id), 'Remove modifier'),
  }
}
