// The editor's SDF view: the raymarcher (src/sdf/babylon/raymarch.js) fed the scene tree and the editor's settings.
import { effectScope, watch, toRef } from 'vue'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { createSdfMaterials } from 'src/sdf/babylon/pbr.js'
import { createBabylonWorld } from 'src/sdf/babylon/world.js'
import { createSceneMeshes } from 'src/sdf/babylon/meshes.js'
import { createAdaptiveResolution } from './adaptive-resolution.js'
import { DISPLAY_MODES } from './enums'
import { B_OPS } from './b-lib.js'
import { worldUniforms } from 'src/sdf/world.js'

// switches in the address for finding a device's fault: ?prune=0 runs every point through the whole program, ?own=0
// keeps the interpreter rather than a structure's own shader, ?share=0.33 marches that share of the view's pixels on a
// side, moving or still
const query = new URLSearchParams(location.search)

/** the shading the SDF draws in: Solid in Wireframe while the SDF's wires are off */
export const sdfShading = (display) => (display.shading === 'wireframe' && display.wireframe?.sdf === false ? 'solid' : display.shading)
export const PATHS = { prune: query.get('prune') !== '0', own: query.get('own') !== '0', share: Number(query.get('share')) || null }

// jittered samples each edge pixel of a still view takes
const SAMPLES = 16
// while the view moves a march takes one occlusion sample for every MOVING_AO, standing for them; once the view is
// still it takes them all
const MOVING_AO = 4
// the view's pixels for each CSS pixel: the device's, at most 2
export const nativeRatio = () => Math.min(devicePixelRatio, 2)

// the given nodes alone (an id or ids), still placed and warped by their ancestors, or the whole tree given none:
// what local view shows, and what X-ray outlines
export function shownTree(sdf, ids, hiddenIn = null) {
  const chosen = new Set([ids].flat().filter(Boolean))
  const root = (hiddenIn && unhidden(sdf.root, hiddenIn)) || (hiddenIn ? Object.create(sdf.root, { children: { value: [] } }) : sdf.root)
  if (!chosen.size) return root
  const keep = (n) => {
    if (chosen.has(n.id)) return n
    const kept = (n.children ?? []).map(keep).filter(Boolean)
    return kept.length ? Object.create(n, { op: { value: 'opUnion' }, children: { value: kept } }) : null
  }
  return keep(root) ?? root
}

/** the tree without the nodes hidden where kind (viewport, render) draws, each muted with its subtree, and without a
 * combination left empty: null when nothing is left */
export function unhidden(node, kind) {
  const all = node.children ?? []
  const children = all.filter((c) => !c.hidden?.[kind]).map((c) => unhidden(c, kind)).filter(Boolean)
  if (all.length && !children.length) return null
  const modifiers = node.modifiers?.filter((m) => !m.hidden?.[kind])
  const same = children.length === all.length && children.every((c, i) => c === all[i]) && modifiers?.length === node.modifiers?.length
  return same ? node : Object.create(node, { children: { value: children }, modifiers: { value: modifiers } })
}

// the ids of the given nodes and everything under them: a selected group outlines all its shapes
function subtrees(sdf, ids = []) {
  const out = []
  const walk = (n) => {
    out.push(n.id)
    for (const c of n.children ?? []) walk(c)
  }
  for (const id of ids) {
    const node = id && sdf.findNodeById(id)
    if (node) walk(node)
  }
  return out
}

// the overlay's target narrows each side to the target's subtree where that holds its kind: SDF shapes for the SDF,
// Babylon nodes for the meshes; the root by default
function overlayTarget(sdf, id) {
  const all = subtrees(sdf, [sdf.root.id])
  const ids = id ? subtrees(sdf, [id]) : all
  const nodes = ids.map((i) => sdf.findNodeById(i))
  const babylon = nodes.filter((n) => B_OPS[n?.op]).map((n) => n.id)
  const shapes = nodes.some((n) => n && !B_OPS[n.op] && !n.children?.length)
  return { target: shapes ? ids : all, targetMeshes: id && babylon.length ? new Set(babylon) : null }
}

/** One view's SDF raymarcher, under camera with the view's settings (view-settings.js); active() while the pointer is
 * in its view, so its hover is the editor's. dispose() takes it away with everything it watches. */
