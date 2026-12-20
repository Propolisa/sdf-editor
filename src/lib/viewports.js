// The 3D Viewports of one scene, drawn on one canvas as Blender draws its regions in one window: each area showing a
// 3D Viewport is a camera whose viewport is that area's main region and an SDF raymarcher of its own, with its own
// shading, overlays and camera (view-settings.js). Babylon takes input on root, the canvas's box, and the viewport an
// event happens in (its surface element, marked data-view3d) takes it: its camera the pointer, the view's controls
// (editor-controls.js use) its keys.
import { ArcRotateCamera, Vector3, Viewport } from "@babylonjs/core"
import { reactive, watch } from "vue"
import { defaultCamera, viewSettings } from "./view-settings.js"
import { cameraOf, fitCamera, goTo } from "./view-camera.js"

/** scene, root(): Babylon's input element, holding the canvas and the areas; raymarch(camera, settings, active): the view's SDF
 * raymarcher; global_settings; redraw(). Returns { add, remove, active, views, onActive } */
export function createViewports({ scene, root, raymarch, global_settings, redraw }) {
  const engine = scene.getEngine()
  const views = new Map()
  let active = null
  const listeners = new Set()
  scene.activeCameras = []

  // a main region's box as a share of the canvas, from the canvas's bottom left as Babylon's viewports are
  const viewportOf = (element) => {
    const c = engine.getRenderingCanvas().getBoundingClientRect(), r = element.getBoundingClientRect()
    if (!c.width || !c.height) return new Viewport(0, 0, 0, 0)
    return new Viewport((r.left - c.left) / c.width, (c.bottom - r.bottom) / c.height, r.width / c.width, r.height / c.height)
  }
  const fitView = (view) => {
    const v = viewportOf(view.element)
    const old = view.camera.viewport
    if (v.x !== old.x || v.y !== old.y || v.width !== old.width || v.height !== old.height) view.camera.viewport = v
    const { width, height } = view.element.getBoundingClientRect()
    fitCamera(view.camera, view.kept, width / Math.max(1, height))
  }
  const fitting = scene.onBeforeRenderObservable.add(() => views.forEach(fitView))

  /** the viewport of area `id`: its surface `element`, and its own reactive { display, camera } or null to show the
   * editor's settings through a default camera */
  function add(id, element, own) {
    remove(id)
    const kept = own?.camera ?? reactive(defaultCamera())
    const camera = new ArcRotateCamera(`view ${id}`, 0, 1, 10, Vector3.Zero(), scene)
    camera.useNaturalPinchZoom = true
    camera.lowerRadiusLimit = 0.01
    goTo(camera, kept)
    // the settings keep the camera as it settles, for the layout's save
    let keeping = null
    const keep = () => {
      redraw()
      clearTimeout(keeping)
      keeping = setTimeout(() => Object.assign(kept, cameraOf(camera)), 300)
    }
    camera.onViewMatrixChangedObservable.add(keep)
    camera.onProjectionMatrixChangedObservable.add(keep)
    const view = { id, element, own, kept, camera, settings: own?.display ? viewSettings(global_settings, own) : global_settings }
    views.set(id, view)
    // fitted at once, so a view framed as it opens frames through its own lens
    fitView(view)
    view.raymarcher = raymarch(camera, view.settings, () => active === view)
    scene.activeCameras.push(camera)
    // a projection chosen in the sidebar
    const projecting = watch(() => kept.projection, (projection) => goTo(camera, { ...cameraOf(camera), projection }))
    view.dispose = () => {
      projecting()
      clearTimeout(keeping)
      view.raymarcher.dispose()
      camera.dispose()
    }
    if (!active) activate(view)
    if (!driven) drive(view)
    redraw()
    return view
  }

  function remove(id) {
    const view = views.get(id)
    if (!view) return
    views.delete(id)
    if (scene.activeCameras) scene.activeCameras = scene.activeCameras.filter((c) => c !== view.camera)
    if (active === view) activate(views.values().next().value ?? null)
    if (driven === view) drive(null)
    view.dispose()
    redraw()
  }

  // the viewport the pointer is over takes the keys; one pressed or scrolled in takes the pointer, and a press anywhere
  // else (a panel, a header) leaves every camera alone
  function activate(view) {
    if (view === active) return
    active = view
    for (const fn of listeners) fn(view)
  }
  let driven = null
  const drive = (view) => {
    if (view === driven) return
    driven?.camera.detachControl()
    driven = view
    view?.camera.attachControl(true)
  }
  const owner = (e) => [...views.values()].find((v) => v.element === e.target)
  const follow = (e) => {
    if (e.buttons) return
    const view = owner(e)
    if (view) activate(view)
  }
  let pressedView = null
  const press = (e) => {
    const view = owner(e)
    pressedView = view ?? null
    if (view) activate(view)
    drive(view ?? null)
  }
  // Babylon captures every press on its input element; one outside the views stays with what it pressed, so a panel's
  // buttons and tabs get their clicks (heard after Babylon's own listener)
  const release = (e) => !pressedView && element.hasPointerCapture(e.pointerId) && element.releasePointerCapture(e.pointerId)
  const element = root()
  element.addEventListener("pointermove", follow, { capture: true, passive: true })
  element.addEventListener("pointerdown", press, { capture: true })
  element.addEventListener("wheel", press, { capture: true, passive: true })
  element.addEventListener("pointerdown", release)

  return {
    add,
    remove,
    views,
    active: () => active,
    /** fn(view) each time another viewport takes the input */
    onActive: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
    /** the viewport an event happened in */
    owner,
    dispose() {
      listeners.clear()
      scene.onBeforeRenderObservable.remove(fitting)
      element.removeEventListener("pointermove", follow, { capture: true })
      element.removeEventListener("pointerdown", press, { capture: true })
      element.removeEventListener("wheel", press, { capture: true })
      element.removeEventListener("pointerdown", release)
      for (const id of [...views.keys()]) remove(id)
    },
  }
}
