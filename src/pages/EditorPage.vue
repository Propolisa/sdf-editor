<template>
  <q-page class="relative">
    <q-layout class="fill">
      <EditorOverlay ref="vue_overlay" id="vue_overlay">
        <canvas id="canvas" ref="canvas" :key="canvasKey" class="fit" style="border-radius:16px;"></canvas>
        <StatsOverlay v-if="stats" :stats="stats" />
        <DiagnosticsOverlay v-if="diagnosing && engine" :diagnose="report" @close="diagnosing = false" />
        <DebugLegend v-if="legend" v-bind="legend" />
        <q-resize-observer :debounce="0" @resize="onResize" />
      </EditorOverlay>
    </q-layout>
  </q-page>
</template>

<script setup>
import {
  ref,
  reactive,
  watch,
  computed,
  markRaw,
  nextTick,
  onMounted,
  onBeforeUnmount,
  provide,
  toRef,
  shallowReactive, shallowRef, effectScope } from "vue"
import { loaded, startStorage, storage, attachEditor, saveProject, ui } from "src/stores/scenes"
import EditorOverlay from "src/components/EditorOverlay.vue"
import {
  WebGPUEngine,
  Engine,
  Scene,
  Vector3,
  MeshBuilder,
  Color3,
  HemisphericLight,
  ArcRotateCamera,
  Tools
} from "@babylonjs/core"
import { generateSceneAndBabylonAdapter } from "src/lib/sdf-object-mesh-adapter"
import { setupEditorView } from "src/lib/editor-controls"
import { setupRaymarchingPp } from "src/lib/postprocess"
import { setupSceneGrid } from "src/lib/setup-scene-grid"
import { SDFScene } from "src/lib/classes"
import { ReactiveSDFScene } from "src/lib/reactive-classes"
import { createHistory } from "src/lib/history.js"
import {DISPLAY_MODES} from "src/lib/enums.js"
import { createSurfaceMesh } from "src/sdf/babylon/surface-mesh.js"
import { createStats } from "src/lib/stats.js"
import StatsOverlay from "src/components/StatsOverlay.vue"
import DiagnosticsOverlay from "src/components/DiagnosticsOverlay.vue"
import { diagnose } from "src/lib/diagnostics.js"
import { PATHS, nativeRatio } from "src/lib/postprocess.js"
import DebugLegend from "src/components/DebugLegend.vue"

// 1) ALL REFS & STORE
const canvas = ref(null)
const vue_overlay = ref(null)

const engine = shallowRef(null)
const scene = shallowRef(null)
const sdf_scene = ref(null)
const adapter = ref(null)

// reactive app-level settings & state
// webgpu, webgl or cpu (the surface meshed on the CPU and drawn with WebGL); ?engine= picks the first
const DEVICES = ["webgpu", "webgl", "cpu"]
const asked = new URLSearchParams(location.search).get("engine")
const global_settings = reactive({
  device: DEVICES.includes(asked) ? asked : navigator.gpu ? "webgpu" : "webgl",
  display: {
    mode: DISPLAY_MODES.raymarched,
    raymarch: { epsilon: 0.005, adaptive_epsilon: true, max_steps: 70, max_dist: 300, relax: 1, ao_samples: 16 },
    resolution_multiplier: 3,
    // the frame rate the march's resolution adapts to hold: a number, or "display" for the display's refresh
    target_fps: storage.prefs.get("target-fps") ?? 60,
    outline: 4,
    show_world_grid: true,
    disable_animations: false,
    render_only_on_change: false,
    stats: false,
    // none, steps or nodes: a heat ramp of the march's steps or nodes evaluated a pixel
    debug: "none"
  },
  extract: { enabled: false, points: 128 }
})
const stats = shallowRef(null)
watch(() => global_settings.display.target_fps, (fps) => storage.prefs.set("target-fps", fps))
// ?diag in the address shows what the GPU offers and which paths the editor takes on it
const diagnosing = ref(new URLSearchParams(location.search).has("diag"))
const report = () => diagnose({ engine: engine.value, raymarcher: window.__editor?.raymarcher, paths: PATHS })
const legend = shallowRef(null)
const canvasKey = ref(0)

const state = reactive({
  selected_shape_id: 0,
  selected_shape_id_buffer: 0,
  trigger_redraw: 1
})

// keep focus on canvas when shape changes, unless the Outliner picked it and keeps its keys
watch(toRef(state, "selected_shape_id"), () => {
  if (!document.activeElement?.closest("[data-outliner]")) canvas.value?.focus()
})

// 2) HELPERS
function onResize() {
  engine.value?.resize()
}

