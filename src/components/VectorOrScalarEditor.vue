<template>
  <div class="matrix-editor q-pa-sm bg-grey-9">
    <!-- Matrix layout when we have a parsed columns count -->
    <template v-if="isArray && cols > 1">
      <div class="matrix-row row no-wrap items-center q-mb-xs" v-for="(row, r) in rows" :key="r">
        <q-input v-for="(num, c) in row" :key="`r${r}c${c}`" dense dark outlined class="vector-cell"
          input-class="vose-text-input-centered" :model-value="shown(num)"
          @update:model-value="val => updateValue(r * cols + c, val)" @wheel="onWheel(r * cols + c, $event)"
          @pointerdown="scrub(r * cols + c, $event)" @pointerenter="hovered = r * cols + c" @pointerleave="hovered = null"
          :class="cellClasses(r, c, row.length)" />
      </div>
    </template>

    <!-- Fallback: single row -->
    <template v-else>
      <div class="matrix-row row no-wrap items-center">
        <q-input v-for="(num, i) in internalValues" :key="i" dense dark outlined class="vector-cell"
          input-class="vose-text-input-centered" :model-value="shown(num)" @update:model-value="val => updateValue(i, val)"
          @wheel="onWheel(i, $event)" @pointerdown="scrub(i, $event)" @pointerenter="hovered = i" @pointerleave="hovered = null"
          :class="[cellClasses(0, i, internalValues.length), axisClass(i)]" />
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: [Number, Array],
    required: true
  },
  /**
   * A WGSL matrix type, in short form (`matCxR<dtype>`)
   * or long form (`matrix<dtype, C, R>`).
   * E.g. "mat3x2<f32>" or "matrix<f32, 3, 2>".
   */
  wgslType: {
    type: String,
    default: ''
  },
  // the value Backspace over a field puts back, as Blender's
  defaultValue: {
    type: [Number, Array],
    default: null
  }
})
const emit = defineEmits(['update:modelValue'])

// Normalize modelValue to an array
const internalValues = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
)
const isArray = computed(() => Array.isArray(props.modelValue))

// Parse wgslType for columns & rows
const matrixDims = computed(() => {
  const s = props.wgslType.trim()
  let m

  // Short form: matCxR<...>
  m = /^mat(\d+)x(\d+)<.*>$/.exec(s)
  if (m) {
    return { cols: parseInt(m[1], 10), rows: parseInt(m[2], 10) }
  }

  // Long form: matrix<dtype, C, R>
  m = /^matrix<[^,]+,\s*(\d+),\s*(\d+)>$/.exec(s)
  if (m) {
    return { cols: parseInt(m[1], 10), rows: parseInt(m[2], 10) }
  }

  return null
})

// Number of columns to use in layout (0 means single row)
const cols = computed(() =>
  matrixDims.value && isArray.value && matrixDims.value.cols > 1
    ? matrixDims.value.cols
    : 0
)

// Break the flat array into rows of length `cols`
const rows = computed(() => {
  if (!cols.value) return []
  const out = []
  const flat = internalValues.value
  for (let i = 0; i < flat.length; i += cols.value) {
    out.push(flat.slice(i, i + cols.value))
  }
  return out
})

// Rounding classes for first & last cell only
function cellClasses(rowIndex, colIndex, rowLength) {
  const isFirst = rowIndex === 0 && colIndex === 0
  const isLast =
    (cols.value
      ? rowIndex === rows.value.length - 1 && colIndex === rowLength - 1
      : rowIndex === 0 && colIndex === rowLength - 1)
  return {
    'rounded-left': isFirst,
    'rounded-right': isLast
  }
}

// Central setter
function setValue(index, raw) {
  const n = parseFloat(raw)
  const val = isNaN(n) ? 0 : n

  if (isArray.value) {
    emit('update:modelValue', props.modelValue.map((v, i) => (i === index ? val : v)))
  } else {
    emit('update:modelValue', val)
  }
}

function updateValue(index, value) {
  setValue(index, value)
}

const shown = (value) => String(Math.round(Number(value) * 1000) / 1000)
const axisClass = (index) => (internalValues.value.length > 1 && index < 3 ? `axis-${'xyz'[index]}` : '')

// Blender's number field: drag sideways to change the value (Shift finer, Ctrl in whole steps), click to type
function scrub(index, down) {
  if (down.button !== 0 || document.activeElement === down.target) return
  const start = Number(internalValues.value[index]) || 0
  const step = Math.max(Math.abs(start), 1) * 0.005
  let dragged = false
  down.preventDefault()
  const move = (e) => {
    const dx = e.clientX - down.clientX
    if (!dragged && Math.abs(dx) < 3) return
    dragged = true
    document.body.style.cursor = 'ew-resize'
    const value = start + dx * step * (e.shiftKey ? 0.1 : 1)
    setValue(index, e.ctrlKey ? Math.round(value) : Math.round(value * 1000) / 1000)
  }
  const up = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
    document.body.style.cursor = ''
    if (!dragged) {
      down.target.focus()
      down.target.select?.()
    }
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}

// Ctrl+wheel steps the value under the pointer (Shift finer), as Blender's; the wheel alone scrolls the panel
function onWheel(index, e) {
  if (!e.ctrlKey) return
  e.preventDefault()
  const dir = e.deltaY < 0 ? 1 : -1
  const step = e.shiftKey ? 0.1 : 1

  const curr = Number(internalValues.value[index]) || 0
  setValue(index, curr + dir * step)
}

// Backspace over a field, not typing in it, puts back its default
const hovered = ref(null)
function reset(e) {
  if (e.key !== 'Backspace' || hovered.value === null || props.defaultValue === null || document.activeElement?.closest?.('input, textarea')) return
  e.preventDefault()
  const fallback = Array.isArray(props.defaultValue) ? props.defaultValue[hovered.value] : props.defaultValue
  setValue(hovered.value, fallback)
}
window.addEventListener('keydown', reset)
onBeforeUnmount(() => window.removeEventListener('keydown', reset))
</script>

<style>
.matrix-editor {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.matrix-row {
  display: flex;
}

.vector-cell {
  padding: 0;
}

.rounded-left {
  border-top-left-radius: 1.5rem !important;
  border-bottom-left-radius: 1.5rem !important;
}

.rounded-right {
  border-top-right-radius: 1.5rem !important;
  border-bottom-right-radius: 1.5rem !important;
}

.vose-text-input-centered {
  text-align: center;
  cursor: ew-resize;
}

.vose-text-input-centered:focus {
  cursor: text;
}

.axis-x { box-shadow: inset 0 -2px #e5484d; }
.axis-y { box-shadow: inset 0 -2px #46a758; }
.axis-z { box-shadow: inset 0 -2px #3e63dd; }
</style>
