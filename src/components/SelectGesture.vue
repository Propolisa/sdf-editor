<template>
  <svg v-if="gesture" class="select-gesture" :class="{ subtract: gesture.subtract }" :style="{ clipPath: `inset(${gesture.area.map((v) => `${v}px`).join(' ')})` }">
    <rect v-if="gesture.kind === 'box'" :x="gesture.x0 + 0.5" :y="gesture.y0 + 0.5" :width="gesture.x1 - gesture.x0" :height="gesture.y1 - gesture.y0" />
    <circle v-else-if="gesture.kind === 'circle'" :cx="gesture.x" :cy="gesture.y" :r="gesture.radius" />
    <polygon v-else-if="gesture.kind === 'lasso'" :points="gesture.points.map((p) => p.join(',')).join(' ')" />
    <g v-else-if="gesture.kind === 'cross'" fill="none">
      <line x1="0" :y1="gesture.y + 0.5" x2="100%" :y2="gesture.y + 0.5" />
      <line :x1="gesture.x + 0.5" y1="0" :x2="gesture.x + 0.5" y2="100%" />
    </g>
  </svg>
</template>

<script setup>
// The box, circle or lasso being drawn to select (src/lib/select-gestures.js)
import { gesture } from "src/lib/select-gestures.js"
</script>

<style scoped>
.select-gesture {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 3000;
  pointer-events: none;
  color: #fff;
  fill: currentColor;
  fill-opacity: 0.08;
  stroke: currentColor;
  stroke-width: 1;
  stroke-dasharray: 4 3;
}
.select-gesture.subtract {
  color: #ff8080;
}
</style>
