<template>
  <div class="node-preview">
    <div class="preview-header row items-center no-wrap" @click="open = !open">
      <q-icon :name="open ? 'mdi-chevron-down' : 'mdi-chevron-right'" size="xs" />
      <span class="text-caption q-ml-xs">Preview</span>
      <q-space />
      <q-btn-toggle v-show="open" v-model="mode" dense flat no-caps size="sm" toggle-color="amber" :options="MODES" @click.stop />
    </div>
    <div v-show="open" ref="stage" class="preview-stage" :style="{ height: `${height}px` }">
      <canvas ref="canvas" title="Drag to orbit, wheel to zoom, double-click to frame" @pointerdown="startOrbit" @wheel.prevent="onWheel" @dblclick="preview?.frame()" />
      <div class="preview-resize" @pointerdown="startResize" />
    </div>
    <div v-if="open && mode === 'distance'" class="slice-bar row items-center no-wrap q-gutter-x-sm">
      <q-btn-toggle v-model="axis" dense flat size="xs" toggle-color="amber" :options="AXES" />
      <q-slider v-model="offset" dark dense class="col" :min="-reach" :max="reach" :step="reach / 200" />
    </div>
  </div>
</template>

<script setup>
import { inject, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { createNodePreview } from 'src/lib/node-preview.js'

const MODES = [{ label: 'Shaded', value: 'shaded' }, { label: 'Distance', value: 'distance' }]
const AXES = ['x', 'y', 'z'].map((a) => ({ label: a.toUpperCase(), value: a }))

const engine = inject('engine')
const sdf_scene = inject('sdf_scene')
const state = inject('state')
const global_settings = inject('global_settings')

const remembered = (key, fallback) => {
  const value = ref(JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback)))
  watch(value, (v) => localStorage.setItem(key, JSON.stringify(v)))
  return value
}
// folded at first on a phone, where the sheet has little room
const open = remembered('preview-open', !matchMedia('(max-width: 900px)').matches)
const height = remembered('preview-height', 160)
const mode = remembered('preview-mode', 'shaded')
const axis = ref('z')
const offset = ref(0)
const reach = ref(1)

const stage = ref(null)
const canvas = ref(null)
const preview = shallowRef(null)

const selectedNode = () => sdf_scene.value?.findNodeById(state.value.selected_shape_id) ?? sdf_scene.value?.root

function show({ reframe }) {
  preview.value?.setNode(selectedNode(), { reframe })
  reach.value = preview.value?.reach() ?? 1
}

function build(e) {
  preview.value?.dispose()
  preview.value = null
  if (!e || e.isDisposed || !canvas.value) return
  preview.value = createNodePreview({
    engine: e,
    canvas: canvas.value,
    march: () => ({ ...global_settings.value.display.raymarch, resolution_multiplier: 1, debug: 'none' }),
  })
  Object.assign(preview.value.view, { mode: mode.value, axis: axis.value, offset: offset.value })
  preview.value.setVisible(open.value)
  show({ reframe: true })
}

watch(() => state.value.selected_shape_id, () => {
  offset.value = 0
  show({ reframe: true })
})
// an edit shows once it has stood SETTLE ms, as the volume cache bakes: a drag never rebuilds the preview each move
const SETTLE = 300
let settling = null
const settled = () => {
  clearTimeout(settling)
  settling = setTimeout(() => show({ reframe: false }), SETTLE)
}
// a new scene comes on a new engine, ready once the scene is set
let observer = null
watch(sdf_scene, (scene, old) => {
  old?.onNeedsRedrawObservable.remove(observer)
  observer = scene?.onNeedsRedrawObservable.add(settled)
  if (scene) build(engine.value)
}, { immediate: true, flush: 'sync' })
watch(mode, (m) => {
  preview.value.view.mode = m
  preview.value.frame()
})
watch(axis, (a) => {
  preview.value.view.axis = a
  offset.value = 0
  preview.value.frame()
  reach.value = preview.value.reach()
})
watch(offset, (o) => (preview.value.view.offset = o))
watch(open, (on) => preview.value?.setVisible(on))

// the canvas draws at its displayed size, up to 1.5 device pixels per CSS pixel
const sizes = new ResizeObserver(([entry]) => {
  const scale = Math.min(1.5, devicePixelRatio)
  canvas.value.width = Math.max(1, Math.round(entry.contentRect.width * scale))
  canvas.value.height = Math.max(1, Math.round(entry.contentRect.height * scale))
})

function drag(down, onMove) {
  down.target.setPointerCapture(down.pointerId)
  let last = down
  const move = (e) => {
    onMove(e.clientX - last.clientX, e.clientY - last.clientY)
    last = e
  }
  down.target.addEventListener('pointermove', move)
  down.target.addEventListener('pointerup', () => down.target.removeEventListener('pointermove', move), { once: true })
}
const startOrbit = (down) => drag(down, (dx, dy) => preview.value?.orbit(dx * 0.01, dy * 0.01))
const startResize = (down) => drag(down, (_, dy) => (height.value = Math.min(600, Math.max(80, height.value + dy))))
const onWheel = (e) => preview.value?.zoom(Math.pow(1.1, Math.sign(e.deltaY)))

onMounted(() => {
  sizes.observe(canvas.value)
  if (sdf_scene.value) build(engine.value)
})
onBeforeUnmount(() => {
  sizes.disconnect()
  clearTimeout(settling)
  sdf_scene.value?.onNeedsRedrawObservable.remove(observer)
  preview.value?.dispose()
})
</script>

<style scoped>
.node-preview {
  flex: none;
  padding: 4px 8px 8px;
  color: white;
}
.preview-header {
  cursor: pointer;
  user-select: none;
  min-height: 28px;
}
.preview-stage {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  background: #202024;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: grab;
  touch-action: none;
}
.slice-bar {
  padding-right: 8px;
}
.preview-resize {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 6px;
  cursor: row-resize;
}
.preview-resize:hover {
  background: rgba(138, 180, 255, 0.4);
}
</style>
