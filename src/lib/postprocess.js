// The editor's SDF view: the raymarcher (src/sdf/babylon/raymarch.js) fed the scene tree and the editor's settings.
import { watch, toRef } from 'vue'
import { createRaymarcher } from 'src/sdf/babylon/index.js'
import { DISPLAY_MODES } from './enums'

// switches in the address for finding a device's fault: ?prune=0 runs every point through the whole program, ?own=0
// keeps the interpreter rather than a structure's own shader
const query = new URLSearchParams(location.search)
export const PATHS = { prune: query.get('prune') !== '0', own: query.get('own') !== '0' }

export function setupRaymarchingPp(scene, camera, lightDir, sdf, global_settings, state) {
  const raymarcher = createRaymarcher({
    scene,
    camera,
    light: lightDir,
    own: PATHS.own,
    settings: () => ({
      ...global_settings.display.raymarch,
      resolution_multiplier: global_settings.display.resolution_multiplier,
      outline: global_settings.display.outline,
      debug: global_settings.display.debug,
      selected: state.selected_shape_id,
    }),
  })
  raymarcher.setTree(sdf.root, { prune: PATHS.prune })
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
