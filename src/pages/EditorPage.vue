<template>
  <q-page class="relative">
    <q-layout class="fill">
      <EditorOverlay ref="vue_overlay" id="vue_overlay">
        <template #canvas><canvas id="canvas" ref="canvas" :key="canvasKey" class="fit viewport-canvas"></canvas></template>
        <!-- what lies over the view: over the viewport the pointer is in, or the canvas on a phone -->
        <Teleport :to="overlayHost" :disabled="!overlayHost" defer>
          <StatsOverlay v-if="stats" :stats="stats" />
          <DebugLegend v-if="legend" v-bind="legend" />
          <div v-if="notice" class="view-notice">{{ notice }}</div>
          <div v-if="state.transform_header" class="transform-header" data-transform-header>{{ state.transform_header }}</div>
        </Teleport>
        <DiagnosticsOverlay v-if="diagnosing && engine" :diagnose="report" :test-variants="testVariants" @close="diagnosing = false" />
        <ViewSettings :own="activeOwn"><ShadingPie :request="state.pie ?? 0" /></ViewSettings>
        <AddMenu :request="state.add ?? 0" :grouping="state.group ?? 0" :modifying="state.modify ?? 0" />
        <SelectGesture />
        <SelectGroupedMenu :request="state.selectGrouped ?? 0" />
        <ScriptConsent />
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
import { loaded, startStorage, storage, attachEditor, saveProject, status, ui } from "src/stores/scenes"
import { report as reportError } from "src/lib/errors.js"
import EditorOverlay from "src/components/EditorOverlay.vue"
import {
  WebGPUEngine,
  Engine,
  Scene,
  Vector3,
  LinesMesh,
  MeshBuilder,
  Color3,
  Color4,
  Camera,
} from "@babylonjs/core"
import { generateSceneAndBabylonAdapter } from "src/lib/sdf-object-mesh-adapter"
import { setupEditorView } from "src/lib/editor-controls"
import { setupRaymarchingPp, setupSceneShading } from "src/lib/postprocess"
import { createViewports } from "src/lib/viewports.js"
import { cameraOf, goTo } from "src/lib/view-camera.js"
import { defaultCamera } from "src/lib/view-settings.js"
import { ViewSettings, view3d } from "src/ui/editors.js"
import * as blenderUi from "@propolisa/blender-ui"
import { configure, exportLayout, importLayout } from "@propolisa/blender-ui"
import { useMediaQuery } from "@vueuse/core"
import { setupSceneGrid } from "src/lib/setup-scene-grid"
import { SDFScene } from "src/lib/classes"
import { ReactiveSDFScene } from "src/lib/reactive-classes"
import { createHistory } from "src/lib/history.js"
import {DISPLAY_MODES} from "src/lib/enums.js"
import { createSurfaceMesh } from "src/sdf/babylon/surface-mesh.js"
import "src/sdf/babylon/slow-links.js"
import { createStats } from "src/lib/stats.js"
import StatsOverlay from "src/components/StatsOverlay.vue"
import ShadingPie from "src/components/ShadingPie.vue"
import AddMenu from "src/components/AddMenu.vue"
import SelectGesture from "src/components/SelectGesture.vue"
import SelectGroupedMenu from "src/components/SelectGroupedMenu.vue"
import { createSelectGestures } from "src/lib/select-gestures.js"
import { babylonNodes } from "src/lib/babylon-nodes.js"
import DiagnosticsOverlay from "src/components/DiagnosticsOverlay.vue"
import { diagnose } from "src/lib/diagnostics.js"
import { PATHS, nativeRatio, shownTree, sdfShading } from "src/lib/postprocess.js"
import { followActive, createHandle, selectOnly } from "src/lib/selection.js"
import { createFramePacing } from "src/lib/frame-pacing.js"
import { setupTouch } from "src/lib/touch-controls.js"
import { frameTree } from "src/lib/framing.js"
import { createTouchGizmo } from "src/lib/touch-gizmo.js"
import { presentOnce } from "src/lib/present.js"
import { nextFrameThumbnail } from "src/lib/thumbnail.js"
import { nodesClipboard } from "src/lib/nodes-clipboard.js"
import DebugLegend from "src/components/DebugLegend.vue"
import ScriptConsent from "src/components/ScriptConsent.vue"
import { openScripts } from "src/lib/scripts/session.js"
import { routePointer } from "src/lib/scripts/pointer.js"
import { clipRegion } from "src/lib/clip-region.js"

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
    // frames shown without the browser compositing them: sooner, but they may tear
    low_latency: storage.prefs.get("low-latency") ?? true,
    outline: 4,
    // Solid, Wireframe or Rendered (lit by the scene's World), as Blender's viewport shading
    shading: storage.prefs.get("shading") ?? "solid",
    // Wireframe's lattice spacing, the angle a crease must turn, X-ray, seams between shapes, and whether the SDF and
    // the meshes draw as wires there
    wireframe: { contour: 0.25, crease: 30, xray: true, outlines: true, sdf: true, meshes: true },
    // Blender's Show Overlays: off hides the grid and the overlay's metric, each keeping its own setting
    overlays: true,
    show_world_grid: true,
    // the grid over Rendered, which shows the World alone unless asked
    rendered_grid: false,
    rendered_selection: true,
    // a metric coloured over the view (none, gap, sdf or mesh depth) on a target node, the root while null: its range
    // and grey band in scene units, fitted to the view while auto; scale is the range slider's span; below and above:
    // the gap's colours where the mesh lies in front of the SDF and behind it
    overlay: { metric: "none", target: null, opacity: 0.8, below: [1, 0.55, 0], above: [0, 0.8, 0.75], auto: true, lo: -0.05, hi: 0.05, band: 0.0025, scale: [-0.15, 0.15] },
    disable_animations: false,
    render_only_on_change: false,
    stats: false,
    // none, steps or nodes: a heat ramp of the march's steps or nodes evaluated a pixel
    debug: "none",
    // each speed-up on its own, to see what it does: cells pruned to the shapes near them, a shader of each structure's
    // own, a smaller march while the view moves, upscaled over frames, its edges marched again at full size, edges
    // refined once still
    optimise: { prune: PATHS.prune, own: PATHS.own, dynamic: true, temporal: true, edges: true, warm: true, ao: true, volume: true, pbr: true, refine: true, ...storage.prefs.get("optimise") },
  },
  // the mesh: its grid, or one fitted to the smallest feature; tiles meshed from the view's centre; vertex placement,
  // normals and simplification as src/sdf/mesh/dual.js takes them
  extract: { enabled: false, points: 128, fitPoints: false, most: 1024, tileCells: 0, radial: true, placement: "surface", gradient: "analytic", simplify: { iterations: 0, tolerance: 0.25 } }
})
const stats = shallowRef(null)
watch(() => global_settings.display.target_fps, (fps) => storage.prefs.set("target-fps", fps))
watch(() => global_settings.display.low_latency, (on) => storage.prefs.set("low-latency", on))
watch(() => global_settings.display.shading, (mode) => storage.prefs.set("shading", mode))
watch(() => ({ ...global_settings.display.optimise }), (o) => storage.prefs.set("optimise", o))
// ?diag in the address shows what the GPU offers and which paths the editor takes on it
const diagnosing = ref(new URLSearchParams(location.search).has("diag"))
let pacing = null
let texturesMade = 0
let canvasResizes = 0
// the viewport's commands for its toolbars: the tool a drag on the selection uses ('move', 'rotate' or 'scale'),
// framing a node (0 for everything), undo and redo
const viewport = reactive({ tool: "move", frame: () => {}, undo: () => {}, redo: () => {}, sheet: null })
const testVariants = () => window.__editor?.raymarcher?.testVariants() ?? Promise.resolve([])
const report = () => ({
  ...diagnose({ engine: engine.value, raymarcher: window.__editor?.raymarcher, paths: PATHS }),
  "input to frame done (ms, median)": pacing?.latency()?.toFixed(1) ?? "no input yet",
  "textures made": texturesMade,
  "canvas resizes": canvasResizes,
  "frames waiting on the GPU": pacing?.waited() ?? 0,
})
const legend = shallowRef(null)
const canvasKey = ref(0)

