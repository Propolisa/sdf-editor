<template>
  <!-- wide: Blender's window, the 3D Viewports drawn on one canvas under its areas -->
  <Window v-if="!narrow" class="shell absolute-full">
    <template #topbar-start>
      <div class="q-px-xs text-weight-medium">SDF Editor</div>
      <q-btn flat dense no-caps label="File" class="q-ml-sm" data-file>
        <q-menu>
          <FileMenu>
            <q-separator />
            <q-item v-close-popup clickable @click="showCheatSheet = true"><q-item-section avatar><CircleHelp :size="16" /></q-item-section><q-item-section>Help</q-item-section></q-item>
          </FileMenu>
        </q-menu>
      </q-btn>
    </template>
    <template #topbar-end><StorageStatus /></template>
    <template #screen-underlay><slot name="canvas" /></template>
    <template #statusbar><span>{{ formattedTime }}</span></template>
  </Window>
  <!-- narrow: the viewport full screen, the panels in a sheet -->
  <div v-else class="shell absolute-full narrow">
    <header class="shell-bar">
      <q-bar class="fit narrow-bar" data-narrow-bar>
        <q-btn flat aria-label="Menu"><MenuIcon :size="20" />
          <q-menu>
            <FileMenu>
              <q-separator />
              <q-item v-close-popup clickable @click="showSheet('settings')"><q-item-section avatar><Settings :size="16" /></q-item-section><q-item-section>Settings</q-item-section></q-item>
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
    </header>
    <div class="shell-body">
      <slot name="canvas" />
      <MobileSheet v-model:open="sheet.open" v-model:tab="sheet.tab">
        <template #settings><GlobalSettingsPane /></template>
      </MobileSheet>
      <Teleport v-if="sdf_scene" defer to="#sheet-tree"><SceneOutliner :root="sdf_scene.root" /></Teleport>
      <Teleport v-if="sdf_scene" defer to="#sheet-props"><PropertiesEditor narrow /></Teleport>
      <ViewportToolbar v-if="!sheet.open" />
    </div>
  </div>
  <slot />
  <CheatSheetOverlay v-model="showCheatSheet" />
  <ExportDialog v-if="sdf_scene" :node="ui.exporting ? sdf_scene.root : null" @close="ui.exporting = false" />
</template>

<script>
// The editor's shell. Wide, Blender's window (@propolisa/blender-ui): the workspace's areas over one canvas, which every
// 3D Viewport draws on. Narrow, the viewport full screen and the panels in a sheet. The default slot holds what lies
// over both, the canvas slot the canvas.
import SD_LIB from "src/lib/sd-lib"
import { ref, computed, markRaw } from "vue"
import { Window } from "@propolisa/blender-ui"
import SceneOutliner from "./SceneOutliner.vue"
import PropertiesEditor from "./PropertiesEditor.vue"
import CheatSheetOverlay from "./CheatSheetOverlay.vue"
import GlobalSettingsPane from "./GlobalSettings.vue"
import MobileSheet from "./MobileSheet.vue"
import FileMenu from "./storage/FileMenu.vue"
import ViewportToolbar from "./ViewportToolbar.vue"
import { Menu as MenuIcon, Settings, CircleHelp, ListTree, SlidersHorizontal, Undo2, Redo2 } from "lucide-vue-next"
import StorageStatus from "./storage/StorageStatus.vue"
import { ui } from "src/stores/scenes"
import ExportDialog from "./ExportDialog.vue"
import { useMediaQuery } from "@vueuse/core"
import { useIntervalFn } from "src/composables/useIntervalFn.js"

export default {
  name: "EditorOverlay",
  components: { Window, MobileSheet, FileMenu, ViewportToolbar, MenuIcon, Settings, CircleHelp, ListTree, SlidersHorizontal, Undo2, Redo2, StorageStatus, SceneOutliner, PropertiesEditor, CheatSheetOverlay, GlobalSettingsPane, ExportDialog },
  inject: ["sdf_scene", "adapter", "state", "viewport"],
  setup() {
    const time = ref(new Date())
    useIntervalFn(() => (time.value = new Date()), 60000)
    const formattedTime = computed(() => {
      const d = time.value
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      return `${days[d.getDay()]} ${String(d.getDate()).padStart(2, "0")}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
    })
    // a phone or a small tablet: the viewport full screen, the panels in a sheet
    const narrow = useMediaQuery("(max-width: 900px)")
    return { narrow, formattedTime, ui }
  },
  data: () => ({
    draggingId: null,
    showCheatSheet: false,
    // the narrow layout's sheet: open, and which panel it shows
    sheet: { open: false, tab: "tree" },
  }),
  watch: {
    "sheet.open"() {
      this.coverViewport()
    },
    narrow() {
      this.coverViewport()
    },
  },
  provide() {
    return {
      draggingId: () => this.draggingId,
      startDrag: this.startDrag,
      validateDrop: this.validateDrop,
      doMove: this.doMove,
      doSelect: this.doSelect,
    }
  },
  methods: {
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
  height: 48px;
}
.shell-bar .q-bar {
  background: transparent;
}
.shell-body {
  position: relative;
  flex: 1;
  min-height: 0;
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
</style>
