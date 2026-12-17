<template>
  <div class="outliner column no-wrap fit" data-outliner>
    <div class="outliner-head row items-center no-wrap">
      <span class="col text-caption">Scene</span>
      <q-btn flat dense round size="sm" icon="mdi-plus" aria-label="Add" @click="openAdd">
        <q-tooltip>Add to {{ nameOf(addTarget()) }} (Shift A)</q-tooltip>
      </q-btn>
    </div>
    <!-- the scene's camera: its default view, saved with the scene, set and gone to from its menu -->
    <div class="row-item camera-row" role="button" tabindex="0" @click="viewport.defaultView?.go()" @contextmenu.prevent>
      <span class="toggle" />
      <Video :size="14" class="camera-icon" />
      <span class="col name">Camera</span>
      <span v-if="!hasView" class="text-caption text-grey-6">no default view</span>
      <q-tooltip :delay="600">{{ hasView ? "Click to view from the default view" : "Right-click to set the default view" }}</q-tooltip>
      <q-menu context-menu touch-position @before-show="hasView = viewport.defaultView?.has()">
        <q-list dense dark style="min-width: 180px">
          <q-item v-close-popup clickable @click="viewport.defaultView.set(); hasView = true"><q-item-section>Set Default View</q-item-section></q-item>
          <q-item v-close-popup clickable :disable="!hasView" @click="viewport.defaultView.go()"><q-item-section>View from Default</q-item-section></q-item>
          <q-item v-close-popup clickable :disable="!hasView" @click="viewport.defaultView.clear(); hasView = false"><q-item-section>Clear Default View</q-item-section></q-item>
        </q-list>
      </q-menu>
    </div>
    <div
      ref="list"
      class="outliner-rows col"
      role="tree"
      aria-label="Scene"
      tabindex="0"
      @keydown="onKey"
      @scroll="top = list.scrollTop"
    >
      <div :style="{ height: `${rows.length * ROW}px` }">
      <div :style="{ transform: `translateY(${shown.first * ROW}px)` }">
      <div
        v-for="r in shown.rows"
        :key="r.node.id"
        role="treeitem"
        class="row-item"
        :class="{ selected: chosen.has(r.node.id), active: r.node.id === selectedId, dragging: dragged === r.node, [`drop-${dropAt?.place}`]: dropAt?.id === r.node.id }"
        :aria-level="r.depth + 1"
        :aria-selected="chosen.has(r.node.id)"
        :aria-expanded="r.node.children.length ? !closed.has(r.node.id) : undefined"
        :data-id="r.node.id"
        :style="{ paddingLeft: `${r.depth * INDENT + 2}px`, '--drop-indent': `${r.depth * INDENT + 20}px` }"
        draggable="true"
        @click="(e) => select(r.node, e)"
        @dblclick="rename(r.node)"
        @contextmenu="pointAt(r.node)"
        @dragstart="(e) => dragStart(e, r.node)"
        @dragover="(e) => dragOverRow(e, r)"
        @dragend="dropAt = null"
        @drop="(e) => drop(e)"
      >
        <span
          v-for="(owner, level) in r.ancestors"
          :key="level"
          class="guide"
          :class="{ tinted: owner === selectedId }"
          :style="{ left: `${level * INDENT + 10}px` }"
        />
        <button v-if="r.node.children.length" type="button" class="toggle" :aria-label="closed.has(r.node.id) ? 'Open' : 'Close'" @click.stop="toggle(r.node)">
          <q-icon name="mdi-menu-right" :class="{ open: !closed.has(r.node.id) }" />
        </button>
        <span v-else class="toggle" />
        <span class="type" :style="{ color: KINDS[r.kind]?.color }">
          <template v-if="thumbOf(r.node.id)">
            <img class="thumb" :src="thumbOf(r.node.id)" alt="" />
          </template>
          <img class="op" v-bind="opIcon(r.node.op, true)" alt="" draggable="false" />
          <span v-if="r.mark" class="mark">{{ r.mark }}</span>
        </span>
        <input
          v-if="renaming === r.node.id"
          :ref="focusInput"
          class="rename"
          v-model="draft"
          aria-label="Name"
          @click.stop
          @keydown.stop.enter="$event.target.blur()"
          @keydown.stop.esc="renaming = null"
          @blur="finishRename(r.node, $event)"
        />
        <span v-else class="name ellipsis">{{ nameOf(r.node) }}</span>
        <span v-for="m in r.modifiers" :key="m.icon" class="modifier">
          <img class="op" v-bind="opIcon(m.icon, true)" alt="" draggable="false" /><q-tooltip>{{ m.titles }}</q-tooltip>
        </span>
        <span class="col" />
        <span v-if="r.badge" class="badge">{{ r.badge }}</span>
        <span v-if="r.swatch" class="swatch" :style="{ background: r.swatch }" />
        <template v-if="r.node.parent">
          <button v-for="v in VISIBILITY" :key="v.kind" type="button" class="visibility" :class="{ off: r.node.hidden?.[v.kind] }" :aria-label="v.label" :aria-pressed="!r.node.hidden?.[v.kind]" @click.stop="r.node.setHidden(v.kind, !r.node.hidden?.[v.kind])">
            <component :is="r.node.hidden?.[v.kind] ? v.off : v.on" :size="13" /><q-tooltip>{{ v.label }}</q-tooltip>
          </button>
        </template>
        <span v-if="coarse && r.node.parent" class="grip" aria-label="Drag to move" @pointerdown="(e) => gripDown(e, r)" @click.stop>
          <q-icon name="mdi-drag-horizontal-variant" />
        </span>
      </div>
      </div>
      </div>
    </div>

    <q-menu ref="nodeMenu" context-menu touch-position :target="$refs.list" @before-show="menuNode = current()" @hide="afterMenu()">
      <q-list dense style="min-width: 220px">
        <q-item v-close-popup clickable :disable="!isCombine(menuNode)" @click="openAdd"><q-item-section>Add</q-item-section><q-item-section side>Shift A</q-item-section></q-item>
        <q-item v-close-popup clickable :disable="!menuNode?.parent" @click="state.modify = (state.modify ?? 0) + 1"><q-item-section>Add Modifier…</q-item-section></q-item>
        <q-item v-close-popup clickable :disable="!menuNode?.parent" @click="groupSelection"><q-item-section>Group…</q-item-section><q-item-section side>Ctrl G</q-item-section></q-item>
        <q-item v-close-popup clickable :disable="!menuNode?.parent" @click="duplicate(menuNode)"><q-item-section>Duplicate</q-item-section><q-item-section side>Shift D</q-item-section></q-item>
        <q-item v-close-popup clickable @click="later(() => rename(menuNode))"><q-item-section>Rename</q-item-section><q-item-section side>F2</q-item-section></q-item>
        <q-item v-close-popup clickable :disable="!menuNode?.parent" @click="remove(menuNode)"><q-item-section>Delete</q-item-section><q-item-section side>X</q-item-section></q-item>
        <q-separator />
        <q-item v-close-popup clickable :disable="!canShift(menuNode, -1)" @click="shift(menuNode, -1)"><q-item-section>Move Up</q-item-section></q-item>
        <q-item v-close-popup clickable :disable="!canShift(menuNode, 1)" @click="shift(menuNode, 1)"><q-item-section>Move Down</q-item-section></q-item>
        <q-item v-close-popup clickable :disable="!canLift(menuNode)" @click="lift(menuNode)"><q-item-section>Move Out of {{ nameOf(menuNode?.parent) }}</q-item-section></q-item>
        <q-separator />
        <q-item v-close-popup clickable @click="exporting = menuNode"><q-item-section>Export code…</q-item-section></q-item>
        <q-item clickable>
          <q-item-section>Copy as</q-item-section>
          <q-item-section side><q-icon name="mdi-chevron-right" /></q-item-section>
          <q-menu anchor="top end" self="top start">
            <q-list dense>
              <q-item v-for="c in COPIES" :key="c.label" v-close-popup clickable @click="copy(c)"><q-item-section>{{ c.label }}</q-item-section></q-item>
            </q-list>
          </q-menu>
        </q-item>
      </q-list>
    </q-menu>
    <ExportDialog :node="exporting" @close="exporting = null" />
  </div>
