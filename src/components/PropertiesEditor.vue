<template>
  <div class="column no-wrap" style="height: 100%">
  <NodePreview />
  <div class="prop-container" :class="{ stacked: narrow }" style="min-height: 0">
    <q-tabs dark :vertical="!narrow" dense inline-label no-caps class="icon-tabs" v-model="activeTab">
      <q-tab v-for="t in tabs" :key="t.name" :name="t.name" :icon="t.icon" :label="narrow ? t.label : undefined">
        <q-tooltip v-if="!narrow" anchor="center right" self="center left">{{ t.label }}</q-tooltip>
      </q-tab>
    </q-tabs>

    <q-tab-panels
      dark
      vertical
      class="bg-transparent tab-content"
      v-model="activeTab"
    >
      <q-tab-panel name="render">
        <GlobalSettingsPane :title="null" :sections="['device', 'quality', 'performance', 'interface', 'layout']" />
      </q-tab-panel>

      <q-tab-panel name="world">
        <WorldPanel />
      </q-tab-panel>

      <q-tab-panel name="scene" class="q-pa-none">
        <PanelRegion editor="PROPERTIES" region="WINDOW" />
      </q-tab-panel>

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
</template>

<script>
// The Properties editor: the selected node, its material and its modifiers, and with scene set Blender's Render, World
// and Scene tabs before them; the Scene tab holds the Properties panels defined through blender-ui (scripts' too).
import { markRaw } from "vue"
import { Monitor, MonitorOff, Camera, CameraOff, GripVertical, Trash2 } from "lucide-vue-next"
import PropertyField from "./PropertyField.vue"
import NodePreview from "./NodePreview.vue"
import MaterialPanel from "./MaterialPanel.vue"
import WorldPanel from "./WorldPanel.vue"
import GlobalSettingsPane from "./GlobalSettings.vue"
import { KINDS, opIcon } from "src/lib/op-icons.js"
import { OPS } from "src/sdf/gen/table.js"
import { PanelRegion } from "@propolisa/blender-ui"

const NODE_TABS = [
  { name: "object", icon: "mdi-cube-outline", label: "Node" },
  { name: "material", icon: "mdi-palette-outline", label: "Material" },
  { name: "modifiers", icon: "mdi-wrench-outline", label: "Modifiers" },
]
const SCENE_TABS = [
  { name: "render", icon: "mdi-camera-iris", label: "Render" },
  { name: "world", icon: "mdi-earth", label: "World" },
  { name: "scene", icon: "mdi-script-text-outline", label: "Scene" },
]

export default {
  name: "PropertiesEditor",
  components: { PropertyField, NodePreview, MaterialPanel, WorldPanel, GlobalSettingsPane, PanelRegion, GripVertical, Trash2 },
  inject: ["sdf_scene", "state"],
  props: { narrow: Boolean, scene: Boolean },
  data: () => ({
    activeTab: "object",
    // the modifier being dragged and the one it would drop on
    movingModifier: null,
    dropAt: null,
    // a modifier's toggles, as Blender's: shown in the viewport, shown when Rendered
    VISIBILITY: [
      { kind: "viewport", label: "Show in viewport", on: markRaw(Monitor), off: markRaw(MonitorOff) },
      { kind: "render", label: "Show when Rendered", on: markRaw(Camera), off: markRaw(CameraOff) },
    ],
  }),
  computed: {
    tabs() {
      return this.scene ? [...SCENE_TABS, ...NODE_TABS] : NODE_TABS
    },
    // the selected node as the scene holds it now: an undo replaces the tree, and a kept node would be a stale copy
    selected() {
      return this.sdf_scene?.findNodeById(this.state.selected_shape_id) ?? null
    },
  },
  methods: {
    opIcon,
    dropModifier(to) {
      if (this.movingModifier !== null) this.selected.moveModifier(this.movingModifier, to)
      this.movingModifier = this.dropAt = null
    },
    // a modifier's kind's hue, as the Scene list and Add menu colour it
    kindColour: (op) => KINDS[OPS[op]?.kind]?.color ?? "#888",
  },
}
</script>

<style scoped>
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
</style>
