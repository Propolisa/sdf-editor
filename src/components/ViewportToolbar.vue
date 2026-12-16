<template>
  <div class="toolbar-room">
  <div class="viewport-toolbar" data-viewport-toolbar>
    <div class="group" role="radiogroup" aria-label="Tool">
      <q-btn v-for="t in TOOLS" :key="t.value" flat :class="{ on: viewport.tool === t.value }" role="radio" :aria-checked="viewport.tool === t.value" :aria-label="t.label" :data-tool="t.value" @click="viewport.tool = t.value">
        <component :is="t.icon" :size="20" />
        <q-tooltip :delay="400">{{ t.label }}: a drag on the selection {{ t.does }}</q-tooltip>
      </q-btn>
    </div>
    <div class="group">
      <q-btn flat aria-label="Frame" data-frame @click="frame"><Focus :size="20" /></q-btn>
      <q-btn flat aria-label="Undo" data-undo @click="viewport.undo()"><Undo2 :size="20" /></q-btn>
      <q-btn flat aria-label="Redo" data-redo @click="viewport.redo()"><Redo2 :size="20" /></q-btn>
    </div>
    <div class="group">
      <q-btn flat aria-label="Shading" data-shading-menu>
        <component :is="shadingIcon" :size="20" />
        <q-menu anchor="top right" self="bottom right" :offset="[0, 8]">
          <ShadingSwitch v-close-popup labelled />
        </q-menu>
      </q-btn>
    </div>
  </div>
  </div>
</template>

<script setup>
// The phone's tools along the viewport's foot: what a drag on the selection does, Frame, Undo, Redo and the shading
import { Move, Rotate3d, Scaling, Focus, Undo2, Redo2, Circle, CircleDashed, Sun } from "lucide-vue-next"
import { computed, inject } from "vue"
import ShadingSwitch from "./ShadingSwitch.vue"

// the editor page's view: its tool, frame, undo and redo
const viewport = inject("viewport")
const state = inject("state")
const frame = () => viewport.frame(state.value.selected_shape_id)
// the shading in one button, its three modes in a menu above it, as the bar has room for seven
const settings = inject("global_settings")
const shadingIcon = computed(() => ({ wireframe: CircleDashed, rendered: Sun })[settings.value.display.shading] ?? Circle)

const TOOLS = [
  { value: "move", label: "Move", does: "moves it", icon: Move },
  { value: "rotate", label: "Rotate", does: "turns it", icon: Rotate3d },
  { value: "scale", label: "Scale", does: "scales it", icon: Scaling },
]
</script>

<style scoped>
/* the width the toolbar may take: its seven buttons and two gaps shrink to fit it, to 40 px buttons at least */
.toolbar-room {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: calc(12px + env(safe-area-inset-bottom));
  z-index: 5;
  container-type: inline-size;
  pointer-events: none;
}
.viewport-toolbar {
  --button: clamp(40px, calc((100cqi - 12px) / 7), 44px);
  display: flex;
  justify-content: center;
  gap: clamp(2px, calc((100cqi - 7 * var(--button)) / 2), 6px);
}
.group {
  display: flex;
  border-radius: 10px;
  background: rgba(30, 30, 34, 0.85);
  backdrop-filter: blur(4px);
  pointer-events: auto;
}
.viewport-toolbar :deep(.q-btn) {
  width: var(--button);
  min-width: 0;
  min-height: var(--button);
  padding: 0;
  color: #c8cad0;
}
.viewport-toolbar :deep(.q-btn.on) {
  color: #fff;
  background: var(--q-primary);
}
</style>
