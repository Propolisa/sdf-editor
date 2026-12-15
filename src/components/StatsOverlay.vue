<template>
  <div class="stats">
    <template v-for="(rows, section) in shown" :key="section">
      <div class="section">{{ section }}</div>
      <template v-for="(rows2, step) in nested(section, rows)" :key="step">
        <div v-if="step" class="step">{{ step }}</div>
        <div v-for="(value, name) in rows2" :key="name" class="row">
          <span class="name">{{ name }}</span><span class="value">{{ format(value) }}</span>
        </div>
      </template>
    </template>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps({ stats: { type: Object, required: true } })
const shown = ref(props.stats.sections())
const timer = setInterval(() => (shown.value = props.stats.sections()), 250)
onBeforeUnmount(() => clearInterval(timer))

// steps hold one table each; the other sections are one table
const nested = (section, rows) => (section === 'steps' ? rows : { '': rows })
const format = (value) =>
  value === undefined || value === null ? 'n/a' : typeof value === 'number' ? (Number.isInteger(value) ? value.toLocaleString() : value.toFixed(2)) : value
</script>

<style scoped>
.stats {
  position: absolute;
  right: 12px;
  top: 12px;
  width: 300px;
  max-height: calc(100% - 24px);
  overflow-y: auto;
  padding: 8px 10px;
  background: rgba(20, 22, 28, 0.85);
  color: #ddd;
  font: 11px/1.45 ui-monospace, Consolas, monospace;
  border-radius: 6px;
  pointer-events: auto;
}
.section {
  margin-top: 6px;
  color: #8ab4ff;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.section:first-child {
  margin-top: 0;
}
.step {
  margin-top: 4px;
  color: #c8d2e0;
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.name {
  color: #9aa3ad;
}
.value {
  text-align: right;
  overflow-wrap: anywhere;
}
</style>
