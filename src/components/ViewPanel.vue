<script setup>
// A 3D Viewport's View panel, as Blender's sidebar: its projection, lens and clipping, and its default view, which is
// the scene's (saved with it, where an opened scene starts) unless the viewport keeps one of its own.
import { computed, inject } from "vue"
import { useArea } from "@propolisa/blender-ui"
import NumberField from "./NumberField.vue"
import Segmented from "./Segmented.vue"

const area = useArea()
const viewport = inject("viewport")
const camera = computed(() => area.settings.value.camera)
const PROJECTIONS = [
  { label: "Perspective", value: "perspective" },
  { label: "Orthographic", value: "orthographic" },
]
const autoClip = computed({ get: () => camera.value.clipStart == null, set: (auto) => (camera.value.clipStart = auto ? null : 0.01) })
const id = () => area.id.value
</script>

<template>
  <div v-if="camera" class="view-panel">
    <Segmented v-model="camera.projection" :options="PROJECTIONS" label="Projection" />
    <NumberField v-model="camera.lens" label="Focal length" unit="mm" :min="1" :max="250" :step="1" />
    <q-toggle v-model="autoClip" dense dark label="Clip start from distance" />
    <NumberField v-if="!autoClip" v-model="camera.clipStart" label="Clip start" unit="m" :min="0.0001" :max="10" :step="0.001" />
    <NumberField v-model="camera.clipEnd" label="Clip end" unit="m" :min="1" :max="100000" :step="10" />
    <div class="label">Default view: {{ camera.home ? "this viewport's" : "the scene's" }}</div>
    <div class="buttons">
      <q-btn dense flat no-caps size="sm" label="View from default" @click="viewport.viewFromDefault(id())" />
      <q-btn dense flat no-caps size="sm" label="Set for the scene" @click="viewport.setSceneDefault(id())" />
      <q-btn dense flat no-caps size="sm" label="Set for this viewport" @click="camera.home = viewport.viewOf(id())" />
      <q-btn v-if="camera.home" dense flat no-caps size="sm" label="Use the scene's" @click="delete camera.home" />
    </div>
  </div>
</template>

<style scoped>
.view-panel {
  display: grid;
  gap: 6px;
}
.label {
  margin-top: 4px;
  color: #aab;
}
.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
}
</style>
