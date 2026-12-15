<template>
  <div class="property-field q-mb-sm">
    <div class="text-caption text-grey-4">{{ field.label }}<span v-if="field.kind === 'angle'"> (°)</span></div>
    <template v-if="field.kind === 'transform'">
      <div v-for="part in TRANSFORM_PARTS" :key="part" class="row items-center no-wrap">
        <div class="text-caption text-grey-5 part-label">{{ part }}</div>
        <vector-or-scalar-editor :model-value="parts[part]" @update:model-value="(v) => setPart(part, v)" />
      </div>
    </template>
    <div v-else-if="field.kind === 'blend'" class="row items-center no-wrap q-gutter-sm">
      <q-slider dark dense :model-value="modelValue" :min="0" :max="2" :step="0.01" class="col"
        @update:model-value="(v) => emit('update:modelValue', v)" />
      <vector-or-scalar-editor :model-value="modelValue" @update:model-value="(v) => emit('update:modelValue', v)" />
    </div>
    <vector-or-scalar-editor v-else :model-value="field.show(modelValue)"
      @update:model-value="(v) => emit('update:modelValue', field.store(field.kind === 'count' ? v.map?.(Math.round) ?? Math.round(v) : v))" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core'
import VectorOrScalarEditor from './VectorOrScalarEditor.vue'
import { fieldOf } from 'src/lib/fields.js'

const props = defineProps({ modelValue: { type: [Number, Array], required: true }, op: String, name: String, type: String })
const emit = defineEmits(['update:modelValue'])
const field = computed(() => fieldOf(props.op, props.name, props.type))

// a transform is stored as the inverse world matrix; it is edited as position, rotation in degrees and scale
const TRANSFORM_PARTS = ['Position', 'Rotation', 'Scale']
const DEGREES = 180 / Math.PI
const round = (v) => Math.round(v * 1000) / 1000
const parts = computed(() => {
  const scale = new Vector3()
  const rotation = new Quaternion()
  const position = new Vector3()
  Matrix.FromArray(props.modelValue).invert().decompose(scale, rotation, position)
  return {
    Position: position.asArray().map(round),
    Rotation: rotation.toEulerAngles().asArray().map((r) => round(r * DEGREES)),
    Scale: scale.asArray().map(round),
  }
})
function setPart(part, value) {
  const next = { ...parts.value, [part]: value }
  const world = Matrix.Compose(
    Vector3.FromArray(next.Scale),
    Quaternion.FromEulerAngles(...next.Rotation.map((d) => d / DEGREES)),
    Vector3.FromArray(next.Position),
  )
  emit('update:modelValue', world.invert().asArray().slice())
}
</script>

<style scoped>
.part-label {
  width: 4.5rem;
}
</style>