// the 3D Viewports' surfaces by area, each with its own { display, camera } (View3D.vue); on a phone the canvas is the one
// view, showing the editor's settings
const viewRegions = shallowReactive(new Map())
provide("viewRegions", viewRegions)
provide("defaultView", () => sdf_scene.value?.root.view ?? null)
const narrow = useMediaQuery("(max-width: 900px)")
const phoneCamera = reactive(defaultCamera())
watch([narrow, canvas], ([phone, el]) => (phone && el ? viewRegions.set("phone", { element: el, own: { camera: phoneCamera } }) : viewRegions.delete("phone")))
// the viewport the pointer is in: its settings, and where the view's overlays go
const activeOwn = shallowRef(null)
const overlayHost = shallowRef(null)
// the layout saved with the scene, and whether with its camera views: off until the scene has one
const layoutSaving = reactive({ on: false, cameras: true })
provide("layoutSaving", layoutSaving)
// the layout as the scene saves it: each viewport's camera without where it looks from, unless its views are kept
const PLACEMENT = ["alpha", "beta", "radius", "target", "home"]
function savedLayout() {
  const workspace = exportLayout()
  if (!layoutSaving.cameras)
    for (const area of Object.values(workspace.areas ?? {})) {
      const camera = area.settings?.VIEW_3D?.camera
      if (camera) for (const key of PLACEMENT) delete camera[key]
    }
  return { workspace, cameras: layoutSaving.cameras }
}

