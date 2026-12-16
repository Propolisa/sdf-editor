<template>
  <div class="settings-pane">
    <div class="pane-title">Settings</div>
    <q-scroll-area class="pane-body" dark>
      <section>
        <h6>Device</h6>
        <q-btn-toggle v-model="global_settings.device" :options="deviceOptions" spread dense dark no-caps toggle-color="primary" class="full"><q-tooltip v-bind="TIP">WebGPU is fastest and meshes on the GPU. WebGL works in more browsers. CPU draws only the mesh, made on the CPU</q-tooltip></q-btn-toggle>
        <q-toggle v-model="global_settings.display.stats" dense dark label="Stats"><q-tooltip v-bind="TIP">Show the GPU, engine, frame rate and the time each enabled step takes</q-tooltip></q-toggle>
      </section>

      <WorldPanel />

      <section>
        <h6>Display</h6>
        <div class="row-field">
          <span>Mode<q-tooltip v-bind="TIP">What the viewport draws: the polygon mesh, the raymarched surface, or both</q-tooltip></span>
          <q-select v-model="global_settings.display.mode" :options="modeOptions" emit-value map-options dense outlined dark options-dense />
        </div>
        <div class="row-field">
          <span>Mesh grid<q-tooltip v-bind="TIP">Cells a side of the grid the mesh is extracted on. Finer catches more detail but takes longer</q-tooltip></span>
          <q-slider v-model="global_settings.extract.points" :min="32" :max="512" :step="16" dense dark label :label-value="`${global_settings.extract.points}³`" />
        </div>
        <div class="row-field">
          <span>Resolution<q-tooltip v-bind="TIP">The least share of the screen's pixels the raymarch draws while the view moves. It draws more as the frame rate allows, and every pixel once the view is still</q-tooltip></span>
          <q-slider v-model="HW_SCALING" :min="0.1" :max="1" :step="0.01" dense dark label :label-value="`${Math.round(HW_SCALING * 100)}%`" />
        </div>
        <div class="row-field">
          <span>Target frame rate<q-tooltip v-bind="TIP">The frame rate the raymarch's resolution adapts to hold while the view moves</q-tooltip></span>
          <q-select v-model="global_settings.display.target_fps" :options="fpsOptions" emit-value map-options dense outlined dark options-dense />
        </div>
        <div class="row-field">
          <span>Outline<q-tooltip v-bind="TIP">Width of the selection outline in screen pixels</q-tooltip></span>
          <q-slider v-model="global_settings.display.outline" :min="1" :max="8" :step="0.5" dense dark label />
        </div>
        <div class="row-field">
          <span>Debug view<q-tooltip v-bind="TIP">Colour each pixel by how many march steps, or how many shapes and operations, it took to draw</q-tooltip></span>
          <q-btn-toggle v-model="global_settings.display.debug" :options="debugOptions" spread dense dark no-caps toggle-color="primary" />
        </div>
        <q-toggle v-model="global_settings.display.show_world_grid" dense dark label="World grid" />
        <q-toggle v-model="global_settings.display.rendered_grid" dense dark label="Grid in Rendered"><q-tooltip v-bind="TIP">Draw the grid over Rendered too, which otherwise shows the World alone</q-tooltip></q-toggle>
      </section>

      <section>
        <h6>Wireframe</h6>
        <div class="row-field">
          <span>Contours<q-tooltip v-bind="TIP">Spacing of the lines traced across the surface, in scene units</q-tooltip></span>
          <q-slider v-model="global_settings.display.wireframe.contour" :min="0.05" :max="2" :step="0.05" dense dark label />
        </div>
        <div class="row-field">
          <span>Crease angle<q-tooltip v-bind="TIP">How sharply the surface must turn to draw a crease</q-tooltip></span>
          <q-slider v-model="global_settings.display.wireframe.crease" :min="5" :max="90" :step="1" dense dark label :label-value="`${global_settings.display.wireframe.crease}°`" />
        </div>
        <q-toggle v-model="global_settings.display.wireframe.outlines" dense dark label="Shape outlines"><q-tooltip v-bind="TIP">Draw where one shape meets another on the surface</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.wireframe.xray" dense dark label="X-ray"><q-tooltip v-bind="TIP">See the grid through the surfaces</q-tooltip></q-toggle>
      </section>

      <section>
        <h6>Raymarch</h6>
        <div class="row-field">
          <span>Epsilon<q-tooltip v-bind="TIP">How close a ray must get to the surface to count as a hit. Smaller is sharper and slower</q-tooltip></span>
          <q-input v-model.number="global_settings.display.raymarch.epsilon" type="number" :step="0.001" :min="0" dense outlined dark />
        </div>
        <q-toggle v-model="global_settings.display.raymarch.adaptive_epsilon" dense dark label="Adaptive epsilon"><q-tooltip v-bind="TIP">Grow the hit distance with distance from the camera, so each pixel stops at its own size. Faster, and looks the same</q-tooltip></q-toggle>
        <div class="row-field">
          <span>Max steps<q-tooltip v-bind="TIP">Most steps a ray takes before giving up. Too few leaves holes near edges</q-tooltip></span>
          <q-slider v-model="global_settings.display.raymarch.max_steps" :min="1" :max="500" :step="1" dense dark label />
        </div>
        <div class="row-field">
          <span>Max distance<q-tooltip v-bind="TIP">Farthest a ray travels before it counts as a miss</q-tooltip></span>
          <q-slider v-model="global_settings.display.raymarch.max_dist" :min="10" :max="1000" :step="10" dense dark label />
        </div>
        <div class="row-field">
          <span>Over-relaxation<q-tooltip v-bind="TIP">Lengthens each march step by this factor, backing off when it overshoots. Above 1 takes fewer steps on smooth shapes</q-tooltip></span>
          <q-slider v-model="global_settings.display.raymarch.relax" :min="1" :max="2" :step="0.05" dense dark label />
        </div>
        <div class="row-field">
          <span>Occlusion<q-tooltip v-bind="TIP">Samples used to shade creases darker (ambient occlusion). 0 turns it off</q-tooltip></span>
          <q-slider v-model="global_settings.display.raymarch.ao_samples" :min="0" :max="32" :step="1" dense dark label />
        </div>
      </section>

      <section>
        <h6>Interface</h6>
        <q-toggle v-model="global_settings.display.low_latency" dense dark label="Low latency (may tear)"><q-tooltip v-bind="TIP">Show each frame without the browser compositing it first: input shows sooner, but a frame can tear. WebGL only</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.render_only_on_change" dense dark label="Render only on change"><q-tooltip v-bind="TIP">Draw only after an edit or a camera move, saving power while nothing changes</q-tooltip></q-toggle>
        <q-toggle v-model="global_settings.display.disable_animations" dense dark label="No animations"><q-tooltip v-bind="TIP">Turn off the interface's transitions</q-tooltip></q-toggle>
      </section>
    </q-scroll-area>
  </div>
</template>

<script>
import { DISPLAY_MODES } from "../lib/enums.js"
import WorldPanel from "./WorldPanel.vue"
export default {
  name: "GlobalSettingsPane",
  components: { WorldPanel },
  inject: ["global_settings"],
  // each setting's explanation opens beside it after a short hover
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
    fpsOptions: () => [30, 60, 90, 120].map((fps) => ({ label: `${fps} fps`, value: fps })).concat({ label: "Display's rate", value: "display" }),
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
      const labels = { poly: "Mesh", combined: "Mesh and raymarch", raymarched: "Raymarch" }
      return Object.entries(DISPLAY_MODES).map(([mode, value]) => ({ label: labels[mode], value }))
    }
  },
  methods: {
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
.settings-pane {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #262626;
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
section {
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
</style>
