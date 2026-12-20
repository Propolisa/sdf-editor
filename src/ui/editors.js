// The SDF editor's interface as Blender's (@propolisa/blender-ui): its editors, the 3D Viewport's sidebar panels, its
// operators and the Layout workspace. A viewport's header and sidebar read its own settings: they are drawn under
// ViewSettings, which provides global_settings as that viewport's (src/lib/view-settings.js).
import { computed, defineComponent, h, inject, markRaw, provide } from "vue"
import { z } from "zod"
import { Box, ListTree, SlidersHorizontal } from "@lucide/vue"
import { configure, defineEditor, defineIcon, defineKeymap, defineMenu, defineOperator, definePanel, defineWorkspace, useArea } from "@propolisa/blender-ui"
import { viewSettings } from "src/lib/view-settings"
import { saveProject } from "src/stores/scenes"
import View3D from "src/components/View3D.vue"
import ViewPanel from "src/components/ViewPanel.vue"
import ViewportSettings from "src/components/ViewportSettings.vue"
import ShadingSwitch from "src/components/ShadingSwitch.vue"
import SceneOutliner from "src/components/SceneOutliner.vue"
import PropertiesEditor from "src/components/PropertiesEditor.vue"
import ScriptsPanel from "src/components/ScriptsPanel.vue"
import { OPS } from "src/sdf/gen/table.js"
import { opIcon } from "src/lib/op-icons.js"

/** Provides global_settings as a viewport's own (own: its { display, camera }), or the editor's given none. */
export const ViewSettings = defineComponent({
  props: { own: Object },
  setup(props, { slots }) {
    const global = inject("global_settings")
    provide("global_settings", computed(() => (props.own?.display ? viewSettings(global.value, props.own) : global.value)))
    return () => slots.default?.()
  },
})
// a component drawn in a 3D Viewport's area, reading that viewport's settings
const inView = (component) => defineComponent({ setup: () => { const area = useArea(); return () => h(ViewSettings, { own: area.settings.value }, () => h(component)) } })

const Outliner = defineComponent({ setup: () => { const scene = inject("sdf_scene"); return () => scene.value && h("div", { class: "editor-scroll" }, h(SceneOutliner, { root: scene.value.root })) } })
const Properties = defineComponent({ setup: () => () => h("div", { class: "editor-scroll" }, h(PropertiesEditor, { scene: true })) })

defineEditor({ id: "VIEW_3D", name: "3D Viewport", icon: Box, WINDOW: View3D, HEADER: inView(ShadingSwitch), UI: { shown: true, size: 280 }, keymaps: ["3D View"], menus: ["VIEW3D_MT_view"] })
defineEditor({ id: "OUTLINER", name: "Outliner", icon: ListTree, group: "Data", WINDOW: Outliner })
defineEditor({ id: "PROPERTIES", name: "Properties", icon: SlidersHorizontal, group: "Data", WINDOW: Properties })

definePanel({ bl_idname: "VIEW3D_PT_view", bl_space_type: "VIEW_3D", bl_region_type: "UI", bl_category: "View", bl_label: "View", draw: ViewPanel })
definePanel({ bl_idname: "SCENE_PT_scripts", bl_space_type: "PROPERTIES", bl_region_type: "WINDOW", bl_label: "Scripts", draw: ScriptsPanel })
// every op's picture as an icon by its name ("sdSphere"), for menus and enum options, a script's too
for (const op of Object.keys(OPS)) defineIcon(op, markRaw({ render: () => h("img", { ...opIcon(op, true), class: "bui-i", alt: "" }) }))
definePanel({ bl_idname: "VIEW3D_PT_viewport", bl_space_type: "VIEW_3D", bl_region_type: "UI", bl_category: "View", bl_label: "Viewport", draw: inView(ViewportSettings) })

