<template>
  <input
    v-if="typing"
    ref="input"
    class="number typing"
    :value="shown"
    @keydown.enter="commit"
    @keydown.esc="typing = false"
    @blur="commit"
  />
  <div
    v-else
    class="number"
    :style="{ '--fill': `${fill * 100}%` }"
    tabindex="0"
    role="slider"
    :aria-label="label"
    :aria-valuenow="modelValue"
    @pointerdown="press"
    @keydown.enter="type"
  >
    <span class="label">{{ label }}</span>
    <span class="value">{{ shown }}{{ unit }}</span>
  </div>
</template>

<script setup>
// A number as Blender's fields show it: drag across to scrub (Shift for fine steps), click to type
import { computed, nextTick, ref } from "vue"

const props = defineProps({
  modelValue: { type: Number, required: true },
  label: { type: String, default: "" },
  unit: { type: String, default: "" },
  min: { type: Number, default: -Infinity },
  max: { type: Number, default: Infinity },
  step: { type: Number, default: 0.01 },
})
const emit = defineEmits(["update:modelValue"])

const digits = computed(() => Math.max(0, Math.ceil(-Math.log10(props.step))))
const shown = computed(() => props.modelValue.toFixed(digits.value))
const fill = computed(() => (Number.isFinite(props.min) && Number.isFinite(props.max) ? (props.modelValue - props.min) / (props.max - props.min) : 0))
const clamp = (v) => Math.min(props.max, Math.max(props.min, v))
const set = (v) => emit("update:modelValue", clamp(Number(v.toFixed(digits.value))))

const typing = ref(false)
const input = ref(null)
function type() {
  typing.value = true
  nextTick(() => input.value?.select())
}
function commit(e) {
  const v = parseFloat(e.target.value)
  typing.value = false
  if (Number.isFinite(v)) set(v)
}

// a pixel of drag is a step; a press that never moves 3 px types instead
function press(down) {
  const start = props.modelValue, x0 = down.clientX
  let moved = false
  down.currentTarget.setPointerCapture(down.pointerId)
  const move = (e) => {
    const dx = e.clientX - x0
    if (!moved && Math.abs(dx) < 3) return
    moved = true
    set(start + dx * props.step * (e.shiftKey ? 0.1 : 1))
  }
  const up = (e) => {
    e.currentTarget.removeEventListener("pointermove", move)
    e.currentTarget.removeEventListener("pointerup", up)
    if (!moved) type()
  }
  down.currentTarget.addEventListener("pointermove", move)
  down.currentTarget.addEventListener("pointerup", up)
}
</script>

<style scoped>
.number {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  height: 24px;
  padding: 0 8px;
  border-radius: 4px;
  background: linear-gradient(90deg, #4772b3 var(--fill), #545454 var(--fill));
  color: #e6e6e6;
  font-size: 12px;
  line-height: 24px;
  cursor: ew-resize;
  user-select: none;
  touch-action: none;
}
.number:focus-visible {
  outline: 1px solid #8ab4ff;
}
.label {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.value {
  font-variant-numeric: tabular-nums;
}
.typing {
  width: 100%;
  border: 1px solid #8ab4ff;
  background: #222;
  text-align: center;
  cursor: text;
}
@media (pointer: coarse) {
  .number {
    height: 36px;
    line-height: 36px;
  }
}
</style>