async function resetBabylon() {
  if (scene.value) await scene.value.dispose()
  if (engine.value) engine.value?.dispose()
  // a canvas keeps the first kind of context it gave, so each engine takes a new one
  canvasKey.value++
  await nextTick()
  const webgl = global_settings.device !== "webgpu" || !navigator.gpu
  // an opaque canvas, and on WebGL a desynchronized one, lets the browser show frames without compositing them
  if (webgl) engine.value = new Engine(canvas.value, true, { alpha: false, premultipliedAlpha: false, desynchronized: true })
  else {
    engine.value = new WebGPUEngine(canvas.value, { antialias: true, setMaximumLimits: true, enableAllFeatures: true, premultipliedAlpha: false })
    await engine.value.initAsync()
  }

  scene.value = new Scene(engine.value)
  // scene.value.useRightHandedSystem = true
}

function setupCamera(scene, canvas) {
  const camera = new ArcRotateCamera(
    "camera1",
    Math.PI / 2 + Math.PI / 7,
    Math.PI / 2,
    2,
    new Vector3(0, 20, 0),
    scene
  )
  camera.setTarget(Vector3.Zero())
  camera.attachControl(canvas, true)
  // a pinch keeps the scene under the fingers, never zooming through the target
  camera.useNaturalPinchZoom = true
  camera.lowerRadiusLimit = 0.1
  // camera.wheelPrecision = 50;

  camera.onViewMatrixChangedObservable.add(() => {
    state.trigger_redraw = 3
  })

  camera.onProjectionMatrixChangedObservable.add(() => {
    state.trigger_redraw = 3
  })

  return camera
}

// starts run one after another: two at once would build on an engine the other disposed
let starting = Promise.resolve()
function restartScene() {
  starting = starting.then(initializeScene, initializeScene)
}

async function initializeScene() {
  // the open project's scene, a copy so the editor never changes what the store holds
  const sceneData = loaded.value && structuredClone(loaded.value.doc)
  if (!sceneData) return

  // tear down & rebuild; the watchers a scene's setup makes stop with it, so a later scene's don't run them too
  await resetBabylon()
  const watchers = effectScope()
  scene.value.onDisposeObservable.add(() => watchers.stop())
  watchers.run(() => setupScene(sceneData))
}

