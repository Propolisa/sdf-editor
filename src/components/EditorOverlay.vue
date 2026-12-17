<template>
  <div class="shell absolute-full" :class="{ narrow, bare: !showHeader && !narrow }">
  <header v-show="showHeader || narrow" class="shell-bar">
     <q-bar v-if="narrow" class="fit narrow-bar" data-narrow-bar>
      <q-btn flat aria-label="Menu"><Menu :size="20" />
        <q-menu>
          <FileMenu>
            <q-separator />
            <q-item v-close-popup clickable @click="openSettings"><q-item-section avatar><Settings :size="16" /></q-item-section><q-item-section>Settings</q-item-section></q-item>
            <q-item v-close-popup clickable @click="showCheatSheet = true"><q-item-section avatar><CircleHelp :size="16" /></q-item-section><q-item-section>Help</q-item-section></q-item>
          </FileMenu>
        </q-menu>
      </q-btn>
      <StorageStatus compact />
      <q-space />
      <template v-if="sheet.open">
        <q-btn flat aria-label="Undo" @click="viewport.undo()"><Undo2 :size="20" /></q-btn>
        <q-btn flat aria-label="Redo" @click="viewport.redo()"><Redo2 :size="20" /></q-btn>
      </template>
      <q-btn flat aria-label="Scene" :class="{ on: sheet.open && sheet.tab === 'tree' }" @click="showSheet('tree')"><ListTree :size="20" /></q-btn>
      <q-btn flat aria-label="Properties" :class="{ on: sheet.open && sheet.tab === 'props' }" @click="showSheet('props')"><SlidersHorizontal :size="20" /></q-btn>
    </q-bar>
     <q-bar v-else class="fit" >
      <div class="q-px-xs text-weight-medium">SDF Editor</div>
      <q-btn flat dense no-caps label="File" class="q-ml-sm" data-file>
        <q-menu>
          <FileMenu>
            <q-separator />
            <q-item v-close-popup clickable @click="openSettings"><q-item-section avatar><Settings :size="16" /></q-item-section><q-item-section>{{ showSettings ? "Hide settings" : "Settings" }}</q-item-section></q-item>
            <q-item v-close-popup clickable @click="showCheatSheet = true"><q-item-section avatar><CircleHelp :size="16" /></q-item-section><q-item-section>Help</q-item-section></q-item>
          </FileMenu>
        </q-menu>
      </q-btn>


      <q-space />

      <q-btn v-for="t in PANE_TOGGLES" :key="t.pane" flat dense :aria-label="t.label" :class="{ on: pane(t.pane) }" @click="togglePane(t.pane)"><component :is="t.icon" :size="16" /><q-tooltip>{{ t.label }}</q-tooltip></q-btn>
      <StorageStatus />
      <div class="q-px-sm">{{ formattedTime }}</div>

    </q-bar>
  </header>
  <div class="shell-body">
  <q-splitter
    before-class="sdfe-do-not-overflow"
    after-class="se_column"
    class="fill"
    :class="{ 'sheet-mode': narrow, 'right-hidden': !showSide && !narrow }"
    :horizontal="portrait"
    v-model="splitWidth"
  >
    <template #before>
     <SidePane :open="showSettings && !narrow" storage-key="settings-pane-width">
      <template #pane><GlobalSettingsPane v-if="!narrow" /></template>
      <CheatSheetOverlay v-model="showCheatSheet" />
      <ExportDialog :node="ui.exporting ? sdf_scene.root : null" @close="ui.exporting = false" />
      <!-- kept mounted: the tree and properties teleport into it as the view turns narrow, in the same update -->
      <div v-show="narrow">
        <MobileSheet v-model:open="sheet.open" v-model:tab="sheet.tab">
          <template v-if="narrow" #settings><GlobalSettingsPane /></template>
        </MobileSheet>
      </div>

      <slot />
      <ViewportToolbar v-if="narrow && !sheet.open" />
     </SidePane>
    </template>
    <template #after v-if="sdf_scene">
      <q-splitter
        before-class="se_panel"
        after-class="se_panel"
        id="splitter_view"
        v-model="splitPanelHeight"
         :horizontal="!portrait"
        :limits="[20, 80]"
      >
        <template #before>
          <Teleport defer to="#sheet-tree" :disabled="!narrow">
          <SceneOutliner :root="sdf_scene.root" />
          </Teleport>
        </template>

        <template #after>
          <Teleport defer to="#sheet-props" :disabled="!narrow">
          <div class="column no-wrap" style="height: 100%">
          <NodePreview />
          <div class="prop-container" :class="{ stacked: narrow }" style="min-height: 0">
            <q-tabs dark :vertical="!narrow" dense inline-label no-caps class="icon-tabs" v-model="activeTab">
              <q-tab v-for="t in PROPERTY_TABS" :key="t.name" :name="t.name" :icon="t.icon" :label="narrow ? t.label : undefined">
                <q-tooltip v-if="!narrow" anchor="center right" self="center left">{{ t.label }}</q-tooltip>
              </q-tab>
            </q-tabs>

            <q-tab-panels
              dark
              vertical
              class="bg-transparent tab-content"
              v-model="activeTab"
            >
              <q-tab-panel name="object">
                <q-form dense dark v-if="selected">
                  <!-- Basic fields -->
                  <q-input
                    dense
                    dark
                    v-model="selected.name"
                    label="Name"
                    class="q-mb-sm"
                  />
                  <div class="text-subtitle2 q-mb-sm">{{ selected.def?.title ?? selected.op }}</div>
                  <property-field
                    v-for="(val, key) in selected.args"
                    :key="key"
                    v-model="selected.args[key]"
                    :op="selected.op"
                    :name="key"
                    :type="selected.def?.args?.[key]"
                  />
                </q-form>
                <div v-else class="hint">{{ narrow ? "Tap" : "Click" }} a shape in the view, or a row in the Scene list, to edit it here.</div>
              </q-tab-panel>

              <q-tab-panel name="material">
                <div v-if="selected?.material?.r !== undefined">
                  <MaterialPanel :material="selected.material" />
                </div>
                <div v-else class="hint">{{ selected ? "A combine takes its children's colours." : "Select a shape to colour it." }}</div>
              </q-tab-panel>

              <q-tab-panel v-if="selected && selected.modifiers" key="selected.id" name="modifiers">
                <q-btn dense flat no-caps size="sm" icon="mdi-plus" label="Add Modifier" style="pointer-events: auto" @click="state.modify = (state.modify ?? 0) + 1" />
                <template v-if="selected?.modifiers?.length">
                  <div
                    v-for="(m, i) in selected.modifiers"
                    :key="m.id ?? i"
                    class="modifier-item q-mb-sm q-pa-sm bg-grey-8 rounded"
                    :class="{ 'drop-here': dropAt === i }"
                    :style="{ borderLeft: `3px solid ${kindColour(m.op)}` }"
                    @dragover.prevent="dropAt = i"
                    @dragleave="dropAt === i && (dropAt = null)"
                    @drop.prevent="dropModifier(i)"
                  >
                    <!-- dragged by its header to reorder the stack, as Blender's -->
                    <div class="modifier-head" draggable="true" @dragstart="(e) => ((movingModifier = i), e.dataTransfer.setData('text/plain', ''))" @dragend="movingModifier = dropAt = null">
                      <GripVertical :size="14" class="grip" />
                      <img class="modifier-icon" v-bind="opIcon(m.op, true)" alt="" draggable="false" />
                      <span class="modifier-title" :class="{ muted: m.hidden?.viewport }">{{ m.def?.title ?? m.op }}</span>
                      <button v-for="v in VISIBILITY" :key="v.kind" type="button" class="visibility" :class="{ off: m.hidden?.[v.kind] }" :aria-label="v.label" :aria-pressed="!m.hidden?.[v.kind]" @click.stop="m.setHidden(v.kind, !m.hidden?.[v.kind])">
                        <component :is="m.hidden?.[v.kind] ? v.off : v.on" :size="14" /><q-tooltip>{{ v.label }}</q-tooltip>
                      </button>
                      <button type="button" class="visibility" aria-label="Remove" @click.stop="selected.removeModifier(i)"><Trash2 :size="14" /><q-tooltip>Remove</q-tooltip></button>
                    </div>

                    <property-field
                      v-for="(val, key) in m.args"
                      :key="key"
                      v-model="m.args[key]"
                      :op="m.op"
                      :name="key"
                      :type="m.def?.args?.[key]"
                    />
                  </div>
                </template>
                <template v-else> No modifiers </template>
              </q-tab-panel>
            </q-tab-panels>
          </div>
          </div>
          </Teleport>
        </template>
      </q-splitter>
    </template>
  </q-splitter>
  </div>
  </div>
