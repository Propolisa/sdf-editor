// The editor's SDF view: the raymarcher (src/sdf/babylon/raymarch.js) fed the scene tree and the editor's settings.
import { watch, toRef } from 'vue'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { createSdfMaterials } from 'src/sdf/babylon/pbr.js'
import { createBabylonWorld } from 'src/sdf/babylon/world.js'
import { createSceneMeshes } from 'src/sdf/babylon/meshes.js'
import { createAdaptiveResolution } from './adaptive-resolution.js'
import { DISPLAY_MODES } from './enums'
import { worldUniforms } from 'src/sdf/world.js'

// switches in the address for finding a device's fault: ?prune=0 runs every point through the whole program, ?own=0
// keeps the interpreter rather than a structure's own shader, ?share=0.33 marches that share of the view's pixels on a
// side, moving or still
const query = new URLSearchParams(location.search)
export const PATHS = { prune: query.get('prune') !== '0', own: query.get('own') !== '0', share: Number(query.get('share')) || null }

// jittered samples each edge pixel of a still view takes
const SAMPLES = 16
// while the view moves a march takes one occlusion sample of every MOVING_AO, a different one each march, which the
// view's history averages; once the view is still it takes them all
const MOVING_AO = 4
// the view's pixels for each CSS pixel: the device's, at most 2
export const nativeRatio = () => Math.min(devicePixelRatio, 2)

// the given nodes alone (an id or ids), still placed and warped by their ancestors, or the whole tree given none:
// what local view shows, and what X-ray outlines
export function shownTree(sdf, ids) {
  const chosen = new Set([ids].flat().filter(Boolean))
  if (!chosen.size) return sdf.root
  const keep = (n) => {
    if (chosen.has(n.id)) return n
    const kept = (n.children ?? []).map(keep).filter(Boolean)
    return kept.length ? Object.create(n, { op: { value: 'opUnion' }, children: { value: kept } }) : null
  }
  return keep(sdf.root) ?? sdf.root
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

export function setupRaymarchingPp(scene, camera, lightDir, sdf, global_settings, state) {
  const engine = scene.getEngine()
  // the Resolution setting is the least the march draws, in its CSS pixels a march pixel
  const adaptive = createAdaptiveResolution({
    engine,
    floor: () => Math.min(1, 1 / global_settings.display.resolution_multiplier / nativeRatio()),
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
    const key = `${state.selection}|${state.selected_shape_id}`
    if (!marks || key !== markedFor) marks = { ids: subtrees(sdf, state.selection), active: subtrees(sdf, [state.selected_shape_id]) }
    markedFor = key
    return marks
  }
  const optimise = () => global_settings.display.optimise
  // Babylon's materials for the SDF (src/sdf/babylon/pbr.js), made once the raymarcher is
  let sdfMaterials = null
  const full = () => ({ width: engine.getRenderWidth(true), height: engine.getRenderHeight(true) })
  const raymarcher = createRaymarcher({
    size: PATHS.share
      ? () => ({ width: Math.ceil(engine.getRenderWidth(true) * PATHS.share), height: Math.ceil(engine.getRenderHeight(true) * PATHS.share) })
      : () => (optimise().dynamic ? adaptive.size() : full()),
    edges: () => optimise().edges && (PATHS.share || adaptive.edges()),
    temporal: () => optimise().temporal,
    warm: () => optimise().warm,
    volume: () => optimise().volume,
    pbr: () => optimise().pbr,
    pbrReady: () => !!sdfMaterials?.ready(),
    scene,
    camera,
    light: lightDir,
    own: () => optimise().own,
    settings: () => ({
      ...global_settings.display.raymarch,
      ao_every: optimise().ao && optimise().dynamic && adaptive.moving() ? MOVING_AO : 1,
      resolution_multiplier: global_settings.display.resolution_multiplier,
      outline: global_settings.display.outline,
      grid: global_settings.display.show_world_grid && (global_settings.display.shading !== 'rendered' || global_settings.display.rendered_grid),
      shading: global_settings.display.shading,
      wireframe: global_settings.display.wireframe,
      world,
      samples: optimise().refine ? SAMPLES : 0,
      debug: global_settings.display.debug,
      selected: state.selected_shape_id,
      selection: marked(),
      hidden: () => hidden(),
    }),
  })
  // X-ray in Wireframe outlines the selection where other shapes hide it, from a march of the selection alone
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
      settings: () => ({ ...global_settings.display.raymarch, occluded: false, selected: 0, samples: 0, debug: 'none', shading: 'solid', grid: false }),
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
      selectionOnly.setTree(shownTree(sdf, state.selection), { prune: optimise().prune })
    }
    outlined = key
  }
  scene.onBeforeRenderObservable.add(() => {
    outline()
    if (outlined) selectionOnly.march()
  })
  hidden = () => (outlined ? selectionOnly.marched() : null)
  const show = () => {
    marks = null
    raymarcher.setTree(shownTree(sdf, state.local_view), { prune: optimise().prune })
    outlined = null
  }
  show()
  scene.onAfterRenderObservable.add(() => adaptive.frame(raymarcher.changes()))
  raymarcher.adaptive = adaptive
  sdf.onNeedsRedrawObservable.add(show)
  watch(toRef(state, 'local_view'), show)
  watch(() => optimise().prune, show)
  scene.onAfterRenderObservable.add(() => {
    state.selected_shape_id_buffer = raymarcher.hovered()
  })
  watch(
    toRef(global_settings.display, 'mode'),
    (mode) => {
      raymarcher.setEnabled(mode !== DISPLAY_MODES.poly)
      global_settings.extract.enabled = mode !== DISPLAY_MODES.raymarched
    },
    { immediate: true },
  )
  scene.onDisposeObservable.add(() => {
    raymarcher.dispose()
    adaptive.dispose()
    selectionOnly?.dispose()
  })
  // Rendered lights the SDF with Babylon's own materials, under the World as Babylon's lights and environment
  const lighting = createBabylonWorld({ scene, world: () => sdf.world })
  // Babylon's materials compile once the World is in place and the SDF's own shaders are done
  const settled = () => lighting.settled() && raymarcher.compiled()
  sdfMaterials = createSdfMaterials({ scene, raymarcher, settled })
  createSceneMeshes({ scene, meshes: () => sdf.meshes, settled })
  return raymarcher
}