const state = reactive({
  selected_shape_id: 0,
  selected_shape_id_buffer: 0,
  // every selected node's id, the active one among them (src/lib/selection.js)
  selection: [],
  // the node local view shows alone, 0 for the whole scene
  local_view: 0,
  // times Z asked for the shading pie, and Shift A for the Add menu
  pie: 0,
  add: 0,
  trigger_redraw: 1
})

watch(toRef(state, "selected_shape_id"), (id) => followActive(state, id))
// keep focus on canvas when shape changes, unless the Outliner picked it and keeps its keys
watch(toRef(state, "selected_shape_id"), () => {
  if (!document.activeElement?.closest("[data-outliner]")) canvas.value?.focus()
})

// 2) HELPERS
// the share of the view's height a sheet covers from below, which the view frames above, and the share shown so far
// as it eases there
let inset = 0
let shownInset = 0
function measureInset() {
  const box = canvas.value?.getBoundingClientRect()
  const top = viewport.sheet?.getBoundingClientRect().top
  inset = top !== undefined && box?.height ? Math.min(0.8, Math.max(0, (box.bottom - top) / box.height)) : 0
}
watch(() => viewport.sheet, measureInset)
// the time an inset takes to ease most of the way in (ms)
const INSET_EASE = 90
function easeInset(ms) {
  if (shownInset === inset) return
  state.trigger_redraw = Math.max(state.trigger_redraw, 1)
  shownInset += (inset - shownInset) * (1 - Math.exp(-ms / INSET_EASE))
  if (Math.abs(inset - shownInset) < 1e-4) shownInset = inset
}
// the camera's lens shifted so its target sits in the middle of what the sheet leaves visible; the eye stays put
function shiftLens(camera) {
  const project = camera.getProjectionMatrix.bind(camera)
  camera.getProjectionMatrix = (force) => {
    const m = project(force)
    const r = m.m
    // a perspective lens shifts by the depth's share, an orthographic one by a plain offset
    const [row, shift] = camera.mode === Camera.PERSPECTIVE_CAMERA ? [2, shownInset * r[11]] : [3, shownInset]
    if (r[row * 4 + 1] !== shift) m.setRowFromFloats(row, r[row * 4], shift, r[row * 4 + 2], r[row * 4 + 3])
    return m
  }
}

// the canvas takes its size from its box only when the box or the device's pixels change, so the drawing buffer is
// never cleared by a resize that changes nothing
// engines past their start, which a resize may size
const started = new WeakSet()
function onResize() {
  measureInset()
  const eng = engine.value
  const canvas = eng?.getRenderingCanvas()
  // (an engine still starting has nothing to size)
  if (!canvas || !started.has(eng)) return
  const scale = 1 / eng.getHardwareScalingLevel()
  if (Math.round(canvas.clientWidth * scale) === canvas.width && Math.round(canvas.clientHeight * scale) === canvas.height) return
  canvasResizes++
  eng.resize()
}

// a passing message over the view, and whether a big scene waits for its cells before it draws
const notice = ref("")
const tell = (message) => {
  notice.value = message
  setTimeout(() => notice.value === message && (notice.value = ""), 5000)
}
// a lost graphics device (a driver reset, or a draw the GPU's watchdog stopped) starts the engine and scene again,
// keeping the view
function watchLoss(eng) {
  const lost = () => {
    if (eng.isDisposed || eng !== engine.value) return
    tell("The graphics device was lost: starting the view again")
    restartScene()
  }
  if (eng.isWebGPU) eng._device.lost.then((info) => info.reason !== "destroyed" && lost())
  else eng.getRenderingCanvas().addEventListener("webglcontextlost", lost, { once: true })
}