</template>

<script>
import SD_LIB from "src/lib/sd-lib"
import { ref, computed, watch as vueWatch, markRaw } from "vue" // only if you still need watch in setup of other comps
import SceneOutliner from "./SceneOutliner.vue"
import PropertyField from "./PropertyField.vue"
import CheatSheetOverlay from "./CheatSheetOverlay.vue"
import GlobalSettingsPane from "./GlobalSettings.vue"
import SidePane from "./SidePane.vue"
import MobileSheet from "./MobileSheet.vue"
import FileMenu from "./storage/FileMenu.vue"
import ViewportToolbar from "./ViewportToolbar.vue"
import { KINDS, opIcon } from "src/lib/op-icons.js"
import { OPS } from "src/sdf/gen/table.js"
import { Menu, Settings, CircleHelp, ListTree, SlidersHorizontal, Undo2, Redo2, PanelLeft, PanelRight, Maximize2, Monitor, MonitorOff, Camera, CameraOff, GripVertical, Trash2 } from "lucide-vue-next"
import StorageStatus from "./storage/StorageStatus.vue"
import { storage, ui } from "src/stores/scenes"
import ExportDialog from "./ExportDialog.vue"
import NodePreview from "./NodePreview.vue"
import MaterialPanel from "./MaterialPanel.vue"
import { useScreenOrientation, useMediaQuery } from "@vueuse/core"
import { useIntervalFn } from 'src/composables/useIntervalFn.js'

