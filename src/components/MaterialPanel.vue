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
    <NumberField :model-value="full.metallic" label="Metallic" :min="0" :max="1" :step="0.01" @update:model-value="(metallic) => set({ metallic })" />
    <NumberField :model-value="full.roughness" label="Roughness" :min="0" :max="1" :step="0.01" @update:model-value="(roughness) => set({ roughness })" />
    <section v-for="(fields, layer) in LAYERS" :key="layer" class="layer">
      <q-toggle :model-value="full[layer][fields.on]" dense dark :label="title(layer)" @update:model-value="(v) => setIn(layer, fields.on, v)" />
      <template v-if="full[layer][fields.on]">
        <template v-for="key in fields.rest" :key="key">
          <q-toggle v-if="typeof full[layer][key] === 'boolean'" :model-value="full[layer][key]" dense dark :label="title(key)" @update:model-value="(v) => setIn(layer, key, v)" />
          <label v-else-if="'r' in Object(full[layer][key])" class="swatch">
            <input type="color" :value="hexOf(full[layer][key])" @input="(e) => setIn(layer, key, rgb(e.target.value))" />
            {{ title(key) }}
          </label>
          <template v-else-if="'x' in Object(full[layer][key])">
            <NumberField v-for="axis in ['x', 'y']" :key="axis" :model-value="full[layer][key][axis]" :label="`${title(key)} ${axis}`" :min="-1" :max="1" :step="0.01" @update:model-value="(v) => setIn(layer, key, { ...full[layer][key], [axis]: v })" />
          </template>
          <NumberField v-else :model-value="full[layer][key]" :label="title(key)" :min="MATERIAL_SCHEMA[layer][key].min" :max="MATERIAL_SCHEMA[layer][key].max" :step="0.01" @update:model-value="(v) => setIn(layer, key, v)" />
        </template>
      </template>
    </section>
  </div>
</template>

<script setup>
// A node's material: its colour as a phone wants it (the system's picker and a few ready colours), opacity, metallic and
// roughness, then each of Babylon's PBR layers (clear coat, sheen, ...) behind its switch, its fields from the schema
import { computed } from "vue"
import NumberField from "./NumberField.vue"
import { MATERIAL_SCHEMA, materialOf } from "src/sdf/material.js"

const props = defineProps({ material: { type: Object, required: true } })
const PRESETS = ["#ffffff", "#9e9e9e", "#212121", "#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#f48fb1"]

const byte = (c) => Math.round(Math.min(1, Math.max(0, c ?? 0)) * 255).toString(16).padStart(2, "0")
const hex = computed(() => hexOf({ r: props.material.r ?? 1, g: props.material.g ?? 1, b: props.material.b ?? 1 }))
const rgb = (code) => ({ r: parseInt(code.slice(1, 3), 16) / 255, g: parseInt(code.slice(3, 5), 16) / 255, b: parseInt(code.slice(5, 7), 16) / 255 })
const set = (part) => Object.assign(props.material, part)

// the material with every field, for showing; edits write only what changes into the node's own sparse material
const full = computed(() => materialOf({ ...props.material }))
const LAYERS = Object.fromEntries(
  Object.entries(MATERIAL_SCHEMA)
    .filter(([, s]) => !("default" in s))
    .map(([layer, s]) => {
      const on = Object.keys(s).find((k) => k.startsWith("is"))
      return [layer, { on, rest: Object.keys(s).filter((k) => k !== on) }]
    }),
)
const setIn = (layer, key, value) => set({ [layer]: { ...(props.material[layer] ?? {}), [key]: value } })
const title = (name) => name.replace(/^is|Enabled$/g, "").replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim()
const hexOf = (c) => `#${byte(c.r)}${byte(c.g)}${byte(c.b)}`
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
.layer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #ffffff1a;
}
.swatch {
  display: flex;
  align-items: center;
  gap: 8px;
  input {
    width: 28px;
    height: 20px;
    border: none;
    padding: 0;
    background: none;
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
