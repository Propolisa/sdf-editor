// The editor's SDF view: the raymarcher (src/sdf/babylon/raymarch.js) fed the scene tree and the editor's settings.
import { watch, toRef } from 'vue'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { createAdaptiveResolution } from './adaptive-resolution.js'
import { DISPLAY_MODES } from './enums'

// switches in the address for finding a device's fault: ?prune=0 runs every point through the whole program, ?own=0
// keeps the interpreter rather than a structure's own shader
const query = new URLSearchParams(location.search)
export const PATHS = { prune: query.get('prune') !== '0', own: query.get('own') !== '0' }

// jittered samples each edge pixel of a still view takes
const SAMPLES = 16
// the view's pixels for each CSS pixel: the device's, at most 2
export const nativeRatio = () => Math.min(devicePixelRatio, 2)

export function setupRaymarchingPp(scene, camera, lightDir, sdf, global_settings, state) {
  const engine = scene.getEngine()
  // the Resolution setting is the least the march draws, in its CSS pixels a march pixel
  const adaptive = createAdaptiveResolution({
    engine,
    floor: () => Math.min(1, 1 / global_settings.display.resolution_multiplier / nativeRatio()),
    frameTime: (refresh) => (global_settings.display.target_fps === 'display' ? refresh : 1000 / global_settings.display.target_fps),
  })
  const raymarcher = createRaymarcher({
    size: adaptive.size,
    scene,
    camera,
    light: lightDir,
    own: PATHS.own,
    settings: () => ({
      ...global_settings.display.raymarch,
      resolution_multiplier: global_settings.display.resolution_multiplier,
      outline: global_settings.display.outline,
      samples: SAMPLES,
      debug: global_settings.display.debug,
      selected: state.selected_shape_id,
    }),
  })
  raymarcher.setTree(sdf.root, { prune: PATHS.prune })
  scene.onAfterRenderObservable.add(() => adaptive.frame(raymarcher.changes()))
  raymarcher.adaptive = adaptive
  sdf.onNeedsRedrawObservable.add(() => raymarcher.setTree(sdf.root, { prune: PATHS.prune }))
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