export default {
  name: "EditorOverlay",
  components: {
    MobileSheet,
    FileMenu,
    ViewportToolbar,
    Menu,
    Settings,
    CircleHelp,
    ListTree,
    SlidersHorizontal,
    Undo2,
    Redo2,
    GripVertical,
    Trash2,
    StorageStatus,
    SceneOutliner,
    PropertyField,
    CheatSheetOverlay,
    GlobalSettingsPane,
    SidePane,
    NodePreview,
    MaterialPanel,
    ExportDialog
  },

  inject: ["sdf_scene", "adapter", "state", "viewport"],
  setup() {
    const { orientation } = useScreenOrientation()
    const time = ref(new Date())
    useIntervalFn(() => {
      time.value = new Date()
    }, 60000)

    const formattedTime = computed(() => {
      const d = time.value
      const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
      const dayName = days[d.getDay()]
      const day = String(d.getDate()).padStart(2, '0')
      const hh = String(d.getHours()).padStart(2, '0')
      const mm = String(d.getMinutes()).padStart(2, '0')
      return `${dayName} ${day}, ${hh}:${mm}`
    })
    // a phone or a small tablet: the viewport full screen, the panels in a sheet
    const narrow = useMediaQuery("(max-width: 900px)")
    const portrait = computed(() => orientation.value?.startsWith("portrait") ?? false)
    return { time, orientation, portrait, narrow, formattedTime, ui }
  },

  
  
  data() {
    return {
      PROPERTY_TABS: [
        { name: "object", icon: "mdi-cube-outline", label: "Node" },
        { name: "material", icon: "mdi-palette-outline", label: "Material" },
        { name: "modifiers", icon: "mdi-wrench-outline", label: "Modifiers" },
      ],

      // splitters
      splitWidth: 70,
      splitPanelHeight: 35,

      // props panel
      activeTab: "object",

      // drag/drop
      draggingId: null,

      // FAB state
      fabPos: [18, 18],
      draggingFab: false,

      // the settings pane, kept open or closed across visits
      showSettings: storage.prefs.get("settings-pane-open", localStorage.getItem("settings-pane-open") !== "false"),
      // the right side (tree, preview, properties) and the header, as the settings, Blender's N and Ctrl Alt Space
      showSide: storage.prefs.get("side-pane-open", true),
      showHeader: storage.prefs.get("header-open", true),
      // the modifier being dragged and the one it would drop on
      movingModifier: null,
      dropAt: null,
      // a modifier's toggles, as Blender's: shown in the viewport, shown when Rendered
      VISIBILITY: [
        { kind: "viewport", label: "Show in viewport", on: markRaw(Monitor), off: markRaw(MonitorOff) },
        { kind: "render", label: "Show when Rendered", on: markRaw(Camera), off: markRaw(CameraOff) },
      ],
      PANE_TOGGLES: [
        { pane: "left", label: "Settings (T)", icon: markRaw(PanelLeft) },
        { pane: "right", label: "Scene and properties (N)", icon: markRaw(PanelRight) },
        { pane: "both", label: "Viewport only (Ctrl Space); Ctrl Alt Space hides this bar too", icon: markRaw(Maximize2) },
      ],
      showCheatSheet: false,
      // the narrow layout's sheet: open, and which panel it shows
      sheet: { open: false, tab: "tree" }
    }
  },

  watch: {
    showSettings(open) {
      storage.prefs.set("settings-pane-open", open)
    },
    showSide(open) {
      storage.prefs.set("side-pane-open", open)
    },
    showHeader(open) {
      storage.prefs.set("header-open", open)
    },
    "sheet.open"() {
      this.coverViewport()
    },
    narrow() {
      this.coverViewport()
    },
    orientation(n,o){debugger},
  },

  computed: {
    // the selected node as the scene holds it now: an undo replaces the tree, and a kept node would be a stale copy
    selected() {
      return this.sdf_scene?.findNodeById(this.state.selected_shape_id) ?? null
    },
  },

  provide() {
    return {
      draggingId: () => this.draggingId,
      startDrag: this.startDrag,
      validateDrop: this.validateDrop,
      doMove: this.doMove,
      doSelect: this.doSelect
    }
  },

  mounted() {
    window.addEventListener("keydown", this.paneKey)
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.paneKey)
  },

  methods: {
    opIcon,
    dropModifier(to) {
      if (this.movingModifier !== null) this.selected.moveModifier(this.movingModifier, to)
      this.movingModifier = this.dropAt = null
    },
    // a modifier's kind's hue, as the Scene list and Add menu colour it
    kindColour: (op) => KINDS[OPS[op]?.kind]?.color ?? "#888",
    pane(which) {
      return { left: this.showSettings, right: this.showSide, both: !this.showSettings && !this.showSide }[which]
    },
    // as Blender: T the settings, N the right side, Ctrl Space the viewport alone, Ctrl Alt Space with no header too
    togglePane(which, header = false) {
      if (which === "left") this.showSettings = !this.showSettings
      else if (which === "right") this.showSide = !this.showSide
      else {
        const show = header ? !this.showHeader : this.pane("both")
        this.showSettings = this.showSide = show
        if (header || show) this.showHeader = show
      }
    },
    paneKey(event) {
      if (this.narrow || event.target.closest?.("input, textarea, [contenteditable]")) return
      const key = event.key.toLowerCase(), ctrl = event.ctrlKey || event.metaKey
      const which = ctrl && key === " " ? "both" : !ctrl && !event.altKey && !event.shiftKey && { t: "left", n: "right" }[key]
      if (!which) return
      event.preventDefault()
      this.togglePane(which, which === "both" && event.altKey)
    },
    showSheet(tab) {
      this.sheet = { open: !(this.sheet.open && this.sheet.tab === tab), tab }
    },
    // the open sheet, which covers the viewport's foot, so the view frames above it
    coverViewport() {
      this.$nextTick(() => {
        const sheet = this.narrow && this.sheet.open && document.querySelector("[data-mobile-sheet]")
        this.viewport.sheet = sheet ? markRaw(sheet) : null
      })
    },
    // the settings: a sheet on a phone, the side pane otherwise
    openSettings() {
      if (this.narrow) this.showSheet("settings")
      else this.showSettings = !this.showSettings
    },
    
    // —— Modifiers & tree ops ——

    findById(id, node = this.sdf_scene.root) {
      if (node.id === id) return node
      for (const c of node.children || []) {
        const found = this.findById(id, c)
        if (found) return found
      }
      return null
    },

    isGroupOp(opName) {
      return Object.prototype.hasOwnProperty.call(SD_LIB.BOOLEAN_OPS, opName)
    },

    validateDrop(targetId) {
      const dest = this.findById(targetId)
      return dest && this.isGroupOp(dest.op)
    },

    startDrag(id) {
      this.draggingId = id
    },

    doMove(targetId) {
      const src = this.draggingId
      if (!src || src === targetId) {
        this.draggingId = null
        return
      }
      // find origin + parent
      const findWithParent = (cur, id, parent = null) => {
        if (cur.id === id) return { node: cur, parent }
        for (const c of cur.children || []) {
          const res = findWithParent(c, id, cur)
          if (res) return res
        }
      }
      const origin = findWithParent(this.sdf_scene.root, src)
      const dest = this.findById(targetId)
      if (!origin?.parent || !dest) {
        this.draggingId = null
        return
      }
      const siblings = origin.parent.children
      siblings.splice(
        siblings.findIndex((n) => n.id === src),
        1
      )
      dest.children = dest.children || []
      dest.children.push(origin.node)
      this.draggingId = null
    },

    doSelect(node) {
      this.state.selected_shape_id = node.id
    },

    addNode(parentId, opName) {
      const parent = this.findById(parentId)
      if (!parent) return console.warn("Parent not found:", parentId)
      const cfg = this.makeConfigFromLib(opName)
      parent.children = parent.children || []
      parent.addChild(cfg)
    }
  }

}
</script>

