<template>
  <div class="viewport-settings">
    <div><NumberField v-model="global_settings.display.outline" label="Outline" :min="1" :max="8" :step="0.5" /><q-tooltip v-bind="TIP">Width of the selection outline in screen pixels</q-tooltip></div>
    <q-toggle v-model="global_settings.display.show_world_grid" dense dark label="World grid" />
    <q-toggle v-model="global_settings.display.rendered_grid" dense dark label="Grid in Rendered"><q-tooltip v-bind="TIP">Draw the grid over Rendered too, which otherwise shows the World alone</q-tooltip></q-toggle>
    <q-toggle v-model="global_settings.display.rendered_selection" dense dark label="Selection in Rendered"><q-tooltip v-bind="TIP">Outline the selected shapes in Rendered too</q-tooltip></q-toggle>
    <Panel title="Wireframe" sub>
    <div class="wires-row"><span>Wires</span>
      <q-btn v-for="k in ['sdf', 'meshes']" :key="k" dense flat no-caps size="sm" :label="k === 'sdf' ? 'SDF' : 'Meshes'" :class="{ on: global_settings.display.wireframe[k] !== false }" @click="global_settings.display.wireframe[k] = global_settings.display.wireframe[k] === false" />
      <q-tooltip v-bind="TIP">Which draw as wires in Wireframe; the others stay solid. Also in the shading pie (Z)</q-tooltip>
    </div>
    <div><NumberField v-model="global_settings.display.wireframe.contour" label="Contours" :min="0.05" :max="2" :step="0.05" /><q-tooltip v-bind="TIP">Spacing of the lines traced across the surface, in scene units</q-tooltip></div>
    <div><NumberField v-model="global_settings.display.wireframe.crease" label="Crease angle" unit="°" :min="5" :max="90" :step="1" /><q-tooltip v-bind="TIP">How sharply the surface must turn to draw a crease</q-tooltip></div>
    <q-toggle v-model="global_settings.display.wireframe.outlines" dense dark label="Shape outlines"><q-tooltip v-bind="TIP">Draw where one shape meets another on the surface</q-tooltip></q-toggle>
    <q-toggle v-model="global_settings.display.wireframe.xray" dense dark label="X-ray"><q-tooltip v-bind="TIP">See the grid through the surfaces</q-tooltip></q-toggle>
    </Panel>
    <Panel title="Overlay" sub closed>
    <div class="stacked">
      <span>Metric<q-tooltip v-bind="TIP">Colour the view by a measure. Gap: how far the SDF lies behind the mesh at each pixel, grey within the band and more coloured the further either way. SDF Z and Mesh Z: how far the SDF or the meshes lie from the eye, near hot</q-tooltip></span>
      <Segmented :model-value="overlay.metric" :options="metricOptions" label="Metric" @update:model-value="(metric) => Object.assign(overlay, { metric, auto: true })" />
    </div>
    <template v-if="overlay.metric !== 'none'">
    <div class="stacked">
      <span>Target<q-tooltip v-bind="TIP">The node measured: an SDF node narrows the SDF to its shapes, a Babylon node narrows the meshes to its own. The root measures everything</q-tooltip></span>
      <div class="row no-wrap items-center">
        <q-select v-model="overlay.target" :options="targetOptions" emit-value map-options options-dense dense dark outlined class="col">
          <template #option="{ itemProps, opt }"><q-item v-bind="itemProps" dense><q-item-section :style="{ paddingLeft: opt.depth * 12 + 'px' }"><span><q-icon :name="opt.icon" size="xs" class="q-mr-xs" />{{ opt.label }}</span></q-item-section></q-item></template>
        </q-select>
        <q-btn flat dense round size="sm" icon="mdi-target" :disable="!state.selected_shape_id" @click="overlay.target = state.selected_shape_id"><q-tooltip v-bind="TIP">Target the active node</q-tooltip></q-btn>
      </div>
    </div>
    <div class="stacked"><span>Opacity</span><q-slider v-model="overlay.opacity" :min="0" :max="1" :step="0.05" dense dark label /></div>
    <div class="overlay-scale" :style="{ background: overlayGradient }">
      <q-range :model-value="{ min: overlay.lo, max: overlay.hi }" :min="overlay.scale[0]" :max="overlay.scale[1]" :step="0" dense dark track-color="transparent" inner-track-color="transparent" selection-color="transparent" thumb-color="white" @update:model-value="setRange" />
      <q-tooltip v-bind="TIP">The colour scale. Drag its ends to set where the colour is full. Past them the gap stays full and a depth is not coloured</q-tooltip>
    </div>
    <div class="overlay-labels"><span>{{ short(overlay.lo) }}</span><span v-if="gap">0</span><span>{{ short(overlay.hi) }}</span></div>
    <div v-if="gap" class="palettes">
      <button v-for="(p, i) in PALETTES" :key="i" type="button" :class="{ on: overlay.below.join() === p[0].join() && overlay.above.join() === p[1].join() }" :style="{ background: `linear-gradient(90deg, ${css(p[0])}, #808080 50%, ${css(p[1])})` }" @click="Object.assign(overlay, { below: p[0], above: p[1] })" />
      <q-tooltip v-bind="TIP">The gap's colours: left where the mesh lies in front of the SDF, right where the SDF lies in front of the mesh</q-tooltip>
    </div>
    <div v-if="gap" class="stacked"><span>Grey within ±{{ short(overlay.band) }}</span><q-slider :model-value="overlay.band" :min="0" :max="Math.min(-overlay.lo, overlay.hi)" :step="0" dense dark @update:model-value="(band) => Object.assign(overlay, { band, auto: false })" /></div>
    <q-toggle v-model="overlay.auto" dense dark label="Auto fit"><q-tooltip v-bind="TIP">Fit the scale to the scene's size and the view</q-tooltip></q-toggle>
    </template>
    </Panel>
    <Panel title="Debug" sub closed>
    <div class="stacked">
      <span>Debug view<q-tooltip v-bind="TIP">Colour each pixel by how many march steps, or how many shapes and operations, it took to draw</q-tooltip></span>
      <Segmented v-model="global_settings.display.debug" :options="debugOptions" label="Debug view" />
    </div>
    </Panel>
  </div>
