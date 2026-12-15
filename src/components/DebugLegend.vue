<template>
  <div class="legend">
    <div class="title">{{ titles[view] }} a pixel</div>
    <div class="bar" :style="{ background: gradient }" />
    <div class="ticks">
      <span v-for="t in TICKS" :key="t">{{ format(countAt(t, scale)) }}</span>
    </div>
    <div class="note">log scale</div>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { heat, countAt } from "src/lib/heat.js"

const props = defineProps({ view: { type: String, required: true }, scale: { type: Number, required: true } })
const TICKS = [0, 0.25, 0.5, 0.75, 1]
const titles = { steps: "March steps", nodes: "Nodes evaluated" }

const gradient = computed(() => {
  const stops = Array.from({ length: 17 }, (_, i) => i / 16)
  const colour = (t) => `rgb(${heat(t).map((c) => Math.round(255 * c)).join(",")}) ${100 * t}%`
  return `linear-gradient(to right, ${stops.map(colour).join(", ")})`
})
const format = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : Math.round(n))
</script>

<style scoped>
.legend {
  position: absolute;
  left: 12px;
  bottom: 12px;
  width: 260px;
  padding: 8px 10px;
  background: rgba(20, 22, 28, 0.85);
  color: #ddd;
  font: 11px/1.4 ui-monospace, Consolas, monospace;
  border-radius: 6px;
  pointer-events: none;
}
.title {
  margin-bottom: 4px;
  color: #fff;
}
.bar {
  height: 10px;
  border-radius: 2px;
}
.ticks {
  display: flex;
  justify-content: space-between;
  margin-top: 2px;
}
.note {
  margin-top: 2px;
  color: #889;
}
</style>
