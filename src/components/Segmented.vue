<template>
  <div class="segmented" role="radiogroup" :aria-label="label">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      :class="{ on: modelValue === o.value }"
      role="radio"
      :aria-checked="modelValue === o.value"
      :disabled="o.disable"
      @click="emit('update:modelValue', o.value)"
    >
      {{ o.label }}
    </button>
  </div>
</template>

<script setup>
// One choice of a few, as Blender's enum buttons: options [{ label, value, disable }]
defineProps({ modelValue: { type: [String, Number, Boolean], default: null }, options: { type: Array, required: true }, label: { type: String, default: "" } })
const emit = defineEmits(["update:modelValue"])
</script>

<style scoped>
.segmented {
  display: flex;
  border-radius: 4px;
  overflow: hidden;
}
.segmented button {
  flex: 1;
  min-width: 0;
  height: 24px;
  padding: 0 4px;
  border: none;
  background: #545454;
  color: #e6e6e6;
  font: inherit;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}
.segmented button.on {
  background: #4772b3;
}
.segmented button:disabled {
  opacity: 0.5;
  cursor: default;
}
@media (pointer: coarse) {
  .segmented button {
    height: 36px;
  }
}
</style>
