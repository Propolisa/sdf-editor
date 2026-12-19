<template>
  <div v-if="open" class="pie" :style="{ left: `${centre.x}px`, top: `${centre.y}px` }" data-shading-pie>
    <div class="hub" :style="{ transform: `rotate(${angle}rad)` }" :class="{ aimed: chosen !== null }"><div class="pointer" /></div>
    <button
      v-for="(item, i) in ITEMS"
      :key="item.label"
      class="item"
      :class="{ on: item.on(), hot: chosen === i }"
      :style="placed(item.at)"
      :data-pie-item="item.label"
    >
      <component :is="item.icon" :size="16" />
      <span>{{ item.label }}</span>
    </button>
    <template v-if="expanded">
      <button
        v-for="(t, i) in TOGGLES"
        :key="t.label"
        class="toggle"
        :class="{ on: t.on(), hot: sub === i, all: !t.at }"
        :style="circle(t)"
        :data-pie-toggle="i"
      >
        <component :is="t.icon" :size="16" />
        <span>{{ t.label }}</span>
      </button>
    </template>
  </div>
</template>

<script setup>
// Blender's shading pie on Z: held, the item the pointer points to is taken on release; tapped, it stays open for a
// click. Esc, a right click or a click in the middle closes it. Aimed at, Overlays fans out round toggles past it,
// each taken as an item is, or clicked without closing the pie; the middle one toggles all overlays.
import { computed, inject, onBeforeUnmount, ref, watch } from "vue"
import { Circle, CircleDashed, Sun, ScanEye, Shapes, Box, Layers, Grid3x3, ArrowLeftRight } from "lucide-vue-next"

const props = defineProps({ request: { type: Number, default: 0 } })
const provided = inject("global_settings")
const display = computed(() => provided.value.display)

// px from the middle to an item, and past which the pointer aims
const RADIUS = 110
const DEAD = 20
// ms a press is held to count as held, not tapped
const TAP = 250
const DIRECTIONS = { W: Math.PI, E: 0, S: Math.PI / 2, N: -Math.PI / 2, NW: (-3 * Math.PI) / 4, NE: -Math.PI / 4, SW: (3 * Math.PI) / 4, SE: Math.PI / 4 }

const overlays = () => display.value.overlays !== false
const toggleOverlays = () => (display.value.overlays = !overlays())
const xray = () => display.value.wireframe.xray !== false
// whether Wireframe draws the SDF or the meshes as wires
const wires = (kind) => display.value.wireframe[kind] !== false
const ITEMS = [
  { label: "Wireframe", at: "W", icon: CircleDashed, on: () => display.value.shading === "wireframe", run: () => (display.value.shading = "wireframe") },
  { label: "Solid", at: "E", icon: Circle, on: () => (display.value.shading ?? "solid") === "solid", run: () => (display.value.shading = "solid") },
  { label: "Rendered", at: "N", icon: Sun, on: () => display.value.shading === "rendered", run: () => (display.value.shading = "rendered") },
  { label: "Toggle X-Ray", at: "NW", icon: ScanEye, on: xray, run: () => (display.value.wireframe.xray = !xray()) },
  { label: "SDF Wires", at: "SW", icon: Shapes, on: () => wires("sdf"), run: () => (display.value.wireframe.sdf = !wires("sdf")) },
  { label: "Mesh Wires", at: "SE", icon: Box, on: () => wires("meshes"), run: () => (display.value.wireframe.meshes = !wires("meshes")) },
  { label: "Overlays", at: "S", icon: Layers, on: overlays, run: toggleOverlays },
]
const OVERLAYS = ITEMS.length - 1
// the overlay's metric shown, or turned off when tapped again
const metric = (value) => ({ on: () => display.value.overlay.metric === value, run: () => (display.value.overlay.metric = display.value.overlay.metric === value ? "none" : value) })
// Overlays' toggles: at, an angle round the middle one, which has none
const TOGGLES = [
  { label: "All", icon: Layers, on: overlays, run: toggleOverlays },
  { label: "Grid", at: Math.PI, icon: Grid3x3, on: () => display.value.show_world_grid, run: () => (display.value.show_world_grid = !display.value.show_world_grid) },
  { label: "Gap", at: (-2 * Math.PI) / 3, icon: ArrowLeftRight, ...metric("gap") },
  { label: "SDF Z", at: -Math.PI / 3, icon: Shapes, ...metric("sdf") },
  { label: "Mesh Z", at: 0, icon: Box, ...metric("mesh") },
]
// px from the pie's middle to the toggles' middle, between toggles, and within which the pointer aims at one
const FAN = RADIUS + 112
const SPREAD = 62
const REACH = 90

const open = ref(false)
const centre = ref({ x: 0, y: 0 })
const pointer = { x: 0, y: 0 }
const angle = ref(0)
const chosen = ref(null)
const sub = ref(null)
const expanded = computed(() => chosen.value === OVERLAYS)
let openedAt = 0
let held = false

