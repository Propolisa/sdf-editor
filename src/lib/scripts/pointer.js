// The pointer over a 3D view, offered to scripts before the view orbits or selects: a press a script consumes keeps the
// rest of its drag (moves, release, the click after) from the view too. Listens on the window first, in capture.
// viewOf(event): the view the event is over, or null. dispatch(type, event): true when a script consumed it.
export function routePointer(viewOf, dispatch) {
  let held = null
  let swallowClick = false
  const eventAt = (e, view) => {
    const box = view.element.getBoundingClientRect()
    return { type: e.type, x: e.clientX - box.left, y: e.clientY - box.top, width: box.width, height: box.height, button: e.button, buttons: e.buttons, shift: e.shiftKey, ctrl: e.ctrlKey || e.metaKey, alt: e.altKey, view, native: e }
  }
  const stop = (e) => {
    e.stopImmediatePropagation()
    e.preventDefault()
  }
  const listeners = {
    pointerdown(e) {
      swallowClick = false
      const view = viewOf(e)
      if (!view || !dispatch("pointerdown", eventAt(e, view))) return
      held = { id: e.pointerId, view }
      stop(e)
    },
    pointermove(e) {
      if (held?.id === e.pointerId) {
        dispatch("pointermove", eventAt(e, held.view))
        return stop(e)
      }
      const view = !e.buttons && viewOf(e)
      if (view) dispatch("pointermove", eventAt(e, view))
    },
    pointerup(e) {
      if (held?.id !== e.pointerId) return
      dispatch("pointerup", eventAt(e, held.view))
      held = null
      swallowClick = true
      stop(e)
    },
    click(e) {
      if (!swallowClick) return
      swallowClick = false
      stop(e)
    },
  }
  listeners.pointercancel = listeners.pointerup
  for (const [type, fn] of Object.entries(listeners)) addEventListener(type, fn, { capture: true })
  return () => {
    for (const [type, fn] of Object.entries(listeners)) removeEventListener(type, fn, { capture: true })
  }
}
