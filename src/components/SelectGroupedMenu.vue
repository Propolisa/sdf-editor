<template>
  <!-- Shift G: Select Grouped at the pointer, as Blender's -->
  <div v-if="open" class="grouped" :style="{ left: `${at.x}px`, top: `${at.y}px` }" data-select-grouped @pointerdown.stop>
    <div class="title">Select Grouped</div>
    <button v-for="(g, kind) in GROUPED" :key="kind" type="button" @click="pick(kind)">{{ g.label }}</button>
  </div>
</template>

<script setup>
import { inject, onBeforeUnmount, ref, watch } from "vue"
import { GROUPED, selectGrouped } from "src/lib/select-keys.js"

const props = defineProps({ request: { type: Number, default: 0 } })
const state = inject("state")
const sdf = inject("sdf_scene")
const open = ref(false)
const at = ref({ x: 0, y: 0 })
let pointer = { x: 0, y: 0 }
const track = (e) => (pointer = { x: e.clientX, y: e.clientY })
const close = () => (open.value = false)
const onKey = (e) => open.value && e.key === "Escape" && close()
addEventListener("pointermove", track, { passive: true })
addEventListener("pointerdown", close)
addEventListener("keydown", onKey)
onBeforeUnmount(() => {
  removeEventListener("pointermove", track)
  removeEventListener("pointerdown", close)
  removeEventListener("keydown", onKey)
})
watch(() => props.request, () => {
  at.value = { x: Math.min(pointer.x - 20, innerWidth - 200), y: Math.min(pointer.y - 14, innerHeight - 190) }
  open.value = true
})
function pick(kind) {
  selectGrouped(state.value, sdf.value, kind)
  close()
}
</script>

<style scoped>
.grouped {
  position: fixed;
  z-index: 3000;
  min-width: 180px;
  padding: 4px;
  border-radius: 6px;
  background: #1f1f1f;
  border: 1px solid #3a3a3a;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
  font-size: 13px;
}
.title {
  padding: 4px 8px 6px;
  color: #999;
}
button {
  display: block;
  width: 100%;
  padding: 4px 8px;
  text-align: left;
  color: #ddd;
  background: none;
  border: 0;
  border-radius: 3px;
  cursor: pointer;
}
button:hover {
  background: #4772b3;
}
</style>