export function setupRaymarchingPp(scene, camera, lightDir, sdf, global_settings, state, active = () => true) {
  const engine = scene.getEngine()
  const watching = effectScope()
  const observers = []
  const each = (observable, fn) => observers.push([observable, observable.add(fn)])
  // the camera's part of the canvas in pixels
  const full = () => ({ width: Math.round(camera.viewport.width * engine.getRenderWidth(true)), height: Math.round(camera.viewport.height * engine.getRenderHeight(true)) })
  // the Resolution setting is the least the march draws, in its CSS pixels a march pixel
  const adaptive = createAdaptiveResolution({
    engine,
    floor: () => Math.min(1, 1 / global_settings.display.resolution_multiplier / nativeRatio()),
    view: full,
    frameTime: (refresh) => (global_settings.display.target_fps === 'display' ? refresh : 1000 / global_settings.display.target_fps),
  })
  // the World as the shaders read it, made again only when it changes
  let world = worldUniforms(sdf.world)
  sdf.onWorldChangedObservable?.add((w) => (world = worldUniforms(w)))
  let hidden = () => null
  // the selection's shapes as the outlines mark them, worked out again when the selection or the tree changes
  let marks = null
  let markedFor = ''
  const marked = () => {
    const target = global_settings.display.overlay.target
    const key = `${state.selection}|${state.selected_shape_id}|${target}`
    if (!marks || key !== markedFor) marks = { ids: subtrees(sdf, state.selection), active: subtrees(sdf, [state.selected_shape_id]), ...overlayTarget(sdf, target) }
    markedFor = key
    return marks
  }
  const optimise = () => global_settings.display.optimise
  const raymarcher = createRaymarcher({
    size: PATHS.share
      ? () => ({ width: Math.ceil(full().width * PATHS.share), height: Math.ceil(full().height * PATHS.share) })
      : () => (optimise().dynamic ? adaptive.size() : full()),
    edges: () => optimise().edges && (PATHS.share || adaptive.edges()),
    temporal: () => optimise().temporal,
    warm: () => optimise().warm,
    volume: () => optimise().volume,
    pbr: () => optimise().pbr,
    pbrReady: () => !!sceneShading.get(scene)?.materials.ready(),
    scene,
    camera,
    viewSize: full,
    light: lightDir,
    own: () => optimise().own,
    settings: () => ({
      ...global_settings.display.raymarch,
      ao_every: optimise().ao && optimise().dynamic && adaptive.moving() ? MOVING_AO : 1,
      resolution_multiplier: global_settings.display.resolution_multiplier,
      outline: global_settings.display.outline,
      rendered_selection: global_settings.display.rendered_selection,
      overlay: global_settings.display.overlays !== false ? global_settings.display.overlay : null,
      transforming: !!state.transforming,
      grid: global_settings.display.overlays !== false && global_settings.display.show_world_grid && (global_settings.display.shading !== 'rendered' || global_settings.display.rendered_grid),
      // Wireframe draws the SDF solid where its wires are off
      shading: sdfShading(global_settings.display),
      wireframe: global_settings.display.wireframe,
      world,
      samples: optimise().refine ? SAMPLES : 0,
      debug: global_settings.display.debug,
      clip: global_settings.display.clip,
      selected: state.selected_shape_id,
      selection: marked(),
      hidden: () => hidden(),
    }),
  })
  // X-ray in Wireframe outlines the selection where other shapes hide it, from a march of the selection alone
  // which of a node's hides the view honours: Rendered the camera's, else the eye's
  const hiddenIn = () => (global_settings.display.shading === 'rendered' ? 'render' : 'viewport')
  const xray = () => global_settings.display.shading === 'wireframe' && global_settings.display.wireframe?.xray !== false && state.selection?.length > 0
  // made on X-ray's first use
  let selectionOnly = null
  const marchSelection = () => {
    const marcher = createRaymarcher({
      size: () => raymarcher.size(),
      scene,
      camera,
      light: lightDir,
      own: () => optimise().own,
      refines: false,
      settings: () => ({ ...global_settings.display.raymarch, occluded: false, selected: 0, samples: 0, debug: 'none', shading: 'solid', grid: false, clip: global_settings.display.clip }),
    })
    // marched only, never drawn on the view
    marcher.setEnabled(false)
    return marcher
  }
  let outlined = null
  const outline = () => {
    const key = xray() && state.selection.join()
    if (key && key !== outlined) {
      selectionOnly ??= marchSelection()
      selectionOnly.setTree(shownTree(sdf, state.selection, hiddenIn()), { prune: optimise().prune })
    }
    outlined = key
  }
  each(scene.onBeforeRenderObservable, () => {
    outline()
    if (outlined) selectionOnly.march()
  })
  hidden = () => (outlined ? selectionOnly.marched() : null)
  const show = () => {
    marks = null
    raymarcher.setTree(state.preview_tree ?? shownTree(sdf, state.local_view, hiddenIn()), { prune: optimise().prune })
    outlined = null
  }
  each(scene.onAfterRenderObservable, () => adaptive.frame(raymarcher.changes()))
  raymarcher.adaptive = adaptive
  each(sdf.onNeedsRedrawObservable, show)
  each(scene.onAfterRenderObservable, () => active() && (state.selected_shape_id_buffer = raymarcher.hovered()))
  watching.run(() => {
    watch(toRef(state, 'local_view'), show)
    watch(() => [state.preview_tree, hiddenIn()], show)
    watch(() => optimise().prune, show)
    watch(
      () => global_settings.display.mode,
      (mode) => {
        raymarcher.setEnabled(mode !== DISPLAY_MODES.poly)
        global_settings.extract.enabled = mode !== DISPLAY_MODES.raymarched
      },
      { immediate: true },
    )
  })
  show()
  // once, whether the view closes or the scene goes first
  const dispose = raymarcher.dispose
  let disposed = false
  raymarcher.dispose = () => {
    if (disposed) return
    disposed = true
    watching.stop()
    for (const [observable, observer] of observers) observable.remove(observer)
    dispose()
    adaptive.dispose()
    selectionOnly?.dispose()
  }
  scene.onDisposeObservable.add(() => raymarcher.dispose())
  return raymarcher
}

// each scene's World lighting, meshes and SDF materials, which every view shares
const sceneShading = new WeakMap()

/** The scene's shading shared by its views: Rendered lights the SDF with Babylon's own materials under the World, each
 * camera's draw reading the surface its own view marched. marcherOf(camera): that view's raymarcher. */
export function setupSceneShading(scene, sdf, marcherOf) {
  const current = () => marcherOf(scene.activeCamera)
  const lighting = createBabylonWorld({ scene, world: () => sdf.world })
  // Babylon's materials compile once the World is in place and the SDF's own shaders are done
  const settled = () => lighting.settled() && !!current()?.compiled()
  const materials = createSdfMaterials({ scene, raymarcher: { surface: () => current().surface() }, settled })
  createSceneMeshes({ scene, meshes: () => sdf.meshes, settled })
  sceneShading.set(scene, { materials })
}
