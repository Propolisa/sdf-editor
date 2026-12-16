<template>
  <q-btn-group flat class="shading" :class="{ labelled }" data-shading>
    <q-btn v-for="m in MODES" :key="m.value" flat dense no-caps :class="{ on: (display.shading ?? 'solid') === m.value }" :aria-label="m.label" :data-shading-mode="m.value" @click="display.shading = m.value">
      <component :is="m.icon" :size="18" />
      <span v-if="labelled" class="label">{{ m.label }}</span>
      <q-tooltip v-if="!labelled" :delay="400">{{ m.label }}: {{ m.hint }} (Z for the pie)</q-tooltip>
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
// labelled: each mode named beside its icon, one under another, as a menu shows them
defineProps({ labelled: Boolean })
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
.shading.labelled {
  flex-direction: column;
}
.shading.labelled .q-btn :deep(.q-btn__content) {
  justify-content: flex-start;
  flex-wrap: nowrap;
  gap: 10px;
  padding: 0 14px 0 8px;
}
@media (pointer: coarse) {
  .shading .q-btn {
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
