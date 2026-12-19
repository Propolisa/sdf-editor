<template>
  <div class="settings-pane">
    <div class="pane-title">Settings</div>
    <q-scroll-area class="pane-body" dark>
      <Panel title="Device">
        <div><Segmented v-model="global_settings.device" :options="deviceOptions" label="Device" /><q-tooltip v-bind="TIP">WebGPU is fastest and meshes on the GPU. WebGL works in more browsers. CPU draws only the mesh, made on the CPU</q-tooltip></div>
        <q-toggle v-model="global_settings.display.stats" dense dark label="Stats"><q-tooltip v-bind="TIP">Show the GPU, engine, frame rate and the time each enabled step takes</q-tooltip></q-toggle>
      </Panel>

      <WorldPanel />

      <Panel title="Viewport">
        <div class="stacked">
          <span>Mode<q-tooltip v-bind="TIP">What the viewport draws: the polygon mesh, the raymarched surface, or both</q-tooltip></span>
          <Segmented v-model="global_settings.display.mode" :options="modeOptions" label="Mode" />
        </div>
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
      </Panel>

      <Panel title="Quality">
        <div><NumberField :model-value="Math.round(HW_SCALING * 100)" label="Resolution" unit="%" :min="10" :max="100" :step="1" @update:model-value="(v) => (HW_SCALING = v / 100)" /><q-tooltip v-bind="TIP">The least share of the screen's pixels the raymarch draws while the view moves. It draws more as the frame rate allows, and every pixel once the view is still</q-tooltip></div>
        <div class="stacked">
          <span>Target frame rate<q-tooltip v-bind="TIP">The frame rate the raymarch's resolution adapts to hold while the view moves</q-tooltip></span>
          <Segmented v-model="global_settings.display.target_fps" :options="fpsOptions" label="Target frame rate" />
        </div>
        <div><NumberField v-model="global_settings.extract.points" label="Mesh grid" unit="³" :min="32" :max="512" :step="16" /><q-tooltip v-bind="TIP">Cells a side of the grid the mesh is extracted on. Finer catches more detail but takes longer</q-tooltip></div>
        <Panel title="Mesh" sub closed>
          <q-toggle v-model="global_settings.extract.fitPoints" dense dark label="Grid from features"><q-tooltip v-bind="TIP">Size the grid so the smallest part gets 8 cells across, up to the most below, in place of Mesh grid</q-tooltip></q-toggle>
          <div v-if="global_settings.extract.fitPoints"><NumberField v-model="global_settings.extract.most" label="Most" unit="³" :min="64" :max="4096" :step="64" /><q-tooltip v-bind="TIP">The finest grid a fitted one may reach. Past 512 it is meshed in tiles</q-tooltip></div>
          <div class="stacked">
            <span>Tiles<q-tooltip v-bind="TIP">Mesh in tiles of this many cells a side, only where the scene's parts are, those in view first. Tiles join without seams</q-tooltip></span>
            <Segmented v-model="global_settings.extract.tileCells" :options="tileOptions" label="Tiles" />
          </div>
          <q-toggle v-model="global_settings.extract.radial" dense dark label="From the view's centre"><q-tooltip v-bind="TIP">Tiles in view first, from the centre of the view outward, so the mesh fills in where you look</q-tooltip></q-toggle>
          <div class="stacked">
            <span>Vertices<q-tooltip v-bind="TIP">Mass: the cell's crossings' mean, smooth and fastest, rounds sharp edges. Projected: that moved onto the surface. Regularised: tangent planes drawn toward the mean, keeps edges, fast. QEF: the planes' corner within the cell. Surface: that, smooth parts moved onto the surface; most exact</q-tooltip></span>
            <Segmented v-model="global_settings.extract.placement" :options="placementOptions" label="Vertices" />
          </div>
          <div class="stacked">
            <span>Normals<q-tooltip v-bind="TIP">Analytic: each part's exact gradient, in one evaluation. Differences: four nearby samples</q-tooltip></span>
            <Segmented v-model="global_settings.extract.gradient" :options="gradientOptions" label="Normals" />
          </div>
          <div><NumberField v-model="global_settings.extract.simplify.iterations" label="Simplify" unit="rounds" :min="0" :max="32" :step="1" /><q-tooltip v-bind="TIP">Rounds of edge collapses on the GPU, each merging about a fifth of what may merge. 0 keeps every triangle</q-tooltip></div>
          <div v-if="global_settings.extract.simplify.iterations"><NumberField v-model="global_settings.extract.simplify.tolerance" label="Tolerance" unit="cells" :min="0.01" :max="4" :step="0.05" /><q-tooltip v-bind="TIP">How far, in cells, merged vertices may stray from the surface's planes</q-tooltip></div>
        </Panel>
        <Panel title="Raymarch" sub closed>
        <div><NumberField v-model="global_settings.display.raymarch.epsilon" label="Epsilon" :min="0" :max="0.1" :step="0.0001" /><q-tooltip v-bind="TIP">How close a ray must get to the surface to count as a hit. Smaller is sharper and slower</q-tooltip></div>
        <q-toggle v-model="global_settings.display.raymarch.adaptive_epsilon" dense dark label="Adaptive epsilon"><q-tooltip v-bind="TIP">Grow the hit distance with distance from the camera, so each pixel stops at its own size. Faster, and looks the same</q-tooltip></q-toggle>
        <div><NumberField v-model="global_settings.display.raymarch.max_steps" label="Max steps" :min="1" :max="500" :step="1" /><q-tooltip v-bind="TIP">Most steps a ray takes before giving up. Too few leaves holes near edges</q-tooltip></div>
        <div><NumberField v-model="global_settings.display.raymarch.max_dist" label="Max distance" :min="10" :max="1000" :step="10" /><q-tooltip v-bind="TIP">Farthest a ray travels before it counts as a miss</q-tooltip></div>
        <div><NumberField v-model="global_settings.display.raymarch.relax" label="Over-relaxation" :min="1" :max="2" :step="0.05" /><q-tooltip v-bind="TIP">Lengthens each march step by this factor, backing off when it overshoots. Above 1 takes fewer steps on smooth shapes</q-tooltip></div>
        <div><NumberField v-model="global_settings.display.raymarch.ao_samples" label="Occlusion" :min="0" :max="32" :step="1" /><q-tooltip v-bind="TIP">Samples used to shade creases darker (ambient occlusion). 0 turns it off</q-tooltip></div>
        </Panel>
      </Panel>

      <Panel title="Performance" closed>
        <p class="hint">Each speed-up on its own, to see what it does. Stats shows the frame and GPU times.</p>
        <q-toggle v-model="global_settings.display.optimise.prune" dense dark label="Prune shapes"><q-tooltip v-bind="TIP">Divide space into cells, each holding only the shapes near it, so a step evaluates a few shapes rather than all</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.own" dense dark label="Scene shader"><q-tooltip v-bind="TIP">Compile a shader for this scene's structure, rather than interpreting the scene's program each step</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.dynamic" dense dark label="Dynamic resolution"><q-tooltip v-bind="TIP">March fewer pixels while the view moves, as many as the target frame rate allows, and every pixel once it is still</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.temporal" dense dark label="Temporal upscaling" :disable="!global_settings.display.optimise.dynamic"><q-tooltip v-bind="TIP">While the view moves, shift each frame's smaller march within its pixels and keep what earlier frames saw, moved to where it is now, so detail builds up over frames</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.edges" dense dark label="Sharp edges while moving" :disable="!global_settings.display.optimise.dynamic"><q-tooltip v-bind="TIP">March the pixels along edges again at full resolution while the view moves, when the frame has room for it</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.warm" dense dark label="Warm-start edges"><q-tooltip v-bind="TIP">Start each edge ray just short of the nearest depth its neighbours found, not at the camera</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.ao" dense dark label="Light occlusion while moving" :disable="!global_settings.display.optimise.dynamic"><q-tooltip v-bind="TIP">While the view moves, take a quarter of the occlusion's samples, each standing for the four around it, and all of them once it is still</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.volume" dense dark label="Volume cache"><q-tooltip v-bind="TIP">Once an edit settles, bake the scene's distance into a grid and march the grid, keeping the scene's own normals and colours: a big scene costs nearly as a small one</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.optimise.refine" dense dark label="Refine when still"><q-tooltip v-bind="TIP">Once the view is still, sample the edges again over a few frames, so they are smooth</q-tooltip></q-toggle>
      </Panel>

      <Panel title="Interface" closed>
        <q-toggle v-model="global_settings.display.low_latency" dense dark label="Low latency (may tear)"><q-tooltip v-bind="TIP">Show each frame without the browser compositing it first: input shows sooner, but a frame can tear. WebGL only</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.render_only_on_change" dense dark label="Render only on change"><q-tooltip v-bind="TIP">Draw only after an edit or a camera move, saving power while nothing changes</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.disable_animations" dense dark label="No animations"><q-tooltip v-bind="TIP">Turn off the interface's transitions</q-tooltip></q-toggle>
        <div class="q-mt-sm"><Segmented :model-value="droppedModel" :options="droppedOptions" label="Dropped model" @update:model-value="setDropped" /><q-tooltip v-bind="TIP">Where a .glb or .gltf dropped on the editor goes: asked each time, added to this scene, or opened as a new scene</q-tooltip></div>
      </Panel>
    </q-scroll-area>
  </div>
