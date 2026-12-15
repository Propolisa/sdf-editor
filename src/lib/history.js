// Undo and redo for an SDF scene. A step is the scene as it settles after an edit, so a drag or a typed value is
// one step; notifications that leave the tree as it was (selection, hover) make none.
export function createHistory(scene, { limit = 200, settle = 300 } = {}) {
  const snapshot = () => JSON.stringify(scene.root.snapshot())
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

  const observer = scene.onNeedsRedrawObservable.add(() => {
    if (restoring) return
    clearTimeout(pending)
    pending = setTimeout(commit, settle)
  })

  return {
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
    dispose() {
      clearTimeout(pending)
      scene.onNeedsRedrawObservable.remove(observer)
    },
  }
}
