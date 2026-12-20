<template>
  <div class="settings-pane">
    <div v-if="title" class="pane-title">{{ title }}</div>
    <q-scroll-area class="pane-body" dark>
      <Panel v-if="shows('device')" title="Device">
        <div><Segmented v-model="global_settings.device" :options="deviceOptions" label="Device" /><q-tooltip v-bind="TIP">WebGPU is fastest and meshes on the GPU. WebGL works in more browsers. CPU draws only the mesh, made on the CPU</q-tooltip></div>
        <div class="stacked">
          <span>Mode<q-tooltip v-bind="TIP">What the viewport draws: the polygon mesh, the raymarched surface, or both</q-tooltip></span>
          <Segmented v-model="global_settings.display.mode" :options="modeOptions" label="Mode" />
        </div>
        <q-toggle v-model="global_settings.display.stats" dense dark label="Stats"><q-tooltip v-bind="TIP">Show the GPU, engine, frame rate and the time each enabled step takes</q-tooltip></q-toggle>
      </Panel>

      <WorldPanel v-if="shows('world')" />

      <Panel v-if="shows('viewport')" title="Viewport"><ViewportSettings /></Panel>

      <Panel v-if="shows('quality')" title="Quality">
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

      <Panel v-if="shows('performance')" title="Performance" closed>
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

      <Panel v-if="shows('interface')" title="Interface" closed>
        <q-toggle v-model="global_settings.display.low_latency" dense dark label="Low latency (may tear)"><q-tooltip v-bind="TIP">Show each frame without the browser compositing it first: input shows sooner, but a frame can tear. WebGL only</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.render_only_on_change" dense dark label="Render only on change"><q-tooltip v-bind="TIP">Draw only after an edit or a camera move, saving power while nothing changes</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.disable_animations" dense dark label="No animations"><q-tooltip v-bind="TIP">Turn off the interface's transitions</q-tooltip></q-toggle>
        <div class="q-mt-sm"><Segmented :model-value="droppedModel" :options="droppedOptions" label="Dropped model" @update:model-value="setDropped" /><q-tooltip v-bind="TIP">Where a .glb or .gltf dropped on the editor goes: asked each time, added to this scene, or opened as a new scene</q-tooltip></div>
      </Panel>
      <Panel v-if="sections?.includes('layout') && layoutSaving" title="Layout">
        <q-toggle v-model="layoutSaving.on" dense dark label="Save with the scene"><q-tooltip v-bind="TIP">Keep the areas, their editors and each viewport's settings in the scene's file, and open the scene with them</q-tooltip></q-toggle>
        <q-toggle v-model="layoutSaving.cameras" :disable="!layoutSaving.on" dense dark label="With camera views"><q-tooltip v-bind="TIP">Keep where each viewport looks from too; without it, each opens at the scene's default view</q-tooltip></q-toggle>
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
import ViewportSettings from "./ViewportSettings.vue"
import { storage } from "src/stores/scenes"
export default {
  name: "GlobalSettingsPane",
  components: { WorldPanel, NumberField, Segmented, Panel, ViewportSettings },
  inject: { global_settings: "global_settings", layoutSaving: { default: null } },
  // title: the pane's heading; sections: the panels shown, all by default
  props: { title: { type: String, default: "Settings" }, sections: { type: Array, default: null } },
  // each setting's explanation opens beside it after a short hover
  data: () => ({ droppedModel: storage.prefs.get("droppedModel", "ask") }),
  created() {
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
    tileOptions: () => [0, 32, 64, 128].map((cells) => ({ label: cells ? String(cells) : "Whole", value: cells })),
    placementOptions: () => ["mass", "projected", "regularised", "qef", "surface"].map((value) => ({ label: value === "qef" ? "QEF" : value[0].toUpperCase() + value.slice(1), value })),
    gradientOptions: () => [{ label: "Analytic", value: "analytic" }, { label: "Differences", value: "differences" }],
    fpsOptions: () => [30, 60, 90, 120].map((fps) => ({ label: String(fps), value: fps })).concat({ label: "Display", value: "display" }),
    droppedOptions: () => [
      { label: "Ask", value: "ask" },
      { label: "Add", value: "add" },
      { label: "New scene", value: "new" },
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
    shows(section) {
      return !this.sections || this.sections.includes(section)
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
</style>
