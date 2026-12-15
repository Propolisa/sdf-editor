<template>
  <div class="settings-pane">
    <div class="pane-title">Settings</div>
    <q-scroll-area class="pane-body" dark>
      <section>
        <h6>Device</h6>
        <q-btn-toggle v-model="global_settings.device" :options="deviceOptions" spread dense dark no-caps toggle-color="primary" class="full" />
        <q-toggle v-model="global_settings.display.stats" dense dark label="Stats" />
      </section>

      <section>
        <h6>Display</h6>
        <div class="row-field">
          <span>Mode</span>
          <q-select v-model="global_settings.display.mode" :options="modeOptions" emit-value map-options dense outlined dark options-dense />
        </div>
        <div class="row-field">
          <span>Mesh grid</span>
          <q-slider v-model="global_settings.extract.points" :min="32" :max="512" :step="16" dense dark label :label-value="`${global_settings.extract.points}³`" />
        </div>
        <div class="row-field">
          <span>Resolution</span>
          <q-slider v-model="HW_SCALING" :min="0.1" :max="1" :step="0.01" dense dark label :label-value="`${Math.round(HW_SCALING * 100)}%`" />
        </div>
        <div class="row-field">
          <span>Outline</span>
          <q-slider v-model="global_settings.display.outline" :min="1" :max="8" :step="0.5" dense dark label />
        </div>
        <div class="row-field">
          <span>Debug view</span>
          <q-btn-toggle v-model="global_settings.display.debug" :options="debugOptions" spread dense dark no-caps toggle-color="primary" />
        </div>
        <q-toggle v-model="global_settings.display.show_world_grid" dense dark label="World grid" />
      </section>

      <section>
        <h6>Raymarch</h6>
        <div class="row-field">
          <span>Epsilon</span>
          <q-input v-model.number="global_settings.display.raymarch.epsilon" type="number" :step="0.001" :min="0" dense outlined dark />
        </div>
        <q-toggle v-model="global_settings.display.raymarch.adaptive_epsilon" dense dark label="Adaptive epsilon" />
        <div class="row-field">
          <span>Max steps</span>
          <q-slider v-model="global_settings.display.raymarch.max_steps" :min="1" :max="500" :step="1" dense dark label />
        </div>
        <div class="row-field">
          <span>Max distance</span>
          <q-slider v-model="global_settings.display.raymarch.max_dist" :min="10" :max="1000" :step="10" dense dark label />
        </div>
        <div class="row-field">
          <span>Over-relaxation</span>
          <q-slider v-model="global_settings.display.raymarch.relax" :min="1" :max="2" :step="0.05" dense dark label />
        </div>
        <div class="row-field">
          <span>Occlusion</span>
          <q-slider v-model="global_settings.display.raymarch.ao_samples" :min="0" :max="32" :step="1" dense dark label />
        </div>
      </section>

      <section>
        <h6>Interface</h6>
        <q-toggle v-model="global_settings.display.render_only_on_change" dense dark label="Render only on change" />
        <q-toggle v-model="global_settings.display.disable_animations" dense dark label="No animations" />
      </section>
    </q-scroll-area>
  </div>
</template>

<script>
import { DISPLAY_MODES } from "../lib/enums.js"
export default {
  name: "GlobalSettingsPane",
  inject: ["global_settings"],
  computed: {
    HW_SCALING: {
      get() {
        return 1 / this.global_settings.display.resolution_multiplier
      },
      set(v) {
        this.global_settings.display.resolution_multiplier = 1 / v
      }
    },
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.full {
  width: 100%;
}
</style>