</template>

<script>
// A 3D Viewport's own settings: what it outlines, its grid, its wires, overlay and debug view. Reads the settings it is
// given: a viewport's own in its sidebar, the editor's on a phone.
import NumberField from "./NumberField.vue"
import Segmented from "./Segmented.vue"
import Panel from "./Panel.vue"
import { B_OPS } from "../lib/b-lib.js"
const css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(",")})`
// the gap's colour pairs, in front and behind
const PALETTES = [
  [[1, 0.55, 0], [0, 0.8, 0.75]],
  [[0.95, 0.2, 0.6], [0.3, 0.85, 0.2]],
  [[1, 0.85, 0], [0.55, 0.3, 1]],
  [[0.9, 0.15, 0.15], [0.15, 0.45, 1]],
]
export default {
  name: "ViewportSettings",
  components: { NumberField, Segmented, Panel },
  inject: ["global_settings", "sdf_scene", "state"],
  created() {
    this.PALETTES = PALETTES
    this.TIP = { delay: 400, anchor: "center right", self: "center left", offset: [8, 0], maxWidth: "240px", class: "text-body2" }
  },
  computed: {
    overlay() {
      return this.global_settings.display.overlay
    },
    gap() {
      return this.overlay.metric === "gap"
    },
    // the scene's nodes, indented as in the outliner: SDF nodes and Babylon nodes told apart by their icon
    targetOptions() {
      const out = []
      const walk = (node, depth) => {
        const babylon = !!B_OPS[node.op]
        out.push({ value: depth ? node.id : null, label: depth ? node.name || node.op : "Root (everything)", icon: babylon ? "mdi-cube-outline" : "mdi-shape-outline", depth })
        for (const child of node.children ?? []) walk(child, depth + 1)
      }
      if (this.sdf_scene?.root) walk(this.sdf_scene.root, 0)
      return out
    },
    metricOptions: () => [
      { label: "Off", value: "none" },
      { label: "Gap", value: "gap" },
      { label: "SDF Z", value: "sdf" },
      { label: "Mesh Z", value: "mesh" },
    ],
    // the overlay's colour scale under the range slider, dark past its ends
    overlayGradient() {
      const { lo, hi, band, scale: [min, max] } = this.overlay
      const at = (v) => `${((v - min) / (max - min)) * 100}%`
      const { below, above } = this.overlay
      const stops = this.gap ? [`${css(below)} ${at(lo)}`, `#808080 ${at(-band)}`, `#808080 ${at(band)}`, `${css(above)} ${at(hi)}`] : ["#f00", "#ff0", "#0f0", "#00f", "#000"].map((c, i) => `${c} ${at(lo + ((hi - lo) * i) / 4)}`)
      return `linear-gradient(90deg, #333 ${at(lo)}, ${stops.join(", ")}, #333 ${at(hi)})`
    },
    debugOptions: () => [
      { label: "Off", value: "none" },
      { label: "Steps", value: "steps" },
      { label: "Nodes", value: "nodes" },
    ],
  },
  methods: {
    css,
    short: (v) => Number(v.toPrecision(2)).toString(),
    setRange({ min, max }) {
      // the gap's ends stay outside its white band
      const band = this.gap ? this.overlay.band : -Infinity
      Object.assign(this.overlay, { lo: Math.min(min, -band), hi: Math.max(max, band), auto: false })
    },
  },
}
</script>

<style scoped>
.viewport-settings {
  display: grid;
  gap: 6px;
}
.overlay-scale {
  border-radius: 3px;
  padding: 6px 4px;
}
.palettes {
  display: flex;
  gap: 6px;
}
.palettes button {
  flex: 1;
  height: 14px;
  border: 0;
  border-radius: 3px;
  cursor: pointer;
  opacity: 0.6;
}
.palettes button.on {
  opacity: 1;
  box-shadow: 0 0 0 2px var(--q-primary);
}
.overlay-labels {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  opacity: 0.7;
}
.stacked {
  display: grid;
  gap: 4px;
}
.stacked > span {
  color: #aab;
}
.wires-row {
  display: flex;
  align-items: center;
  gap: 4px;
}
.wires-row > span {
  flex: 1;
}
.wires-row .q-btn {
  color: #999;
  background: #2b2b2b;
}
.wires-row .q-btn.on {
  color: #fff;
  background: #4772b3;
}
</style>
