<template>
  <q-btn-group flat class="shading" data-shading>
    <q-btn v-for="m in MODES" :key="m.value" flat dense :class="{ on: display.shading === m.value }" :aria-label="m.label" :data-shading-mode="m.value" @click="display.shading = m.value">
      <component :is="m.icon" :size="18" />
      <q-tooltip :delay="400">{{ m.label }}: {{ m.hint }} (Z)</q-tooltip>
    </q-btn>
  </q-btn-group>
</template>

<script setup>
// The viewport's shading as Blender's header buttons: Solid, Wireframe, Rendered (with the World)
import { computed, inject } from "vue"
import { Circle, CircleDashed, Sun } from "lucide-vue-next"

// the editor provides its settings as a computed
const provided = inject("global_settings")
const display = computed(() => provided.value.display)
const MODES = [
  { value: "wireframe", label: "Wireframe", hint: "contours", icon: CircleDashed },
  { value: "solid", label: "Solid", hint: "shapes on a neutral grid", icon: Circle },
  { value: "rendered", label: "Rendered", hint: "lit by the World", icon: Sun },
]
</script>

<style scoped>
.shading {
  border-radius: 6px;
  background: rgba(30, 30, 34, 0.8);
}
.shading .q-btn {
  min-width: 34px;
  min-height: 30px;
  color: #aab;
}
.shading .q-btn.on {
  color: #fff;
  background: var(--q-primary);
}
@media (pointer: coarse) {
  .shading .q-btn {
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