</template>

<script>
import { DISPLAY_MODES } from "../lib/enums.js"
import WorldPanel from "./WorldPanel.vue"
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
import { storage } from "src/stores/scenes"
export default {
  name: "GlobalSettingsPane",
  components: { WorldPanel, NumberField, Segmented, Panel },
  inject: ["global_settings", "sdf_scene", "state"],
  // each setting's explanation opens beside it after a short hover
  data: () => ({ droppedModel: storage.prefs.get("droppedModel", "ask") }),
  created() {
    this.PALETTES = PALETTES
    this.TIP = { delay: 400, anchor: "center right", self: "center left", offset: [8, 0], maxWidth: "240px", class: "text-body2" }
  },
  computed: {
    HW_SCALING: {
      get() {
        return 1 / this.global_settings.display.resolution_multiplier
      },
      set(v) {
        this.global_settings.display.resolution_multiplier = 1 / v
      }
    },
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
    tileOptions: () => [0, 32, 64, 128].map((cells) => ({ label: cells ? String(cells) : "Whole", value: cells })),
    placementOptions: () => ["mass", "projected", "regularised", "qef", "surface"].map((value) => ({ label: value === "qef" ? "QEF" : value[0].toUpperCase() + value.slice(1), value })),
    gradientOptions: () => [{ label: "Analytic", value: "analytic" }, { label: "Differences", value: "differences" }],
    fpsOptions: () => [30, 60, 90, 120].map((fps) => ({ label: String(fps), value: fps })).concat({ label: "Display", value: "display" }),
    droppedOptions: () => [
      { label: "Ask", value: "ask" },
      { label: "Add", value: "add" },
      { label: "New scene", value: "new" },
    ],
    debugOptions: () => [
      { label: "Off", value: "none" },
      { label: "Steps", value: "steps" },
      { label: "Nodes", value: "nodes" },
    ],
    deviceOptions() {
      return [
        { label: "WebGPU", value: "webgpu", disable: !navigator.gpu },
        { label: "WebGL", value: "webgl" },
        { label: "CPU", value: "cpu" },
      ]
    },
    modeOptions() {
      const labels = { poly: "Mesh", combined: "Both", raymarched: "Raymarch" }
      return Object.entries(DISPLAY_MODES).map(([mode, value]) => ({ label: labels[mode], value }))
    }
  },
  methods: {
    css,
    short: (v) => Number(v.toPrecision(2)).toString(),
    setRange({ min, max }) {
      // the gap's ends stay outside its white band
      const band = this.gap ? this.overlay.band : -Infinity
      Object.assign(this.overlay, { lo: Math.min(min, -band), hi: Math.max(max, band), auto: false })
    },
    setDropped(how) {
      this.droppedModel = how
      storage.prefs.set("droppedModel", how)
    },
    /**
     * Enable or disable CSS transitions site-wide by toggling
     * the `.notransition` class on <body>.
     *
     * @param {boolean} enabled – if true, transitions are enabled; if false, they're disabled.
     */
    setTransitionsEnabled(enabled) {
      const method = enabled ? "remove" : "add"
      document.body.classList[method]("notransition")
    }
  },
  watch: {
    "global_settings.display.disable_animations": {
      handler(n, o) {
        this.setTransitionsEnabled(!n)
      },
      immediate: true
    }
  }
}
</script>

<style scoped>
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
.hint {
  margin: 0 0 6px;
  font-size: 12px;
  color: #99a;
}
.settings-pane {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--ui-panel);
  color: #ddd;
  font-size: 12px;
}
.pane-title {
  padding: 10px 12px 6px;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
}
.pane-body {
  flex: 1;
}
.row-field {
  display: grid;
  grid-template-columns: minmax(80px, 38%) 1fr;
  align-items: center;
  gap: 8px;
}
.row-field > span {
  color: #aab;
  cursor: help;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.full {
  width: 100%;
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