function setupScene(sceneData) {
  const thisScene = scene.value

  // apply resolution immediately
  // the view draws at the device's pixels; the march picks its own share of them
  engine.value.setHardwareScalingLevel(1 / nativeRatio())

  scene.value.clearColor = new Color3(0.9, 1, 1.0)

  let camera = setupCamera(scene.value, canvas.value)

  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene.value)
  light.intensity = 0.7

  // // sample geometry
  // const sphere = MeshBuilder.CreateSphere(
  //   "sphere",
  //   { diameter: 2, segments: 32 },
  //   scene.value
  // )
  // sphere.position.set(2, 0, 2)
  // sphere.scaling.setAll(0.3)
  // const s2 = sphere.clone("test")
  // s2.position.set(2, 0, 1.4)
  // s2.scaling.set(0.2, 0.3, 0.23)

  setupSceneGrid(scene.value, { global_settings })

  // your dynamic SDFScene Reactive
  const sdfObj = new ReactiveSDFScene(sceneData)

 
  // recursively replace every node.children with a reactive array:
  function makeTreeReactive(node) {
    node.children = shallowReactive(node.children)
    for (const c of node.children) {
      makeTreeReactive(c)
    }
  }

  makeTreeReactive(sdfObj.root)
  const reactiveScene = reactive(sdfObj)
  sdf_scene.value = reactiveScene

  const history = createHistory(reactiveScene)
  // an edit reaches the project store once it settles; notifications that leave the tree as it was are none
  const snapshot = () => reactiveScene.root.snapshot()
  let kept = JSON.stringify(snapshot())
  let settling = null
  const flushEdit = () => {
    clearTimeout(settling)
    settling = null
    const now = snapshot(), json = JSON.stringify(now)
    if (json === kept) return
    kept = json
    storage.change(now)
  }
  sdfObj.onNeedsRedrawObservable.add(() => {
    clearTimeout(settling)
    settling = setTimeout(flushEdit, 300)
  })
  const detach = attachEditor({ snapshot, flush: flushEdit })
  thisScene.onDisposeObservable.add(() => {
    clearTimeout(settling)
    detach()
  })
  const onKey = (event) => {
    if (!(event.ctrlKey || event.metaKey)) return
    const key = event.key.toLowerCase()
    if (key === "s") {
      event.preventDefault()
      if (event.shiftKey) ui.saveAs = true
      else saveProject().catch(() => {})
      return
    }
    if (event.target.closest?.("input, textarea, [contenteditable]")) return
    const redo = key === "y" || (key === "z" && event.shiftKey)
    if (key !== "z" && !redo) return
    event.preventDefault()
    if (redo) history.redo()
    else history.undo()
  }
  window.addEventListener("keydown", onKey)
  thisScene.onDisposeObservable.add(() => {
    window.removeEventListener("keydown", onKey)
    history.dispose()
  })

  const { adapter: bazAdapter, sdf } = generateSceneAndBabylonAdapter(sdfObj, scene.value)
  adapter.value = markRaw(bazAdapter)
  sdf.registerAdapter(bazAdapter)

  const raymarcher = setupRaymarchingPp(scene.value, camera, light.direction, sdf, global_settings, state)
  setupEditorView(scene.value, camera, global_settings, state, sdf)
  let surface = null
  const meshSurface = () => surface?.setTree(sdf.root)
  watch(toRef(global_settings.extract, "enabled"), (enabled) => {
    if (enabled && !surface) {
      surface = createSurfaceMesh({ scene: thisScene, points: () => global_settings.extract.points, timed: () => global_settings.display.stats })
    }
    if (surface) surface.mesh.setEnabled(enabled)
    if (enabled) meshSurface()
  }, { immediate: true })
  thisScene.onDisposeObservable.add(() => surface?.dispose())
  sdfObj.onNeedsRedrawObservable.add(() => {
    state.trigger_redraw = 1
    if (global_settings.extract.enabled) meshSurface()
  })

  camera.beta = 1.3
  camera.alpha = Tools.ToRadians(135)
  camera.radius = 11

  // for tests and benchmarks
  watch(() => global_settings.extract.points, () => global_settings.extract.enabled && meshSurface())
  // on the CPU device only the mesh is drawn
  if (global_settings.device === "cpu") global_settings.display.mode = DISPLAY_MODES.poly
  // the legend follows the debug view the raymarcher draws, once that view's shaders are ready
  thisScene.onAfterRenderObservable.add(() => {
    const shown = global_settings.display.debug === "none" ? null : raymarcher.debugView()
    const next = shown?.view === "none" ? null : shown
    if (next?.view !== legend.value?.view || next?.scale !== legend.value?.scale) legend.value = next
  })
  thisScene.onDisposeObservable.add(() => (legend.value = null))
  watch(() => global_settings.display.stats, (on) => {
    stats.value?.dispose()
    stats.value = on ? markRaw(createStats({
      scene: thisScene,
      raymarcher,
      surface: () => surface,
      settings: () => ({ marching: global_settings.display.mode !== DISPLAY_MODES.poly, meshing: global_settings.extract.enabled }),
    })) : null
  }, { immediate: true })
  thisScene.onDisposeObservable.add(() => {
    stats.value?.dispose()
    stats.value = null
  })

  window.__editor = { scene: scene.value, camera, global_settings, raymarcher, surface: () => surface, sdf: () => sdf_scene.value }

  engine.value.runRenderLoop(() => {
    camera.update()
    if (!global_settings.display.render_only_on_change || state.trigger_redraw >= 0)
      scene.value.render(false, true)
    state.trigger_redraw--
  })
}

// 3) LIFECYCLE
onMounted(() => {
  window.addEventListener("resize", onResize)

  // the open project, once the page has painted so it shows styled while Babylon starts
  requestAnimationFrame(() => requestAnimationFrame(() => startStorage().catch((e) => console.error("Storage did not start:", e))))

  // re-run whenever a project loads
  watch(loaded, restartScene)
  watch(() => global_settings.device, restartScene)
})

onBeforeUnmount(() => {
  window.removeEventListener("resize", onResize)
  engine.value?.stopRenderLoop()
  scene.value?.dispose()
  engine.value?.dispose()
  scene.value = null
  engine.value = null
})

// 4) PROVIDE
provide(
  "global_settings",
  computed(() => global_settings)
)
provide(
  "sdf_scene",
  computed(() => sdf_scene.value)
)
provide(
  "engine",
  computed(() => engine.value)
)
provide(
  "adapter",
  computed(() => adapter.value)
)
provide(
  "state",
  computed(() => state)
)
</script>

<style scoped>
#vue_overlay {
  font-family: "Atkinson Hyperlegible Next";
  font-weight: 300;
}

.fill {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

.relative {
  position: relative;
}

#canvas {
  outline: none;
}
</style>