</template>

<script setup>
// The scene as Blender's Outliner draws it: compact rows with disclosure triangles and indent guides, each node's type
// icon coloured by its kind, a combine's blend width and a shape's material. Actions sit in the context menu and keys.
import { computed, inject, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from "vue"
import { copyToClipboard, useQuasar } from "quasar"
import { CATALOGUE } from "src/sdf/catalogue.js"
import { Camera, CameraOff, Eye, EyeOff, Video } from "lucide-vue-next"
import { selectKey } from "src/lib/select-keys.js"

// a row's toggles, as Blender's Outliner: shown in the viewport, shown when Rendered
const VISIBILITY = [
  { kind: "viewport", label: "Show in viewport (H hides)", on: Eye, off: EyeOff },
  { kind: "render", label: "Show when Rendered", on: Camera, off: CameraOff },
]
import { quickExport } from "src/lib/export-code"
import ExportDialog from "./ExportDialog.vue"
import { createNodeIcons } from "src/lib/node-icons.js"
import { KINDS, opIcon } from "src/lib/op-icons.js"
import { selectOnly, toggle as toggleChosen, selectRange } from "src/lib/selection.js"

const props = defineProps({ root: { type: Object, required: true } })
const sdfScene = inject("sdf_scene")
const state = inject("state")
const doSelect = inject("doSelect")
const engine = inject("engine", null)
const exporting = ref(null)
const validateDrop = inject("validateDrop")
const globalSettings = inject("global_settings")
const viewport = inject("viewport")
// whether the scene has a default view, read when the Camera row's menu opens and on each scene
const hasView = ref(!!sdfScene.value?.root?.view)
watch(() => sdfScene.value, (s) => (hasView.value = !!s?.root?.view))
const $q = useQuasar()

// each row's picture of its subtree, drawn in idle time; a new scene comes on a new engine
const icons = shallowRef(null)
const drawn = ref(0)
const countDrawn = () => drawn.value++
watch(sdfScene, (scene) => {
  icons.value?.events.removeEventListener("icons", countDrawn)
  icons.value?.dispose()
  icons.value = scene && engine?.value && !engine.value.isDisposed ? createNodeIcons({ engine: engine.value, sdf: scene, march: () => globalSettings.value.display.raymarch }) : null
  icons.value?.events.addEventListener("icons", countDrawn)
}, { immediate: true, flush: "sync" })
onBeforeUnmount(() => icons.value?.dispose())
const thumbOf = (id) => drawn.value >= 0 && icons.value?.iconFor(id).url

const INDENT = 14
const kindOf = (op) => CATALOGUE[op]?.kind ?? "shape"
// a combine's variant, marked beside its glyph: smooth or chamfer
const markOf = (op) => (/Smooth/.test(op) ? "~" : /Chamfer/.test(op) ? "/" : "")
const fixed = (v) => (Math.abs(v) >= 100 ? v.toFixed(0) : Number(v.toPrecision(2)).toString())
const badgeOf = (node) => {
  const [name] = CATALOGUE[node.op]?.args?.[0] ?? []
  return kindOf(node.op) === "combine" && typeof node.args?.[name] === "number" ? `${name} ${fixed(node.args[name])}` : ""
}
const swatchOf = (node) => {
  const m = node.material
  if (kindOf(node.op) !== "shape" || typeof m?.r !== "number") return ""
  return `rgb(${[m.r, m.g, m.b].map((c) => Math.round(c * 255)).join(",")})`
}
// what a modifier changes, as its ops' pictures: none where it leaves the shape as it was (a move by zero, a scale by one)
const MOVE = "opTranslate", TURN = "opRotateY", SIZE = "opScale"
const near = (a, b) => Math.abs(a - b) < 1e-5
const same = (a, b) => (Array.isArray(a) ? a.every((v, i) => near(v, b[i])) : near(a, b))
function changesOf(m) {
  if (m.op === "opTransform") {
    const t = m.args.transform, cols = [0, 4, 8].map((o) => [t[o], t[o + 1], t[o + 2]])
    const lengths = cols.map((c) => Math.hypot(...c))
    const turned = cols.some((c, i) => c.some((v, j) => !near(v / lengths[i], i === j ? 1 : 0)))
    return [[12, 13, 14].some((i) => !near(t[i], 0)) && MOVE, turned && TURN, lengths.some((l) => !near(l, 1)) && SIZE].filter(Boolean)
  }
  const defaults = CATALOGUE[m.op]?.defaults ?? {}
  const identity = /^op(Translate|Rotate[XYZE]|Scale)$/.test(m.op) && Object.entries(defaults).every(([k, v]) => same(m.args[k], v))
  return identity ? [] : [m.op]
}
// a node's modifier stack as one icon per kind of change, its titles in the tooltip
const modifiersOf = (node) => {
  const byIcon = new Map()
  for (const m of node.modifiers)
    for (const icon of changesOf(m)) {
      const seen = byIcon.get(icon) ?? byIcon.set(icon, { icon, kind: kindOf(m.op), titles: [] }).get(icon)
      seen.titles.push(CATALOGUE[m.op]?.title ?? m.op)
    }
  return [...byIcon.values()].map((m) => ({ ...m, titles: m.titles.join(", ") }))
}
const nameOf = (node) => (node ? node.name || CATALOGUE[node.op]?.title || node.def?.title || node.op : "")
const isCombine = (node) => !!node && validateDrop(node.id)

const closed = reactive(new Set())
const rows = computed(() => {
  const out = []
  const walk = (node, depth, ancestors) => {
    out.push({ node, depth, ancestors, kind: kindOf(node.op), mark: markOf(node.op), badge: badgeOf(node), swatch: swatchOf(node), modifiers: modifiersOf(node) })
    if (!closed.has(node.id)) for (const child of node.children) walk(child, depth + 1, [...ancestors, node.id])
  }
  walk(props.root, 0, [])
  return out
})
// only the rows in sight, and a few either side, are drawn: a scene of thousands of nodes stays cheap to redraw
const ROW = 24
const SPARE = 8
const top = ref(0)
const tall = ref(0)
let sized
onMounted(() => (sized = new ResizeObserver(() => (tall.value = list.value?.clientHeight ?? 0))).observe(list.value))
onBeforeUnmount(() => sized?.disconnect())
const shown = computed(() => {
  // from an even row, so the rows' stripes stay put
  const first = Math.max(0, Math.floor(top.value / ROW) - SPARE) & ~1
  const last = Math.min(rows.value.length, Math.ceil((top.value + tall.value) / ROW) + SPARE)
  return { first, rows: rows.value.slice(first, last) }
})
const selectedId = computed(() => state.value.selected_shape_id)
const chosen = computed(() => new Set(state.value.selection))
// the active row stays in sight, however it was chosen
watch(selectedId, (id) => {
  const at = rows.value.findIndex((r) => r.node.id === id) * ROW
  const el = list.value
  if (at < 0 || !el) return
  if (at < el.scrollTop) el.scrollTop = at
  else if (at + ROW > el.scrollTop + el.clientHeight) el.scrollTop = at + ROW - el.clientHeight
})
const current = () => rows.value.find((r) => r.node.id === selectedId.value)?.node ?? props.root
const menuNode = ref(null)

// a long press in the viewport asks for its node's menu there (id 0: empty space, the root's)
const nodeMenu = ref(null)
function viewportMenu({ target, detail: { id, x, y } }) {
  const node = (id && sdfScene.value.findNodeById(id)) || props.root
  doSelect(node)
  const at = target.getBoundingClientRect()
  nextTick(() => nodeMenu.value?.show({ clientX: at.left + x, clientY: at.top + y, target }))
}
onMounted(() => addEventListener("node-menu", viewportMenu))
onBeforeUnmount(() => removeEventListener("node-menu", viewportMenu))

const list = ref(null)
const restoreFocus = () => list.value?.focus()
// as Blender's Outliner: a click selects the row alone, Ctrl+click toggles it, Shift+click adds the rows from the active
// one to it
const select = (node, e = {}) => {
  if (e.ctrlKey || e.metaKey) toggleChosen(state.value, node.id)
  else if (e.shiftKey) selectRange(state.value, rowsFromActive(node))
  else {
    selectOnly(state.value, node.id)
    doSelect(node)
  }
  list.value?.focus()
}
const rowsFromActive = (node) => {
  const ids = rows.value.map((r) => r.node.id)
  const to = ids.indexOf(node.id)
  const from = ids.indexOf(selectedId.value)
  if (from < 0) return [node.id]
  const range = ids.slice(Math.min(from, to), Math.max(from, to) + 1)
  return from > to ? range.reverse() : range
}
// a right click on a selected row keeps the selection, making the row active
const pointAt = (node) => (chosen.value.has(node.id) ? (state.value.selected_shape_id = node.id) : select(node))
const toggle = (node) => (closed.has(node.id) ? closed.delete(node.id) : closed.add(node.id))

// where Add puts a node: into the selected combine, else beside the selected node
const addTarget = () => {
  const node = menuNode.value ?? current()
  return isCombine(node) ? node : node.parent ?? props.root
}
// the Add menu, as the viewport's Shift A: it adds into the active node's combination
const openAdd = () => {
  closed.delete(addTarget().id)
  menuNode.value = null
  state.value.add = (state.value.add ?? 0) + 1
}
function duplicate(node) {
  if (!node?.parent) return
  const made = sdfScene.value.duplicateNode(node.id, true)
  if (made) select(made)
}
function remove(node) {
  if (!node?.parent) return
  const siblings = node.parent.children, at = siblings.indexOf(node)
  const next = siblings[at + 1] ?? siblings[at - 1] ?? node.parent
  sdfScene.value.removeNodeById(node.id)
  select(next)
}

const renaming = ref(null)
// what waits for the node menu to close, which would take the focus back from a rename's field
let pending = null
const later = (fn) => (pending = fn)
const afterMenu = () => {
  pending?.()
  pending = null
}
// the name as typed, apart from the row: a row drawn again mid-edit (its thumbnail, say) keeps it
const draft = ref("")
const rename = (node) => ((draft.value = node ? nameOf(node) : ""), (renaming.value = node?.id ?? null))
const focusInput = (el) => {
  if (el && document.activeElement !== el) {
    el.focus()
    el.select()
  }
}
function finishRename(node, event) {
  if (renaming.value !== node.id) return
  renaming.value = null
  const name = event.target.value.trim()
  if (name && name !== nameOf(node)) node.name = name
  restoreFocus()
}

// Ctrl G: the selection grouped in a combination picked from the Add menu's twin
const groupSelection = () => (state.value.group = (state.value.group ?? 0) + 1)

function onKey(event) {
  if (event.key.toLowerCase() === "g" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault()
    return groupSelection()
  }
  if (selectKey(event, state.value, sdfScene.value)) return
  const node = current(), at = rows.value.findIndex((r) => r.node === node)
  const step = (d) => rows.value[at + d] && select(rows.value[at + d].node)
  const key = event.key
  const actions = {
    ArrowDown: () => step(1),
    ArrowUp: () => step(-1),
    ArrowRight: () => (node.children.length && closed.has(node.id) ? toggle(node) : step(1)),
    ArrowLeft: () => (node.children.length && !closed.has(node.id) ? toggle(node) : node.parent && select(node.parent)),
    F2: () => rename(node),
    Delete: () => remove(node),
    x: () => !event.shiftKey && remove(node),
    D: () => event.shiftKey && duplicate(node),
    A: () => event.shiftKey && ((menuNode.value = null), openAdd()),
  }
  const action = actions[key.length === 1 && event.shiftKey ? key.toUpperCase() : key]
  if (!action || event.ctrlKey || event.metaKey || event.altKey) return
  event.preventDefault()
  action()
}

// drag as in Blender's Outliner: between rows reorders, onto a group parents into it; order matters (Subtract)
const dragged = ref(null)
const dropAt = ref(null)
const inside = (node, ancestor) => {
  for (let n = node; n; n = n.parent) if (n === ancestor) return true
  return false
}
function dragStart(event, node) {
  dragged.value = node
  event.dataTransfer.effectAllowed = "move"
  event.dataTransfer.setData("text/plain", String(node.id))
}
// the place a drop at height y over this row's box means: before or after it among its siblings, or into it as its last
// child
function placeOf(box, y, r) {
  const at = (y - box.top) / box.height
  const group = isCombine(r.node)
  if (group && (at > 0.25 && at < 0.75)) return "into"
  if (!r.node.parent) return group ? "into" : null
  return at < 0.5 ? "before" : "after"
}
// aims the dragged node at a row, true if it may drop there
function aimAt(r, box, y) {
  const node = dragged.value, place = node && placeOf(box, y, r)
  const parent = place === "into" ? r.node : r.node.parent
  if (!place || !node.parent || inside(r.node, node) || !isCombine(parent)) return !!(dropAt.value = null)
  dropAt.value = { id: r.node.id, place, node: r.node }
  return true
}
function dragOverRow(event, r) {
  if (aimAt(r, event.currentTarget.getBoundingClientRect(), event.clientY)) event.preventDefault()
}
function drop(event) {
  event.preventDefault()
  land()
}

// a touch screen has no drag and drop: a row's grip drags it by pointer events instead, scrolling near the list's edges
const coarse = matchMedia("(pointer: coarse)").matches
const EDGE = 48
function aimUnder(x, y) {
  const row = document.elementFromPoint(x, y)?.closest("[role=treeitem]")
  const r = row && rows.value.find((r) => r.node.id === Number(row.dataset.id))
  if (r) aimAt(r, row.getBoundingClientRect(), y)
  else dropAt.value = null
}
function gripDown(event, r) {
  event.preventDefault()
  const grip = event.currentTarget
  grip.setPointerCapture(event.pointerId)
  dragged.value = r.node
  let x = event.clientX, y = event.clientY, frame = 0
  const follow = (e) => {
    ;[x, y] = [e.clientX, e.clientY]
    aimUnder(x, y)
  }
  const scroll = () => {
    const box = list.value.getBoundingClientRect()
    const over = Math.min(0, y - box.top - EDGE) || Math.max(0, y - box.bottom + EDGE)
    if (over) {
      list.value.scrollTop += over * 0.25
      aimUnder(x, y)
    }
    frame = requestAnimationFrame(scroll)
  }
  const end = (e) => {
    cancelAnimationFrame(frame)
    for (const type of ["pointermove", "pointerup", "pointercancel"]) grip.removeEventListener(type, handlers[type])
    if (e.type === "pointerup") land()
    else dragged.value = dropAt.value = null
  }
  const handlers = { pointermove: follow, pointerup: end, pointercancel: end }
  for (const [type, fn] of Object.entries(handlers)) grip.addEventListener(type, fn)
  frame = requestAnimationFrame(scroll)
}

function land() {
  const node = dragged.value, at = dropAt.value
  dragged.value = dropAt.value = null
  if (!node || !at) return
  const parent = at.place === "into" ? at.node : at.node.parent
  let index = at.place === "into" ? parent.children.length : parent.children.indexOf(at.node) + (at.place === "after" ? 1 : 0)
  if (node.parent === parent && parent.children.indexOf(node) < index) index--
  closed.delete(parent.id)
  sdfScene.value.moveNode(node.id, parent.id, index)
  select(node)
}

// moving without a drag, which a touch screen lacks: among its siblings, or out beside its parent
const canShift = (node, step) => {
  const siblings = node?.parent?.children ?? []
  const to = siblings.indexOf(node) + step
  return siblings.includes(node) && to >= 0 && to < siblings.length
}
function shift(node, step) {
  if (!canShift(node, step)) return
  sdfScene.value.moveNode(node.id, node.parent.id, node.parent.children.indexOf(node) + step)
  select(node)
}
const canLift = (node) => isCombine(node?.parent?.parent)
function lift(node) {
  if (!canLift(node)) return
  const parent = node.parent, grand = parent.parent
  sdfScene.value.moveNode(node.id, grand.id, grand.children.indexOf(parent) + 1)
  select(node)
}

const COPIES = [
  { label: "Scene JSON at node", text: (n) => JSON.stringify(n.serialize(true), null, "  ") },
  { label: "Shadertoy (GLSL)", text: (n) => quickExport(n, "shadertoy", engine?.value) },
  { label: "compute.toys (WGSL)", text: (n) => quickExport(n, "computetoys", engine?.value) },
]
// (a node that cannot compile, as an empty combine, says so instead of copying)
function copy(c) {
  try {
    copyToClipboard(c.text(menuNode.value ?? current())).then(() => $q.notify({ message: `Copied ${c.label}` }), () => {})
  } catch (e) {
    $q.notify({ type: "negative", message: `Cannot export: ${e.message}` })
  }
}
</script>

<style scoped lang="scss">
.outliner {
  color: #e6e6e6;
  font-size: 12px;
  user-select: none;
}
.camera-row {
  height: 24px;
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  padding-right: 8px;
  cursor: pointer;
  border-bottom: 1px solid #333;
}
.camera-icon {
  color: #9bc7a4;
}
.outliner-head {
  height: 28px;
  padding: 0 6px 0 10px;
  color: #a8a8a8;
  border-bottom: 1px solid #3c3c3c;
}
.grip {
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  width: 36px;
  margin-right: -4px;
  color: #888;
  touch-action: none;
}
.row-item.dragging {
  opacity: 0.5;
}
.outliner-rows {
  overflow: auto;
  outline: none;
  padding: 2px 0;
}
.row-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding-right: 8px;
  cursor: default;
  &:nth-child(even) {
    background: rgba(255, 255, 255, 0.025);
  }
  &:hover {
    background: rgba(255, 255, 255, 0.06);
  }
  &.selected {
    background: rgba(241, 88, 0, 0.28);
  }
  &.active {
    background: rgba(255, 170, 64, 0.34);
  }
  &.drop-into {
    outline: 1px solid #6aa9ff;
    outline-offset: -1px;
  }
  &.drop-before::before,
  &.drop-after::after {
    content: "";
    position: absolute;
    left: var(--drop-indent, 24px);
    right: 4px;
    height: 2px;
    background: #6aa9ff;
    z-index: 1;
  }
  &.drop-before::before {
    top: -1px;
  }
  &.drop-after::after {
    bottom: -1px;
  }
}
.outliner-rows:focus-within .row-item.selected {
  background: rgba(241, 88, 0, 0.38);
}
.outliner-rows:focus-within .row-item.active {
  background: rgba(255, 170, 64, 0.46);
}
.guide {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.09);
  &.tinted {
    background: #6aa9ff;
    opacity: 0.75;
  }
}
.toggle {
  width: 16px;
  height: 16px;
  flex: none;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: #b8b8b8;
  cursor: pointer;
  .q-icon {
    font-size: 16px;
    transition: transform 0.12s;
  }
  .q-icon.open {
    transform: rotate(90deg);
  }
}
.type {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 15px;
  .mark {
    position: absolute;
    right: -5px;
    bottom: -5px;
    font: 700 10px/1 monospace;
  }
}
.thumb {
  width: 18px;
  height: 18px;
}
.name {
  min-width: 0;
  margin-left: 3px;
}
.modifier {
  flex: none;
  display: inline-flex;
  font-size: 12px;
  opacity: 0.9;
}
// an op's picture, at its own size
img.op {
  width: 18px;
  height: 18px;
}
.badge {
  flex: none;
  padding: 0 4px;
  border-radius: 3px;
  background: rgba(106, 169, 255, 0.14);
  color: #b9d4ff;
  font: 10px/16px ui-monospace, monospace;
}
.visibility {
  flex: none;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  background: none;
  color: #bbb;
  cursor: pointer;
}
.visibility.off {
  color: #666;
}
.row-item:has(.visibility.off) .name {
  opacity: 0.55;
}
.swatch {
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.5);
}
.rename {
  flex: 1;
  min-width: 0;
  height: 20px;
  margin-left: 3px;
  padding: 0 4px;
  border: 1px solid #4772b3;
  border-radius: 3px;
  background: #1d1d1d;
  color: #fff;
  font: inherit;
  outline: none;
}
@media (pointer: coarse) {
  .row-item {
    height: 38px;
    font-size: 14px;
  }
  .toggle {
    width: 28px;
    height: 32px;
  }
  .type {
    font-size: 18px;
  }
}
</style>
