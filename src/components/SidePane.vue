<template>
  <div class="side-layout">
    <div class="side-pane" :class="{ dragging }" :style="{ width: `${open ? width : 0}px` }">
      <div class="side-content" :style="{ width: `${width}px` }"><slot name="pane" /></div>
    </div>
    <div v-show="open" class="side-handle" @pointerdown="startDrag" />
    <div class="side-main"><slot /></div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue"
import { storage } from "src/stores/scenes"

const props = defineProps({
  open: { type: Boolean, default: true },
  storageKey: { type: String, default: "side-pane-width" },
  min: { type: Number, default: 200 },
  max: { type: Number, default: 560 },
})

const clamp = (w) => Math.min(props.max, Math.max(props.min, w))
const width = ref(clamp(storage.prefs.get(props.storageKey, Number(localStorage.getItem(props.storageKey))) || 280))
const dragging = ref(false)
watch(width, (w) => storage.prefs.set(props.storageKey, w))

function startDrag(down) {
  const start = width.value - down.clientX
  dragging.value = true
  down.target.setPointerCapture(down.pointerId)
  const move = (e) => (width.value = clamp(start + e.clientX))
  const up = () => {
    dragging.value = false
    down.target.removeEventListener("pointermove", move)
  }
  down.target.addEventListener("pointermove", move)
  down.target.addEventListener("pointerup", up, { once: true })
}
</script>

<style scoped>
.side-layout {
  display: flex;
  width: 100%;
  height: 100%;
}
.side-pane {
  flex: none;
  overflow: hidden;
  transition: width 0.25s cubic-bezier(0.2, 0, 0, 1);
}
.side-pane.dragging {
  transition: none;
}
.side-content {
  height: 100%;
  border-radius: var(--ui-radius);
  overflow: hidden;
}
.side-handle {
  position: relative;
  flex: none;
  width: var(--ui-gap);
  cursor: col-resize;
  touch-action: none;
}
.side-handle::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 2px;
  margin: auto;
  border-radius: 1px;
  transition: background 0.15s;
}
.side-handle:hover::after {
  background: var(--ui-handle);
}
.side-main {
  position: relative;
  flex: 1;
  min-width: 0;
}
</style>
