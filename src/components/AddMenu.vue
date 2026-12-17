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
      <template v-for="g in sections" :key="g.title">
      <div v-if="g.title" class="section">{{ g.title }}</div>
      <div class="tiles">
          <button v-for="o in g.ops" :key="o.value" class="tile" :class="{ first: o === firstOp }" :title="o.title" :data-add-op="o.value" @click="pick(o)" @pointerenter="preview(o)" @pointerleave="preview(null)">
            <img v-bind="opIcon(o.value)" alt="" loading="lazy" draggable="false" />
            <span>{{ o.title }}</span>
          </button>
      </div>
      </template>
      <div v-if="!shown.length" class="none">No results</div>
    </div>
  </div>
  </Teleport>
</template>

<script setup>
// Blender's Add menu on Shift A in the viewport, at the pointer: every shape as a tile with its picture (drawn ahead of
// time by scripts/shape-icons.mjs from the Library scene), narrowed as you type. A shape goes into the selected
// combination, else beside the selected node. On Ctrl G the same menu offers the combinations to group the selection in,
// the view showing the grouped scene while a tile is under the pointer. Add Modifier offers the warps and modifiers for
// the selection, shown the same way.
import { computed, inject, markRaw, nextTick, onBeforeUnmount, ref, watch } from "vue"
import SD_LIB from "src/lib/sd-lib"
import { OPS } from "src/sdf/gen/table.js"
import { selectOnly } from "src/lib/selection.js"
import { opIcon } from "src/lib/op-icons.js"
import { B_OPS } from "src/lib/b-lib.js"
import { useQuasar } from "quasar"
import { group, groupable, groupedTree, modifiedTree } from "src/lib/group.js"

const props = defineProps({ request: { type: Number, default: 0 }, grouping: { type: Number, default: 0 }, modifying: { type: Number, default: 0 } })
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
// B_LIB's: Babylon's meshes, models and lights
const babylon = Object.entries(B_OPS).map(([value, def]) => ({ value, title: def.title, babylon: true }))
const $q = useQuasar()
const combinations = tilesOf("BOOLEAN_OPS", "combine")
// the warps and modifiers, but the ones that place a node, which G, R and S own
const PLACING = /^op(Translate|9?0?Rotate|Scale$|Transform|Affine)/
const modifiers = ["POSITIONING_OPS", "DISPLACEMENT_OPS", "PRIMITIVE_OPS"]
  .flatMap((category) => [...tilesOf(category, "warp"), ...tilesOf(category, "modify")])
  .filter((o) => !PLACING.test(o.value))

const open = ref(false)
// the nodes Ctrl G groups or a modifier goes on, and which of the two; none while adding
const grouped = ref(null)
const mode = ref("add")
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
  return { add: [...shapes, ...babylon], group: combinations, modify: modifiers }[mode.value].filter((o) => !n || o.title.toLowerCase().includes(n) || o.value.toLowerCase().includes(n))
})
const named = (nodes) => (nodes.length === 1 ? nodes[0].name || "the node" : `${nodes.length} nodes`)
const title = computed(() => ({ add: () => `Add to ${target()?.name || "the scene"}`, group: () => `Group ${named(grouped.value)} in`, modify: () => `Add a modifier to ${named(grouped.value)}` })[mode.value]())
// the shown tiles in sections: SDF shapes, then Babylon's
const sections = computed(() => [
  { title: mode.value === "add" ? "SDF" : "", ops: shown.value.filter((o) => !o.babylon) },
  { title: "Babylon", ops: shown.value.filter((o) => o.babylon) },
].filter((g) => g.ops.length))
const firstOp = computed(() => (needle.value ? shown.value[0] : null))
// at the pointer, kept within the window
const placed = computed(() => ({
  left: `${Math.max(8, Math.min(at.value.x - 40, innerWidth - WIDTH - 8))}px`,
  top: `${Math.max(8, Math.min(at.value.y - 40, innerHeight - HEIGHT - 8))}px`,
}))

function pick(o) {
  const nodes = grouped.value, was = mode.value
  close()
  if (was === "modify") return nodes.forEach((node) => node.addModifier(o.value))
  const parent = target()
  const add = (args) => {
    const made = was === "group" ? group(sdf.value, nodes, o.value) : sdf.value.addNode(parent.id, o.value)
    if (made && args) Object.assign(made.args, args)
    if (made) selectOnly(state.value, made.id)
  }
  // a model is kept by its URL
  if (o.value === "bjsGltf")
    return $q.dialog({ title: "glTF model", message: "The .glb or .gltf file's URL", prompt: { model: "", type: "url" }, cancel: true, dark: true }).onOk((url) => url && add({ url }))
  add()
}
function preview(o) {
  // (raw: an overlay on the scene's nodes, which Vue must not wrap)
  const tree = { group: groupedTree, modify: modifiedTree }[mode.value]
  state.value.preview_tree = o && tree ? markRaw(tree(sdf.value, grouped.value, o.value)) : null
}
function close() {
  preview(null)
  open.value = false
  grouped.value = null
  mode.value = "add"
  needle.value = ""
}
function onKey(e) {
  if (e.key === "Escape") close()
  else if (e.key === "Enter" && firstOp.value) pick(firstOp.value)
}

const onMove = (e) => ((pointer.x = e.clientX), (pointer.y = e.clientY))
const onDown = (e) => open.value && !e.target.closest?.("[data-add-menu]") && close()
function show(nodes, as = "add") {
  at.value = { ...pointer }
  grouped.value = nodes
  mode.value = as
  open.value = true
  nextTick(() => search.value?.focus())
}
watch(() => props.request, () => show(null))
watch(
  () => props.grouping,
  () => {
    const nodes = groupable(state.value, sdf.value)
    if (nodes.length) show(nodes, "group")
  },
)
watch(
  () => props.modifying,
  () => {
    const nodes = groupable(state.value, sdf.value)
    if (nodes.length) show(nodes, "modify")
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
.section {
  margin: 8px 2px 4px;
  font-size: 11px;
  color: #999;
}
.section:first-child {
  margin-top: 0;
}
.none {
  padding: 12px;
  color: #888;
}
</style>
