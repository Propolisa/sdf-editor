// The editor's SDF view: the raymarcher (src/sdf/babylon/raymarch.js) fed the scene tree and the editor's settings.
import { watch, toRef } from 'vue'
import { createRaymarcher } from 'src/sdf/babylon/raymarch.js'
import { DISPLAY_MODES } from './enums'

export function setupRaymarchingPp(scene, camera, lightDir, sdf, global_settings, state) {
  const raymarcher = createRaymarcher({
    scene,
    camera,
    light: lightDir,
    settings: () => ({
      ...global_settings.display.raymarch,
      resolution_multiplier: global_settings.display.resolution_multiplier,
      outline: global_settings.display.outline,
      debug: global_settings.display.debug,
      selected: state.selected_shape_id,
    }),
  })
  raymarcher.setTree(sdf.root)
  sdf.onNeedsRedrawObservable.add(() => raymarcher.setTree(sdf.root))
  scene.onAfterRenderObservable.add(() => {
    state.selected_shape_id_buffer = raymarcher.hovered()
  })
  watch(
    toRef(global_settings.display, 'mode'),
    (mode) => {
      raymarcher.setEnabled(mode === DISPLAY_MODES.combined)
      if (mode === DISPLAY_MODES.poly) global_settings.display.resolution_multiplier = 1
    },
    { immediate: true },
  )
  scene.onDisposeObservable.add(() => raymarcher.dispose())
  return raymarcher
}