<style scoped lang="scss">
.shell {
  display: flex;
  flex-direction: column;
  background: var(--ui-bg);
}
.shell-bar {
  flex: none;
  height: 32px;
}
.narrow .shell-bar {
  height: 48px;
}
.shell-bar .q-bar {
  background: transparent;
}
.right-hidden > :deep(.q-splitter__before) {
  width: 100% !important;
  height: 100% !important;
}
.right-hidden > :deep(.q-splitter__separator),
.right-hidden > :deep(.q-splitter__after) {
  display: none;
}
.modifier-head {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
  cursor: grab;
}
.grip {
  flex: none;
  color: #888;
}
.modifier-icon {
  flex: none;
  width: 18px;
  height: 18px;
}
.modifier-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.drop-here {
  outline: 1px solid #4772b3;
}
.visibility {
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  background: none;
  color: #ccc;
  cursor: pointer;
  vertical-align: middle;
}
.visibility.off {
  color: #666;
}
.muted {
  opacity: 0.55;
}
.bare .shell-body > .q-splitter {
  top: var(--ui-gap);
}
.shell-bar .on {
  color: #8ab4ff;
}
.shell-body {
  position: relative;
  flex: 1;
  min-height: 0;
}
// the panels fill what the bar leaves, a gap from the window's edges
.shell-body > .q-splitter {
  position: absolute;
  inset: 0 var(--ui-gap) var(--ui-gap);
}
.narrow .shell-body > .q-splitter {
  inset: 0;
}
.narrow-bar {
  padding: 0 4px;
}
.narrow-bar .q-btn {
  min-width: 44px;
  min-height: 44px;
}
.narrow-bar .q-btn.on {
  color: var(--q-primary);
}
.sheet-mode > :deep(.q-splitter__before) {
  width: 100% !important;
  height: 100% !important;
}
.sheet-mode > :deep(.q-splitter__separator),
.sheet-mode > :deep(.q-splitter__after) {
  display: none;
}
</style>