// a scene goes, then its engine
async function release(oldScene, oldEngine) {
  oldScene?.dispose()
  oldEngine?.dispose()
}

async function resetBabylon() {
  await release(scene.value, engine.value)
  // a canvas keeps the first kind of context it gave, so each engine takes a new one
  canvasKey.value++
  await nextTick()
  const webgl = global_settings.device !== "webgpu" || !navigator.gpu
  // an opaque canvas, and on WebGL a desynchronized one (Low latency), lets the browser show frames without
  // compositing them
  // a lost device is made again whole, rather than restored by Babylon
  if (webgl) engine.value = new Engine(canvas.value, true, { alpha: false, premultipliedAlpha: false, desynchronized: global_settings.display.low_latency, doNotHandleContextLost: true })
  else {
    engine.value = new WebGPUEngine(canvas.value, { antialias: true, setMaximumLimits: true, enableAllFeatures: true, premultipliedAlpha: false, doNotHandleContextLost: true })
    await (engineStart = engine.value.initAsync())
    if (unmounted) return
  }
  started.add(engine.value)
  watchLoss(engine.value)
  // input is taken on the screen of areas the canvas fills, so a viewport's surface over the canvas passes it on
  engine.value.inputElement = canvas.value.closest("[data-screen]") ?? canvas.value

  scene.value = new Scene(engine.value)
  // scene.value.useRightHandedSystem = true
}

// starts run one after another: two at once would build on an engine the other disposed
let starting = Promise.resolve()
// the load the views were placed for: an opened scene starts from its default view, or framed whole, once
let framedFor = null
function restartScene() {
  starting = starting.then(initializeScene, initializeScene)
}

async function initializeScene() {
  // the open project's scene, a copy so the editor never changes what the store holds
  const sceneData = loaded.value && structuredClone(loaded.value.doc)
  if (!sceneData) return

  // tear down & rebuild; the watchers a scene's setup makes stop with it, so a later scene's don't run them too
  await resetBabylon()
  if (unmounted) return
  const watchers = effectScope()
  scene.value.onDisposeObservable.add(() => watchers.stop())
  watchers.run(() => setupScene(sceneData))
}

