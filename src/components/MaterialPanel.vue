<template>
  <div class="material">
    <div class="colour">
      <label class="pick" :style="{ background: hex }">
        <input type="color" :value="hex" aria-label="Colour" @input="(e) => set(rgb(e.target.value))" />
      </label>
      <div class="column">
        <span>Colour</span>
        <span class="code">{{ hex }}</span>
      </div>
    </div>
    <div class="presets">
      <button v-for="p in PRESETS" :key="p" type="button" :style="{ background: p }" :aria-label="p" :class="{ on: p === hex }" @click="set(rgb(p))" />
    </div>
    <NumberField :model-value="material.a ?? 1" label="Opacity" :min="0" :max="1" :step="0.01" @update:model-value="(a) => set({ a })" />
  </div>
</template>

<script setup>
// A node's material as a phone wants it: the system's colour picker, a few ready colours and the opacity
import { computed } from "vue"
import NumberField from "./NumberField.vue"

const props = defineProps({ material: { type: Object, required: true } })
const PRESETS = ["#ffffff", "#9e9e9e", "#212121", "#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#f48fb1"]

const byte = (c) => Math.round(Math.min(1, Math.max(0, c ?? 0)) * 255).toString(16).padStart(2, "0")
const hex = computed(() => `#${byte(props.material.r)}${byte(props.material.g)}${byte(props.material.b)}`)
const rgb = (code) => ({ r: parseInt(code.slice(1, 3), 16) / 255, g: parseInt(code.slice(3, 5), 16) / 255, b: parseInt(code.slice(5, 7), 16) / 255 })
const set = (part) => Object.assign(props.material, part)
</script>

<style scoped lang="scss">
.material {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.colour {
  display: flex;
  align-items: center;
  gap: 16px;
}
.pick {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 8px;
  border: 1px solid #ffffff44;
  overflow: hidden;
  input {
    position: absolute;
    inset: 0;
    opacity: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;
  }
}
.code {
  color: #aaa;
  font-family: monospace;
}
.presets {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
  align-content: start;
  gap: 6px;
  button {
    height: 36px;
    border-radius: 6px;
    border: 1px solid #ffffff33;
    cursor: pointer;
    &.on {
      outline: 2px solid #ffaa40;
      outline-offset: 1px;
    }
  }
}
</style>
