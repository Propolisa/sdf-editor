// Undo and redo for an SDF scene. A step is the scene as it settles after an edit, so a drag or a typed value is
// one step; edited() after any change, and changes that leave the tree as it was (selection, hover) make none.
export function createHistory(scene, { limit = 200, settle = 300 } = {}) {
  const snapshot = () => JSON.stringify(scene.snapshot())
  const past = [snapshot()]
  const future = []
  let pending = null
  let restoring = false

  function commit() {
    clearTimeout(pending)
    pending = null
    const now = snapshot()
    if (now === past.at(-1)) return
    past.push(now)
    if (past.length > limit) past.shift()
    future.length = 0
  }

  function restore(json) {
    restoring = true
    scene.restore(JSON.parse(json))
    restoring = false
  }

  function edited() {
    if (restoring) return
    clearTimeout(pending)
    pending = setTimeout(commit, settle)
  }

  return {
    edited,
    undo() {
      commit()
      if (past.length < 2) return false
      future.push(past.pop())
      restore(past.at(-1))
      return true
    },
    redo() {
      if (!future.length) return false
      past.push(future.pop())
      restore(past.at(-1))
      return true
    },
    // the steps as Blender's undo history lists them, for the interface's Edit menu (@propolisa/blender-ui)
    done: () => past.slice(1).map(() => "Edit"),
    undone: () => future.map(() => "Edit"),
    position: () => past.length - 1,
    dispose() {
      clearTimeout(pending)
    },
  }
}
