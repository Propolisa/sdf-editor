<script setup>
// A 3D Viewport's main region: a clear surface over the canvas, where the scene draws through this area's camera. Its
// shading, overlays and camera are the area's own settings, saved with the layout.
import { inject, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { useArea } from "@propolisa/blender-ui"
import { defaultCamera, ownDisplay } from "src/lib/view-settings"

const area = useArea()
const surface = ref(null)
const regions = inject("viewRegions")
const global_settings = inject("global_settings")

const defaultView = inject("defaultView", () => null)
// the area's settings, filled where it has none: the global display, and a camera at the scene's default view (a layout
// saved without camera views keeps only their lens and clipping)
function register() {
  const kept = area.settings.value
  if (!kept.display) area.set("display", ownDisplay(global_settings.value.display))
  if (!kept.camera?.target) area.set("camera", { ...defaultCamera(), ...defaultView(), ...kept.camera })
  regions.set(area.id.value, { element: surface.value, own: area.settings.value })
}
onMounted(() => {
  register()
  // a layout opened from a file brings other settings: the view follows them
  watch(() => area.settings.value, register)
})
onBeforeUnmount(() => regions.delete(area.id.value))
</script>

<template>
  <div ref="surface" class="view3d" data-view3d></div>
</template>

<style scoped>
.view3d { position: absolute; inset: 0; }
</style>
