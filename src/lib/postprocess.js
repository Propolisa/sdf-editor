// The editor's SDF view: the raymarcher (src/sdf/babylon/raymarch.js) fed the scene tree and the editor's settings.
import { watch, toRef } from 'vue'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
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
// the view's pixels for each CSS pixel: the device's, at most 2
export const nativeRatio = () => Math.min(devicePixelRatio, 2)

// what local view shows: the node alone, still placed and warped by its ancestors, or the whole tree given 0
export function shownTree(sdf, id) {
  const path = []
  for (let n = id && sdf.findNodeById(id); n; n = n.parent) path.unshift(n)
  if (!path.length) return sdf.root
  return path.reduceRight((inner, n) => Object.create(n, { op: { value: 'opUnion' }, children: { value: [inner] } }))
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
  const raymarcher = createRaymarcher({
    size: PATHS.share ? () => ({ width: Math.ceil(engine.getRenderWidth() * PATHS.share), height: Math.ceil(engine.getRenderHeight() * PATHS.share) }) : adaptive.size,
    scene,
    camera,
    light: lightDir,
    own: PATHS.own,
    settings: () => ({
      ...global_settings.display.raymarch,
      resolution_multiplier: global_settings.display.resolution_multiplier,
      outline: global_settings.display.outline,
      grid: global_settings.display.show_world_grid && (global_settings.display.shading !== 'rendered' || global_settings.display.rendered_grid),
      shading: global_settings.display.shading,
      wireframe: global_settings.display.wireframe,
      world,
      samples: SAMPLES,
      debug: global_settings.display.debug,
      selected: state.selected_shape_id,
      selection: state.selection,
    }),
  })
  const show = () => raymarcher.setTree(shownTree(sdf, state.local_view), { prune: PATHS.prune })
  show()
  scene.onAfterRenderObservable.add(() => adaptive.frame(raymarcher.changes()))
  raymarcher.adaptive = adaptive
  sdf.onNeedsRedrawObservable.add(show)
  watch(toRef(state, 'local_view'), show)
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
  scene.onDisposeObservable.add(() => raymarcher.dispose())
  return raymarcher
}
