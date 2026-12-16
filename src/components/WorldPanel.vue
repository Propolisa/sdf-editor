<template>
  <section v-if="world" class="world" data-world>
    <h6>World</h6>
    <div v-if="!rendered" class="note">
      The World shows in Rendered.
      <button class="link" data-show-rendered @click="showRendered">Show in Rendered</button>
    </div>
    <div class="presets">
      <button v-for="(p, key) in WORLD_PRESETS" :key="key" class="preset" :class="{ on: same(p.world) }" :title="p.title" :data-preset="key" @click="set(p.world)">
        <span class="swatch" :style="swatch(p.world)" />
        <span class="name">{{ p.title }}</span>
      </button>
    </div>

    <div class="kinds" role="radiogroup" aria-label="Sky">
      <button v-for="k in kinds" :key="k.value" :class="{ on: world.sky.kind === k.value }" role="radio" :aria-checked="world.sky.kind === k.value" @click="edit('sky', { kind: k.value })">{{ k.label }}</button>
    </div>
    <div class="row-field">
      <span>{{ world.sky.kind === "solid" ? "Colour" : "Sky colours" }}</span>
      <div class="swatches">
        <input v-if="world.sky.kind !== 'solid'" type="color" :value="hex(world.sky.zenith)" title="Zenith" @input="(e) => edit('sky', { zenith: colour(e) })" />
        <input type="color" :value="hex(world.sky.horizon)" title="Horizon" @input="(e) => edit('sky', { horizon: colour(e) })" />
        <input v-if="world.sky.kind !== 'solid'" type="color" :value="hex(world.sky.ground)" title="Ground" @input="(e) => edit('sky', { ground: colour(e) })" />
      </div>
    </div>

    <div class="row-field">
      <span>Sun colour</span>
      <div class="swatches">
        <input type="color" :value="hex(world.sun.colour)" title="Sun colour" @input="(e) => edit('sun', { colour: colour(e) })" />
        <q-toggle :model-value="world.sun.visible" dense dark size="sm" label="Disc in the sky" @update:model-value="(visible) => edit('sun', { visible })" />
      </div>
    </div>
    <NumberField v-for="f in SUN" :key="f.key" :model-value="world.sun[f.key]" v-bind="f" @update:model-value="(v) => edit('sun', { [f.key]: v })" />
    <NumberField :model-value="world.ambient" label="Ambient" :min="0" :max="2" :step="0.01" @update:model-value="(ambient) => set({ ...world, ambient })" />

    <div class="row-field">
      <span>Fog colour</span>
      <div class="swatches">
        <input type="color" :value="hex(world.fog.colour)" title="Fog colour" @input="(e) => edit('fog', { colour: colour(e) })" />
      </div>
    </div>
    <NumberField :model-value="world.fog.density" label="Fog density" unit=" /m" :min="0" :max="1" :step="0.001" @update:model-value="(density) => edit('fog', { density })" />
  </section>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, shallowRef, watch } from "vue"
import NumberField from "./NumberField.vue"
import { WORLD_PRESETS, SKY_KINDS, worldUniforms, skyColour } from "src/sdf/world.js"

const sdfScene = inject("sdf_scene")
const provided = inject("global_settings")

// the scene's world, followed as the scene replaces it (edits, undo, another scene)
const world = shallowRef(null)
let observer = null
watch(
  sdfScene,
  (scene, old) => {
    old?.onWorldChangedObservable?.remove(observer)
    world.value = scene?.world ?? null
    observer = scene?.onWorldChangedObservable?.add((w) => (world.value = w))
  },
  { immediate: true }
)
onBeforeUnmount(() => sdfScene.value?.onWorldChangedObservable?.remove(observer))

const kinds = SKY_KINDS.map((k) => ({ label: k[0].toUpperCase() + k.slice(1), value: k }))
const SUN = [
  { key: "elevation", label: "Sun elevation", unit: "°", min: -10, max: 90, step: 1 },
  { key: "azimuth", label: "Sun azimuth", unit: "°", min: 0, max: 360, step: 1 },
  { key: "strength", label: "Sun strength", min: 0, max: 20, step: 0.01 },
  { key: "size", label: "Sun size", unit: "°", min: 0, max: 30, step: 0.1 },
]

// a plain copy: the scene is reactive, and its world a proxy
const set = (w) => sdfScene.value?.setWorld(JSON.parse(JSON.stringify(w)))
const edit = (part, patch) => set({ ...world.value, [part]: { ...world.value[part], ...patch } })
const same = (w) => JSON.stringify(w) === JSON.stringify(world.value)

// shading: the preview agent's setting; Rendered is the mode that draws the World
const rendered = computed(() => provided.value.display.shading === "rendered")
const showRendered = () => (provided.value.display.shading = "rendered")

const byte = (v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")
const hex = ({ r, g, b }) => `#${byte(r)}${byte(g)}${byte(b)}`
function colour(e) {
  const n = parseInt(e.target.value.slice(1), 16)
  return { r: (n >> 16) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }
}

// a preset's tile: its sky from zenith to ground as the reference draws it, with the sun's disc
function swatch(w) {
  const u = worldUniforms(w)
  const css = (c) => `rgb(${c.map((v) => Math.round(Math.min(1, v) * 255)).join(",")})`
  const stops = [1, 0.5, 0.15, 0, -0.3].map((y, i) => `${css(skyColour({ ...u, sunDisc: 1 }, [0, y, Math.sqrt(1 - y * y)]))} ${i * 25}%`)
  const sun = w.sun.visible ? `radial-gradient(circle at 70% ${Math.round(60 - w.sun.elevation * 0.55)}%, ${css(u.sunColour)} 0 3px, transparent 4px), ` : ""
  return { background: `${sun}linear-gradient(${stops.join(", ")})` }
}
</script>

<style scoped>
.world {
  margin: 0 8px 8px;
  padding: 8px;
  background: #303030;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
h6 {
  margin: 0 0 2px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #8ab4ff;
}
.note {
  color: #aab;
  line-height: 1.6;
}
.link {
  padding: 0;
  border: none;
  background: none;
  color: var(--q-primary);
  font: inherit;
  cursor: pointer;
}
.presets {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(38px, 1fr));
  gap: 6px;
}
.preset {
  display: grid;
  gap: 3px;
  padding: 0;
  border: none;
  background: none;
  color: #aab;
  font: inherit;
  font-size: 10px;
  line-height: 1.2;
  cursor: pointer;
}
.swatch {
  aspect-ratio: 1;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}
.preset.on .swatch {
  box-shadow: 0 0 0 2px var(--q-primary);
}
.preset.on {
  color: #fff;
}
.name {
  overflow-wrap: anywhere;
  text-align: center;
}
.kinds {
  display: flex;
  border-radius: 4px;
  overflow: hidden;
}
.kinds button {
  flex: 1;
  min-width: 0;
  height: 24px;
  padding: 0 4px;
  border: none;
  background: #545454;
  color: #e6e6e6;
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.kinds button.on {
  background: #4772b3;
}
.swatches {
  display: flex;
  align-items: center;
  gap: 6px;
}
@media (pointer: coarse) {
  .kinds button {
    height: 36px;
  }
}
.row-field {
  display: grid;
  grid-template-columns: minmax(80px, 38%) 1fr;
  align-items: center;
  gap: 8px;
}
.row-field > span {
  color: #aab;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
input[type="color"] {
  width: 28px;
  height: 22px;
  padding: 0;
  border: 1px solid #555;
  border-radius: 4px;
  background: none;
  cursor: pointer;
}
</style>
