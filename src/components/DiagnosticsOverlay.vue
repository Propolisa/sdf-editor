<template>
  <div class="diagnostics">
    <div class="row items-center no-wrap q-mb-xs">
      <span class="title">Diagnostics</span>
      <q-space />
      <q-btn v-if="testVariants" dense flat no-caps size="sm" label="Test shader variants" :loading="testing" @click="test" />
      <q-btn dense flat no-caps size="sm" label="Copy" @click="copy" />
      <q-btn dense flat round size="sm" icon="mdi-close" @click="emit('close')" />
    </div>
    <div v-for="(value, name) in report" :key="name" class="entry">
      <span class="name">{{ name }}</span><span class="value">{{ value }}</span>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { copyToClipboard } from 'quasar'

const props = defineProps({ diagnose: { type: Function, required: true }, testVariants: { type: Function, default: null } })
const emit = defineEmits(['close'])
// what the last test of the shader variants found, shown with the report
const variants = ref({})
const testing = ref(false)
const report = ref(props.diagnose())
const timer = setInterval(() => (report.value = { ...props.diagnose(), ...variants.value }), 1000)
async function test() {
  testing.value = true
  try {
    variants.value = Object.fromEntries((await props.testVariants()).map(([name, result]) => [`variant ${name}`, result]))
    report.value = { ...props.diagnose(), ...variants.value }
  } finally {
    testing.value = false
  }
}
onBeforeUnmount(() => clearInterval(timer))
const copy = () => copyToClipboard(Object.entries(report.value).map(([k, v]) => `${k}: ${v}`).join('\n'))
</script>

<style scoped>
.diagnostics {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 8px;
  max-width: 560px;
  max-height: calc(100% - 16px);
  overflow-y: auto;
  padding: 8px 10px;
  background: rgba(20, 22, 28, 0.92);
  color: #ddd;
  font: 11px/1.45 ui-monospace, Consolas, monospace;
  border-radius: 6px;
  z-index: 10;
  user-select: text;
}
.title {
  font-weight: 600;
  color: #fff;
}
.entry {
  display: flex;
  gap: 8px;
}
.name {
  flex: none;
  width: 40%;
  color: #9ab;
}
.value {
  word-break: break-all;
}
</style>
