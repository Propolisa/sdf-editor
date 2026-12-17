<template>
  <Teleport to="body">
  <div v-if="open" class="add-menu" :style="placed" data-add-menu @pointerdown.stop @keydown.stop="onKey">
    <div class="head">
      <span class="title">{{ title }}</span>
      <q-input ref="search" v-model="needle" dense dark borderless placeholder="Search" class="search">
        <template #prepend><q-icon name="mdi-magnify" size="xs" /></template>
      </q-input>
    </div>
    <div class="groups">
      <div class="tiles">
          <button v-for="o in shown" :key="o.value" class="tile" :class="{ first: o === firstOp }" :title="o.title" :data-add-op="o.value" @click="pick(o)" @pointerenter="preview(o)" @pointerleave="preview(null)">
            <img v-bind="opIcon(o.value)" alt="" loading="lazy" draggable="false" />
            <span>{{ o.title }}</span>
          </button>
      </div>
      <div v-if="!shown.length" class="none">No results</div>
    </div>
  </div>
  </Teleport>
</template>

<script setup>
// Blender's Add menu on Shift A in the viewport, at the pointer: every shape as a tile with its picture (drawn ahead of
// time by scripts/shape-icons.mjs from the Library scene), narrowed as you type. A shape goes into the selected
// combination, else beside the selected node. On Ctrl G the same menu offers the combinations to group the selection in,
// the view showing the grouped scene while a tile is under the pointer.
import { computed, inject, markRaw, nextTick, onBeforeUnmount, ref, watch } from "vue"
import SD_LIB from "src/lib/sd-lib"
import { OPS } from "src/sdf/gen/table.js"
import { selectOnly } from "src/lib/selection.js"
import { opIcon } from "src/lib/op-icons.js"
import { group, groupable, groupedTree } from "src/lib/group.js"

const props = defineProps({ request: { type: Number, default: 0 }, grouping: { type: Number, default: 0 } })
const sdf = inject("sdf_scene")
const state = inject("state")
// the library's title, or the op's name in words where the title is a description
const titled = (op, def) => (def.title && !def.title.includes(":") ? def.title : op.replace(/^(sd|op|ud)/, "").replace(/([a-z])([A-Z0-9])/g, "$1 $2"))
const WIDTH = 560
const HEIGHT = 480

// the shapes the engine runs
const tilesOf = (category, kind) =>
  Object.entries(SD_LIB.$categories[category])
    .filter(([value]) => OPS[value]?.kind === kind)
    .map(([value, def]) => ({ value, title: titled(value, def) }))
    // a title two ops share gives way to their names
    .map((o, _, all) => (all.filter((p) => p.title === o.title).length > 1 ? { ...o, title: titled(o.value, {}) } : o))
const shapes = tilesOf("DISTANCE_FUNCTIONS", "shape")
const combinations = tilesOf("BOOLEAN_OPS", "combine")

const open = ref(false)
// the nodes Ctrl G groups, or null while adding
const grouped = ref(null)
const needle = ref("")
const search = ref(null)
const at = ref({ x: 0, y: 0 })
const pointer = { x: 0, y: 0 }

const selected = () => sdf.value?.findNodeById(state.value.selected_shape_id) ?? null
const target = () => {
  const node = selected() ?? sdf.value?.root
  return OPS[node?.op]?.kind === "combine" ? node : node?.parent ?? sdf.value?.root
}
const shown = computed(() => {
  const n = needle.value?.toLowerCase() ?? ""
  return (grouped.value ? combinations : shapes).filter((o) => !n || o.title.toLowerCase().includes(n) || o.value.toLowerCase().includes(n))
})
const title = computed(() => (grouped.value ? `Group ${grouped.value.length === 1 ? grouped.value[0].name || "the node" : `${grouped.value.length} nodes`} in` : `Add to ${target()?.name || "the scene"}`))
const firstOp = computed(() => (needle.value ? shown.value[0] : null))
// at the pointer, kept within the window
const placed = computed(() => ({
  left: `${Math.max(8, Math.min(at.value.x - 40, innerWidth - WIDTH - 8))}px`,
  top: `${Math.max(8, Math.min(at.value.y - 40, innerHeight - HEIGHT - 8))}px`,
}))

function pick(o) {
  const nodes = grouped.value
  close()
  const made = nodes ? group(sdf.value, nodes, o.value) : sdf.value.addNode(target().id, o.value)
  if (made) selectOnly(state.value, made.id)
}
function preview(o) {
  // (raw: an overlay on the scene's nodes, which Vue must not wrap)
  state.value.preview_tree = o && grouped.value ? markRaw(groupedTree(sdf.value, grouped.value, o.value)) : null
}
function close() {
  preview(null)
  open.value = false
  grouped.value = null
  needle.value = ""
}
function onKey(e) {
  if (e.key === "Escape") close()
  else if (e.key === "Enter" && firstOp.value) pick(firstOp.value)
}

const onMove = (e) => ((pointer.x = e.clientX), (pointer.y = e.clientY))
const onDown = (e) => open.value && !e.target.closest?.("[data-add-menu]") && close()
function show(nodes) {
  at.value = { ...pointer }
  grouped.value = nodes
  open.value = true
  nextTick(() => search.value?.focus())
}
watch(() => props.request, () => show(null))
watch(
  () => props.grouping,
  () => {
    const nodes = groupable(state.value, sdf.value)
    if (nodes.length) show(nodes)
  },
)
window.addEventListener("pointermove", onMove, true)
window.addEventListener("pointerdown", onDown, true)
onBeforeUnmount(() => {
  window.removeEventListener("pointermove", onMove, true)
  window.removeEventListener("pointerdown", onDown, true)
})
</script>

<style scoped>
.add-menu {
  position: fixed;
  z-index: 3000;
  width: 560px;
  max-width: calc(100vw - 16px);
  max-height: min(480px, calc(100vh - 16px));
  display: flex;
  flex-direction: column;
  background: var(--ui-panel);
  border-radius: var(--ui-radius);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.5);
  color: #ddd;
  font-size: 12px;
}
.head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.title {
  font-weight: 600;
  white-space: nowrap;
}
.search {
  flex: 1;
}
.groups {
  overflow-y: auto;
  padding: 8px;
}
.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  gap: 4px;
}
.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 4px;
  border: 0;
  border-radius: var(--ui-radius-inner);
  background: var(--ui-section);
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.tile:hover,
.tile.first {
  background: #3a4a66;
}
.tile img {
  width: 48px;
  height: 48px;
}
.tile span {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.none {
  padding: 12px;
  color: #888;
}
</style>
