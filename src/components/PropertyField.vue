<template>
  <div class="property-field q-mb-sm">
    <div class="text-caption text-grey-4">{{ field.label }}<span v-if="field.kind === 'angle'"> (°)</span></div>
    <template v-if="field.kind === 'transform'">
      <div v-for="(_, part) in TRANSFORM_PARTS" :key="part" class="row items-center no-wrap">
        <div class="text-caption text-grey-5 part-label">{{ part }}</div>
        <vector-or-scalar-editor :model-value="parts[part]" @update:model-value="(v) => setPart(part, v)" />
      </div>
    </template>
    <div v-else-if="field.kind === 'blend'" class="row items-center no-wrap q-gutter-sm">
      <q-slider dark dense :model-value="modelValue" :min="0" :max="2" :step="0.01" class="col"
        @update:model-value="(v) => emit('update:modelValue', v)" />
      <vector-or-scalar-editor :model-value="modelValue" :default-value="fallback" @update:model-value="(v) => emit('update:modelValue', v)" />
    </div>
    <q-input v-else-if="typeof modelValue === 'string'" dense dark outlined :model-value="modelValue" debounce="400" @update:model-value="(v) => emit('update:modelValue', v)" />
    <vector-or-scalar-editor v-else :model-value="field.show(modelValue)" :default-value="fallback === null ? null : field.show(fallback)"
      @update:model-value="(v) => emit('update:modelValue', field.store(field.kind === 'count' ? v.map?.(Math.round) ?? Math.round(v) : v))" />
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import VectorOrScalarEditor from './VectorOrScalarEditor.vue'
import { fieldOf } from 'src/sdf/fields.js'

const props = defineProps({ modelValue: { type: [Number, Array, String], required: true }, op: String, name: String, type: String })
const emit = defineEmits(['update:modelValue'])
const field = computed(() => fieldOf(props.op, props.name, props.type))
const sdfScene = inject('sdf_scene')
// the op's own value for this argument, which Backspace puts back
const fallback = computed(() => {
  try {
    return sdfScene.value?._makeConfigFromLib(props.op).args?.[props.name] ?? null
  } catch {
    return null
  }
})

// a transform is edited as position, rotation in degrees and scale
const TRANSFORM_PARTS = { Position: 'position', Rotation: 'rotation', Scale: 'scale' }
const parts = computed(() => {
  const shown = field.value.show(props.modelValue)
  return Object.fromEntries(Object.entries(TRANSFORM_PARTS).map(([label, key]) => [label, shown[key]]))
})
const setPart = (part, value) => emit('update:modelValue', field.value.store({ ...field.value.show(props.modelValue), [TRANSFORM_PARTS[part]]: value }))
</script>

<style scoped>
.part-label {
  width: 4.5rem;
}
</style>