function setupScene(sceneData) {
  const thisScene = scene.value
  // the scene's scripts once they run (src/lib/scripts)
  let scripts = null

  // apply resolution immediately
  // the view draws at the device's pixels; the march picks its own share of them
  engine.value.setHardwareScalingLevel(1 / nativeRatio())

  // the theme's grey, clear so the SDF's view can put the World's sky behind the meshes instead
  scene.value.clearColor = new Color4(0x39 / 255, 0x39 / 255, 0x39 / 255, 0)
  // a frame the page shows before the first draw is the scene's colour, never the page's
  canvas.value.style.background = scene.value.clearColor.toHexString().slice(0, 7)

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
  // a scene opened with a layout shows it; its saving stays on for the scene
  if (loaded.value !== framedFor) {
    Object.assign(layoutSaving, { on: !!sceneData.layout, cameras: sceneData.layout?.cameras ?? true })
    if (sceneData.layout && !narrow.value) importLayout(sceneData.layout.workspace)
  }
  // an edit reaches the project store once it settles; notifications that leave the tree as it was are none. The layout
  // goes with the scene's document but not its undo steps
  const snapshot = () => ({ ...reactiveScene.snapshot(), ...(layoutSaving.on && !narrow.value ? { layout: savedLayout() } : {}) })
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
  // any edit: one through the reactive tree (a typed name, a restored view) changes its watched snapshot; an undo
  // step and the store's copy follow once it settles
  const edited = () => {
    // (a script's frame hook animates the view, which is no edit)
    if (sdfObj.animating) return
    history.edited()
    clearTimeout(settling)
    settling = setTimeout(flushEdit, 300)
    scripts?.emit("edit")
  }
  const stopEdits = watch(() => JSON.stringify(reactiveScene.snapshot()), edited)
  const stopLayout = watch(() => layoutSaving.on && JSON.stringify(savedLayout()), edited)
  thisScene.onDisposeObservable.add(() => (stopEdits(), stopLayout()))
  // the view's own writes (a move's, from its meshes) reach the tree past Vue, and say so by asking for a redraw
  sdfObj.onNeedsRedrawObservable.add(edited)
  const stopClipboard = nodesClipboard(state, () => reactiveScene)
  thisScene.onDisposeObservable.add(stopClipboard)
  // a model added at the root, selected
  const addModel = (url, name) => {
    const made = sdf.addNode(sdf.root.id, "bjsGltf")
    Object.assign(made.args, { url })
    made.name = name
    selectOnly(state, made.id)
  }
  const detach = attachEditor({ snapshot, addModel, flush: flushEdit, thumbnail: () => nextFrameThumbnail(thisScene.getEngine()) })
  thisScene.onDisposeObservable.add(() => {
    clearTimeout(settling)
    detach()
  })
  const onKey = (event) => {
    const typing = event.target.closest?.("input, textarea, [contenteditable]")
    if (event.key === "Home" && !typing) return frame(0)
    if (event.key === "/" && !typing && !event.ctrlKey) return toggleLocalView()
    if (!(event.ctrlKey || event.metaKey)) return
    const key = event.key.toLowerCase()
    if (key === "s") {
      event.preventDefault()
      if (event.shiftKey) ui.saveAs = true
      else saveProject().catch(() => {})
      return
    }
    const redo = key === "y" || (key === "z" && event.shiftKey)
    if (key !== "z" && !redo) return
    // a property's field applies its value as typed, so its undo is the scene's, as Blender's; other text keeps its own
    if (typing && !event.target.closest(".property-field")) return
    if (typing) event.target.blur()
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

  // a raymarcher and camera for each 3D Viewport, drawn on the one canvas; the World and meshes the views share
  const light = new Vector3(0, 1, 0)
  const viewports = createViewports({
    scene: thisScene,
    root: () => engine.value.getInputElement(),
    global_settings,
    redraw: () => (state.trigger_redraw = 3),
    raymarch(camera, settings, active) {
      shiftLens(camera)
      const marcher = setupRaymarchingPp(thisScene, camera, light, sdf, settings, state, active)
      marcher.adaptive.measureBy(() => marcher.gpuTime() ?? pacing?.gpuTime())
      return marcher
    },
  })
  thisScene.onDisposeObservable.add(() => viewports.dispose())
  const viewOfCamera = (c) => [...viewports.views.values()].find((v) => v.camera === c)
  setupSceneShading(thisScene, sdf, (c) => (viewOfCamera(c) ?? viewports.active())?.raymarcher)
  // the viewport the pointer is in, its camera, raymarcher and settings
  const active = () => viewports.active()
  const camera = () => active()?.camera
  const raymarcher = () => active()?.raymarcher
  const activeSettings = { get display() { return (active()?.settings ?? global_settings).display } }
  const aspectOf = (view) => {
    const r = view.element.getBoundingClientRect()
    return r.width / Math.max(1, r.height)
  }
  const holder = createHandle(scene.value, state, sdf)
  // scripts see the pointer over a view before the view's own controls, which listen after this
  const stopPointer = routePointer((e) => viewports.owner(e) ?? null, (type, e) => !!scripts?.pointer(type, e))
  thisScene.onDisposeObservable.add(stopPointer)
  const gestures = createSelectGestures({ region: () => active()?.element ?? canvas.value, state, picture: async () => raymarcher() && bjs.paint(await raymarcher().idPicture(), camera()) })
  scene.value.onDisposeObservable.add(gestures.stop)
  // whether Wireframe draws the scene's meshes as wires
  const meshWires = () => global_settings.display.shading === "wireframe" && global_settings.display.wireframe.meshes !== false
  // the tree's Babylon nodes (B_LIB), outlined while selected; a click picks the nearer of them and the SDF
  const bjs = babylonNodes({ scene: scene.value, sdf, hiddenIn: () => (global_settings.display.shading === "rendered" ? "render" : "viewport"), selected: () => state.selection, active: () => state.selected_shape_id, outline: () => global_settings.display.outline, wires: () => meshWires() })
  scene.value.onDisposeObservable.add(bjs.dispose)
  // Wireframe draws the scene's meshes as their triangles' edges, as Blender's, while it lasts: a model loaded meanwhile
  // too. Setting a material's wireframe to what it was changes nothing
  let wired = false
  const wireMeshes = scene.value.onBeforeRenderObservable.add(() => {
    const on = meshWires()
    if (!on && !wired) return
    for (const mesh of scene.value.meshes) {
      const material = mesh.material
      if (material && !(mesh instanceof LinesMesh) && !material.metadata?.ownWireframe) material.wireframe = on
    }
    wired = on
  })
  scene.value.onDisposeObservable.add(() => scene.value.onBeforeRenderObservable.remove(wireMeshes))
  const stopOutlines = watch(() => [state.selection, state.selected_shape_id, global_settings.display.shading], bjs.sync)
  scene.value.onDisposeObservable.add(stopOutlines)
  const pickNearest = async (x, y) => {
    const eye = camera()
    if (!eye) return
    const sdfHit = await raymarcher().hitAt(x, y)
    const hit = scene.value.pick(x, y, (m) => m.isEnabled() && !!bjs.nodeAt(m), false, eye)
    if (!hit?.hit) return sdfHit?.id
    const depth = Vector3.Dot(hit.pickedPoint.subtract(eye.globalPosition), eye.getDirection(Vector3.Forward()))
    return sdfHit?.id && sdfHit.depth < depth ? sdfHit.id : bjs.nodeAt(hit.pickedMesh)
  }
  // the controls drive the viewport the pointer is in; the view's overlays and shading pie follow it
  let controls = null
  thisScene.onDisposeObservable.add(() => {
    controls?.dispose()
    Object.assign(view3d, { controls: null, frameAll: null, localView: null, clipRegion: null })
  })
  viewports.onActive((view) => {
    if (!view || thisScene.isDisposed) return
    controls ??= setupEditorView(thisScene, view.camera, activeSettings, state, sdf, pickNearest, holder, gestures)
    controls.use(view.camera)
    Object.assign(view3d, { controls, frameAll: () => frame(0), localView: toggleLocalView, clipRegion: () => active() && clipRegion(active()) })
    activeOwn.value = view.own?.display ? view.own : null
    overlayHost.value = narrow.value ? canvas.value?.parentElement : view.element
  })
  let surface = null
  const meshSurface = () => surface?.setTree(shownTree(sdf, null, global_settings.display.shading === "rendered" ? "render" : "viewport"))
  watch(toRef(global_settings.extract, "enabled"), (enabled) => {
    if (enabled && !surface) {
      surface = createSurfaceMesh({
        scene: thisScene,
        options: () => global_settings.extract,
        timed: () => global_settings.display.stats,
        shading: () => ({ wireframe: sdfShading(global_settings.display) === "wireframe", xray: global_settings.display.wireframe.xray !== false }),
      })
    }
    surface?.setEnabled(enabled)
    if (enabled) meshSurface()
  }, { immediate: true })
  thisScene.onDisposeObservable.add(() => surface?.dispose())
  sdfObj.onNeedsRedrawObservable.add(() => {
    state.trigger_redraw = 1
    if (global_settings.extract.enabled) meshSurface()
  })

  // for tests and benchmarks
  watch(() => JSON.stringify(global_settings.extract), () => global_settings.extract.enabled && meshSurface())
  // on the CPU device only the mesh is drawn
  if (global_settings.device === "cpu") global_settings.display.mode = DISPLAY_MODES.poly
  // the legend follows the debug view the raymarcher draws, once that view's shaders are ready
  thisScene.onAfterRenderObservable.add(() => {
    const shown = activeSettings.display.debug === "none" ? null : raymarcher()?.debugView()
    const next = shown?.view === "none" ? null : shown
    if (next?.view !== legend.value?.view || next?.scale !== legend.value?.scale) legend.value = next
  })
  thisScene.onDisposeObservable.add(() => (legend.value = null))
  watch(() => global_settings.display.stats, (on) => {
    stats.value?.dispose()
    stats.value = on ? markRaw(createStats({
      scene: thisScene,
      raymarcher: { stats: () => raymarcher()?.stats() ?? { marches: 0 } },
      surface: () => surface,
      settings: () => ({ marching: global_settings.display.mode !== DISPLAY_MODES.poly, meshing: global_settings.extract.enabled }),
    })) : null
  }, { immediate: true })
  thisScene.onDisposeObservable.add(() => {
    stats.value?.dispose()
    stats.value = null
  })

  // Blender's local view: the selection alone, framed in the viewport the pointer is in; leaving it puts that view back
  let viewBefore = null
  const toggleLocalView = () => {
    const view = active()
    if (!view) return
    if (state.local_view || !state.selected_shape_id) {
      state.local_view = 0
      if (viewBefore) goTo(viewBefore.camera, viewBefore.view)
      viewBefore = null
      return
    }
    viewBefore = { camera: view.camera, view: cameraOf(view.camera) }
    state.local_view = state.selected_shape_id
    frameTree(view.camera, shownTree(sdf, state.local_view), aspectOf(view), inset)
  }

  // frames a node by its handle, or the whole scene given 0, in a viewport (the active one by default)
  const frame = (id, view = active()) => {
    if (!view) return
    const mesh = id && thisScene.getMeshByName("node_" + id)
    if (!mesh) return frameTree(view.camera, sdf.root, aspectOf(view), inset)
    const sphere = mesh.getBoundingInfo().boundingSphere
    view.camera.setTarget(sphere.centerWorld.clone())
    view.camera.radius = sphere.radiusWorld * 3
  }
  const touch = setupTouch({
    canvas: canvas.value,
    scene: thisScene,
    camera,
    pick: (x, y) => raymarcher().pickAt(x, y),
    state,
    holder,
    redraw: () => sdf.onNeedsRedrawObservable.notifyObservers(true),
    frame,
    tool: () => viewport.tool,
    onHandle: (x, y) => gizmo.hit(x, y),
  })
  const gizmo = createTouchGizmo({
    scene: thisScene,
    holder,
    tool: () => viewport.tool,
    redraw: () => sdf.onNeedsRedrawObservable.notifyObservers(true),
  })
  // handles show on touch screens only, beside the gestures
  if (matchMedia("(pointer: coarse)").matches) watch(() => [state.selected_shape_id, state.selection, viewport.tool], gizmo.update, { immediate: true })
  // a viewport's default view: its own, else the scene's (kept on its root, saved with it), else the scene framed
  const viewFromDefault = (view) => {
    const home = view.kept.home ?? sdf.root.view
    if (home) goTo(view.camera, home)
    else frame(0, view)
  }
  const byArea = (id) => viewports.views.get(id) ?? active()
  const setSceneDefault = (view = active()) => {
    const { alpha, beta, radius, target } = cameraOf(view.camera)
    sdf.root.view = { alpha, beta, radius, target }
    sdf.root.onChange()
  }
  const defaultView = {
    has: () => !!sdf.root.view,
    set: () => setSceneDefault(),
    go: () => active() && viewFromDefault(active()),
    clear() {
      sdf.root.view = null
      sdf.root.onChange()
    },
  }
  Object.assign(viewport, {
    frame,
    defaultView,
    viewOf: (id) => cameraOf(byArea(id).camera),
    viewFromDefault: (id) => viewFromDefault(byArea(id)),
    setSceneDefault: (id) => setSceneDefault(byArea(id)),
    undo: () => history.undo(),
    redo: () => history.redo(),
  })
  configure({ history: { undo: () => history.undo(), redo: () => history.redo(), done: history.done, undone: history.undone, position: history.position } })

  // views come and go with the areas showing a 3D Viewport. A scene just opened starts each from its default view,
  // unless its layout keeps their cameras, until the first input
  let placing = loaded.value !== framedFor && !sceneData.layout?.cameras
  framedFor = loaded.value
  const placed = () => (placing = false)
  for (const type of ["pointerdown", "wheel", "keydown"]) window.addEventListener(type, placed, { capture: true, once: true })
  const syncViews = () => {
    for (const id of [...viewports.views.keys()]) if (!viewRegions.has(id)) viewports.remove(id)
    for (const [id, { element, own }] of viewRegions) {
      const view = viewports.views.get(id)
      if (view?.element === element && view.own === own) continue
      const added = viewports.add(id, element, own)
      if (placing) viewFromDefault(added)
    }
  }
  watch(() => [...viewRegions.entries()], syncViews, { immediate: true })

  scripts = openScripts({
    sdf: sdfObj,
    doc: reactiveScene,
    scene: thisScene,
    engine: engine.value,
    settings: global_settings,
    state,
    views: () => [...viewports.views].map(([id, v]) => ({ id, camera: v.camera, element: v.element, raymarcher: v.raymarcher, settings: v.settings })),
    redraw: () => (state.trigger_redraw = Math.max(state.trigger_redraw, 1)),
    report: reportError,
  }, status.value.project?.id ?? "untitled")
  thisScene.onDisposeObservable.add(() => scripts.dispose())
  watch(() => [state.selected_shape_id, state.selection.join()], () => scripts.emit("select", { active: state.selected_shape_id, selection: [...state.selection] }))
  const frameHook = (hook, dt) => {
    sdfObj.animating = true
    scripts.emit(hook, dt)
    sdfObj.animating = false
  }
  thisScene.onDisposeObservable.add(() => {
    touch.dispose()
    gizmo.dispose()
  })

  const eng = engine.value
  const makeTexture = eng._createHardwareTexture.bind(eng)
  eng._createHardwareTexture = (...args) => (texturesMade++, makeTexture(...args))
  pacing = createFramePacing(eng)
  // the GPU's own timestamps where it keeps them: the round trip from submission to done also counts queue and
  // compositor waits, which on a fast GPU hold the march smaller than it need be
  if (eng.isWebGPU && eng.getCaps().timerQuery) eng.enableGPUTimingMeasurements = true
  // a canvas shown without compositing gets each frame whole, in one draw
  if (!eng.isWebGPU && global_settings.display.low_latency) {
    const presenting = presentOnce(thisScene, () => thisScene.activeCameras)
    thisScene.onDisposeObservable.add(() => presenting.dispose())
  }
  const noteInput = (e) => pacing.input(e.timeStamp)
  for (const type of ["pointermove", "pointerdown", "wheel"]) window.addEventListener(type, noteInput, true)
  thisScene.onDisposeObservable.add(() => {
    for (const type of ["pointermove", "pointerdown", "wheel"]) window.removeEventListener(type, noteInput, true)
  })

  window.__editor = { scripts, scene: scene.value, get camera() { return camera() }, get raymarcher() { return raymarcher() }, viewports, ui: blenderUi, layoutSaving, snapshot, global_settings, surface: () => surface, sdf: () => sdf_scene.value, frame, pacing, state }

  const paced = pacing
  // one frame on the GPU at a time, so input never waits behind queued frames. A frame that waits draws nothing, so
  // the page keeps showing the last one
  eng.runRenderLoop(() => {
    // (nothing to draw until a viewport shows)
    if (paced.busy() || !thisScene.activeCameras.length) return
    const dt = eng.getDeltaTime()
    frameHook("beforeFrame", dt / 1000)
    easeInset(dt)
    for (const c of thisScene.activeCameras) c.update()
    if (!global_settings.display.render_only_on_change || state.trigger_redraw >= 0) {
      thisScene.render(false, true)
      paced.submitted()
    }
    state.trigger_redraw--
    frameHook("afterFrame", dt / 1000)
  })
}

// 3) LIFECYCLE
// the canvas's own box, whatever changes it: the window, a pane's splitter, a pane shown or hidden
const sized = new ResizeObserver(() => onResize())
onMounted(() => {
  window.addEventListener("resize", onResize)
  // the canvas moves between the phone's layout and the window's as a new element, which the scene starts on again;
  // a new key is a start's own new canvas
  let keyed = canvasKey.value
  watch(canvas, (el, was) => {
    sized.disconnect()
    if (el) sized.observe(el)
    if (el && was && loaded.value && keyed === canvasKey.value) restartScene()
    keyed = canvasKey.value
  }, { immediate: true })

  // the open project, once the page has painted so it shows styled while Babylon starts
  requestAnimationFrame(() => requestAnimationFrame(() => startStorage().catch((e) => reportError(`Storage did not start: ${e.message}`, e))))

  // re-run whenever a project loads
  watch(loaded, restartScene)
  watch(() => [global_settings.device, global_settings.display.low_latency], restartScene)
})

// a scene still loading when the page goes is never set up: its canvas is gone
let unmounted = false
// the WebGPU engine's start, which its disposal waits for
let engineStart = null
onBeforeUnmount(() => {
  unmounted = true
  window.removeEventListener("resize", onResize)
  sized.disconnect()
  engine.value?.stopRenderLoop()
  const [leaving, left] = [scene.value, engine.value]
  Promise.resolve(engineStart).then(() => release(leaving, left), () => {})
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
provide("viewport", viewport)
</script>

<style>
.transform-header {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  padding: 3px 10px;
  border-radius: 4px;
  background: rgba(30, 30, 30, 0.85);
  color: #e6e6e6;
  font: 13px/1.4 system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
}
</style>

<style scoped>
.viewport-canvas {
  border-radius: var(--ui-radius);
}
.view-notice {
  position: absolute;
  left: 50%;
  bottom: 48px;
  transform: translateX(-50%);
  padding: 6px 12px;
  border-radius: 6px;
  background: rgba(20, 20, 20, 0.85);
  color: #eee;
  pointer-events: none;
}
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