const placed = (at) => ({ transform: `translate(-50%, -50%) translate(${Math.cos(DIRECTIONS[at]) * RADIUS}px, ${Math.sin(DIRECTIONS[at]) * RADIUS}px)` })
const fanned = (t) => ({ x: Math.cos(DIRECTIONS.S) * FAN + (t.at === undefined ? 0 : Math.cos(t.at) * SPREAD), y: Math.sin(DIRECTIONS.S) * FAN + (t.at === undefined ? 0 : Math.sin(t.at) * SPREAD) })
const circle = (t) => ({ transform: `translate(-50%, -50%) translate(${fanned(t).x}px, ${fanned(t).y}px)` })
const gap = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))

function aim() {
  const dx = pointer.x - centre.value.x
  const dy = pointer.y - centre.value.y
  angle.value = Math.atan2(dy, dx)
  if (Math.hypot(dx, dy) < DEAD) return (chosen.value = sub.value = null)
  let best = null
  ITEMS.forEach((item, i) => {
    if (best === null || gap(angle.value, DIRECTIONS[item.at]) < gap(angle.value, DIRECTIONS[ITEMS[best].at])) best = i
  })
  chosen.value = best
  // the nearest toggle within reach of the fan
  const near = TOGGLES.map((t) => Math.hypot(dx - fanned(t).x, dy - fanned(t).y))
  const i = near.indexOf(Math.min(...near))
  sub.value = expanded.value && near[i] < REACH ? i : null
}

function close() {
  open.value = false
  chosen.value = sub.value = null
}
function apply(i) {
  if (i === OVERLAYS && sub.value !== null) TOGGLES[sub.value].run()
  else if (i !== null) ITEMS[i].run()
  close()
}

function onMove(e) {
  pointer.x = e.clientX
  pointer.y = e.clientY
  if (open.value) aim()
}
function onKeyUp(e) {
  if (!open.value || e.key.toLowerCase() !== "z" || !held) return
  held = false
  if (performance.now() - openedAt >= TAP && chosen.value !== null) apply(chosen.value)
}
function onKeyDown(e) {
  if (!open.value) return
  if (e.key === "Escape" || (e.key.toLowerCase() === "z" && !e.repeat)) close()
  e.stopPropagation()
  e.preventDefault()
}
function onPointerDown(e) {
  if (!open.value) return
  e.stopPropagation()
  e.preventDefault()
  // a toggle clicked stays open for the next
  const toggle = e.target.closest?.("[data-pie-toggle]")
  if (toggle && e.button === 0) return TOGGLES[toggle.dataset.pieToggle].run()
  // an item clicked, else the one aimed at
  const item = e.target.closest?.("[data-pie-item]")
  apply(e.button !== 0 ? null : item ? ITEMS.findIndex((it) => it.label === item.dataset.pieItem) : chosen.value)
}

watch(
  () => props.request,
  () => {
    if (open.value) return close()
    const box = document.querySelector("#canvas")?.getBoundingClientRect()
    const inside = box && pointer.x >= box.left && pointer.x <= box.right && pointer.y >= box.top && pointer.y <= box.bottom
    // the pie keeps clear of the view's edges, as Blender's does
    const at = inside ? pointer : { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    const margin = RADIUS + 70
    centre.value = {
      x: Math.min(Math.max(at.x, box.left + margin), box.right - margin),
      y: Math.min(Math.max(at.y, box.top + RADIUS / 2 + 30), box.bottom - FAN - SPREAD - 30),
    }
    openedAt = performance.now()
    held = true
    open.value = true
    aim()
  },
)

const listening = [
  ["pointermove", onMove],
  ["keyup", onKeyUp],
  ["keydown", onKeyDown],
  ["pointerdown", onPointerDown],
  ["contextmenu", (e) => open.value && e.preventDefault()],
]
for (const [type, fn] of listening) window.addEventListener(type, fn, true)
onBeforeUnmount(() => {
  for (const [type, fn] of listening) window.removeEventListener(type, fn, true)
})
</script>

<style scoped>
.pie {
  position: fixed;
  z-index: 3000;
  width: 0;
  height: 0;
}
.hub {
  position: absolute;
  width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  border-radius: 50%;
  border: 3px solid rgba(20, 20, 24, 0.85);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15);
}
.hub .pointer {
  position: absolute;
  right: -6px;
  top: 50%;
  width: 10px;
  height: 4px;
  margin-top: -2px;
  border-radius: 2px;
  background: transparent;
}
.hub.aimed .pointer {
  background: var(--q-primary);
}
.item {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  padding: 5px 12px;
  border: 0;
  border-radius: 6px;
  background: rgba(30, 30, 34, 0.95);
  color: #ccd;
  font: inherit;
  font-size: 13px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  cursor: pointer;
}
.toggle {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(30, 30, 34, 0.95);
  color: #889;
  font: inherit;
  font-size: 9px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  cursor: pointer;
}
.toggle.all {
  width: 52px;
  height: 52px;
}
.toggle.on {
  color: #fff;
  box-shadow: inset 0 0 0 2px var(--q-primary), 0 2px 8px rgba(0, 0, 0, 0.4);
}
.toggle.hot {
  background: var(--q-primary);
  color: #fff;
}
.item.on {
  color: #fff;
  box-shadow: inset 0 0 0 1px var(--q-primary), 0 2px 8px rgba(0, 0, 0, 0.4);
}
.item.hot {
  background: var(--q-primary);
  color: #fff;
}
</style>