// the 3D View's commands, through the scene's view (src/lib/editor-controls.js and the page): set while a scene shows
export const view3d = { controls: null, frameAll: null, localView: null, clipRegion: null }
const viewing = () => !!view3d.controls
const AXES = z.enum(["FRONT", "BACK", "RIGHT", "LEFT", "TOP", "BOTTOM"])
const STEPS = z.enum(["UP", "DOWN", "LEFT", "RIGHT"])
defineOperator({ bl_idname: "view3d.view_axis", bl_label: "View Axis", bl_description: "Look along an axis; again goes back", properties: z.object({ type: AXES.default("FRONT") }), poll: viewing, execute: (ctx, { type }) => view3d.controls.view(type.toLowerCase()) })
defineOperator({ bl_idname: "view3d.view_orbit", bl_label: "Orbit View", bl_description: "Turn the view a step", properties: z.object({ type: STEPS.default("LEFT") }), poll: viewing, execute: (ctx, { type }) => view3d.controls.orbit(type.toLowerCase()) })
defineOperator({ bl_idname: "view3d.view_pan", bl_label: "Pan View", bl_description: "Move the view a step", properties: z.object({ type: STEPS.default("LEFT") }), poll: viewing, execute: (ctx, { type }) => view3d.controls.pan(type.toLowerCase()) })
defineOperator({ bl_idname: "view3d.view_persportho", bl_label: "Perspective/Orthographic", bl_description: "Switch the view's projection", properties: z.object({}), poll: viewing, execute: () => view3d.controls.toggleOrtho() })
defineOperator({ bl_idname: "view3d.view_selected", bl_label: "Frame Selected", bl_description: "Frame the selection", properties: z.object({}), poll: viewing, execute: () => view3d.controls.frameSelected() })
defineOperator({ bl_idname: "view3d.view_all", bl_label: "Frame All", bl_description: "Frame the whole scene", properties: z.object({}), poll: viewing, execute: () => view3d.frameAll() })
defineOperator({ bl_idname: "view3d.clip_border", bl_label: "Clipping Region", bl_description: "Drag a rectangle to see only what lies within it; again shows everything", properties: z.object({}), poll: viewing, execute: () => view3d.clipRegion?.() })
defineOperator({ bl_idname: "view3d.localview", bl_label: "Local View", bl_description: "Show the selection alone, framed; again shows everything", properties: z.object({}), poll: viewing, execute: () => view3d.localView() })
// over a 3D Viewport only, as Blender's 3D View keymap; Preferences > Keymap rebinds them
defineKeymap("3D View", [
  ["NUMPAD_1", "view3d.view_axis", { type: "FRONT" }],
  ["ctrl NUMPAD_1", "view3d.view_axis", { type: "BACK" }],
  ["NUMPAD_3", "view3d.view_axis", { type: "LEFT" }],
  ["ctrl NUMPAD_3", "view3d.view_axis", { type: "RIGHT" }],
  ["NUMPAD_7", "view3d.view_axis", { type: "TOP" }],
  ["ctrl NUMPAD_7", "view3d.view_axis", { type: "BOTTOM" }],
  ["NUMPAD_5", "view3d.view_persportho"],
  ...["UP", "DOWN", "LEFT", "RIGHT"].flatMap((type, i) => [[`NUMPAD_${[2, 8, 4, 6][i]}`, "view3d.view_orbit", { type }], [`ctrl NUMPAD_${[2, 8, 4, 6][i]}`, "view3d.view_pan", { type }]]),
  ["NUMPAD_PERIOD", "view3d.view_selected"],
  ["HOME", "view3d.view_all"],
  ["NUMPAD_SLASH", "view3d.localview"],
  ["SLASH", "view3d.localview"],
  ["alt B", "view3d.clip_border"],
], { space_type: "VIEW_3D" })

defineMenu({
  bl_idname: "VIEW3D_MT_view",
  bl_label: "View",
  draw: (layout) => {
    layout.operator("screen.region_toggle", { text: "Sidebar", props: { region_type: "UI" } })
    layout.separator()
    layout.operator("view3d.view_selected")
    layout.operator("view3d.view_all")
    layout.operator("view3d.localview")
    layout.separator()
    for (const type of ["FRONT", "BACK", "RIGHT", "LEFT", "TOP", "BOTTOM"]) layout.operator("view3d.view_axis", { text: type[0] + type.slice(1).toLowerCase(), props: { type } })
    layout.operator("view3d.view_persportho")
    layout.separator()
    layout.operator("screen.screen_full_area", { text: "Toggle Maximize Area" })
  },
})

defineOperator({ bl_idname: "wm.save_mainfile", bl_label: "Save", bl_description: "Save the scene", properties: z.object({}), execute: () => saveProject() })

defineWorkspace({
  id: "layout",
  name: "Layout",
  layout: { dir: "row", size: 74, children: [{ editor: "VIEW_3D", UI: true }, { dir: "column", size: 40, children: [{ editor: "OUTLINER" }, { editor: "PROPERTIES" }] }] },
})

configure({ namespace: "sdf-editor" })
