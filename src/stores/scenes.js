// The editor's projects: each an SDF scene kept by @propolisa/project-storage under the sdf-editor namespace, in this
// browser's storage or synced with a folder on disk. As in Blender, the editor starts on an untitled scene (Blobby, or
// an example or a dropped file) whose edits are kept as recovery, and the first Save asks where it goes.
import { reactive, shallowRef } from "vue"
import localforage from "localforage"
import { createProjectStorage } from "@propolisa/project-storage"
import { B_OPS } from "src/lib/b-lib.js"
import { addAsset, assetsOf, fromDataUrls, loadAssets } from "src/lib/assets.js"
import { SCENES, SCENE_SCRIPTS } from "src/lib/scenes.js"
import { IMPORTED } from "src/lib/scenes/imported/index.js"
import { OPS } from "src/sdf/gen/table.js"
import { report } from "src/lib/errors.js"

export const TEMPLATES = { ...SCENES, ...IMPORTED }
export const FIRST = "BLOBBY"
// the built-in scenes as a gallery: a title and a picture each (made by scripts/example-pictures.mjs)
// the imported scenes' names, which their generated modules keep as their sources' file names
const TITLES = {
  Axis3D: "Axes", FishBase2: "Fish body", LpTest: "Blob", LpTrees: "Trees", LpMonument: "Monument", LpMolecule: "Molecule",
  ScSphere: "Sphere", ScSpheres: "Spheres", ScBox: "Box", ScCylinder: "Cylinder", ScCad1: "Bracket", ScCad2: "Flange",
  ScTeapot: "Teapot", AkaiSkeleton: "Akai's skeleton", AkaiBones: "Akai on bones",
  SophieSculpted: "Sophie sculpted", SPINNER: "Spinner (script)", POOL: "Pool (water)",
}
const titled = (key) => TITLES[key] ?? TEMPLATES[key].name ?? key.charAt(0) + key.slice(1).replace(/[A-Z]{2,}/, (w) => w.toLowerCase())
export const EXAMPLES = Object.keys(TEMPLATES)
  .filter((key) => key !== "DEFAULT")
  .map((key) => ({ key, title: titled(key), picture: `${import.meta.env.BASE_URL}examples/${key}.jpg` }))

// the scene the editor shows, replaced when a project loads and never on an edit; opened when the user opened it, not
// when it arrived from another tab or the disk
export const loaded = shallowRef(null)
const load = (doc, opened = true) => {
  if (doc) loaded.value = { doc: known(doc), opened }
  return doc
}

// the scene without nodes and modifiers of kinds this editor lacks, each kind left out reported once
function known(doc) {
  const unknown = new Map()
  const kept = (n) => OPS[n.op] || B_OPS[n.op] || void unknown.set(n.op, (unknown.get(n.op) ?? 0) + 1)
  const prune = (n) => {
    if (n.modifiers) n.modifiers = n.modifiers.filter(kept)
    if (n.children) n.children = n.children.filter(kept).map(prune)
    return n
  }
  if (kept(doc)) fromDataUrls(prune(doc))
  for (const [op, n] of unknown) report(`${doc.name ?? "This scene"}: ${n} ${op} left out, a kind this editor does not know`)
  return doc
}

export const storage = createProjectStorage({ app: "sdf-editor", schema: 1, blobs: assetsOf, deserialize: (data, { blob }) => loadAssets(data, blob), received: (doc) => load(doc, false), thumbnail: () => editor?.thumbnail() ?? null })
export const status = shallowRef(storage.getState())
storage.subscribe((s) => (status.value = s))

// which dialog the storage UI shows
// suggested: the name Save As offers an untitled scene, from its example or file
// exporting: the whole scene's code is shown to copy, for Shadertoy and the like
export const ui = reactive({ dialog: false, tab: "projects", saveAs: false, examples: false, discard: null, suggested: "", exporting: false })

// before an untitled scene's edits are replaced, as Blender asks: true to go on
const mayReplace = () =>
  !status.value.untitled || status.value.save !== "unsaved" || new Promise((resolve) => (ui.discard = { resolve }))

// the editor's live scene: snapshot() for Save, flush() to hand over an edit still settling, thumbnail() for recovery
let editor = null
export const attachEditor = (live) => {
  editor = live
  return () => editor === live && (editor = null)
}
const settled = () => editor?.flush()

// scenes the old store kept in localforage, imported once as projects when they differ from their template
async function migrate() {
  const kept = await localforage.getItem("scenes").catch(() => null)
  const old = typeof kept === "string" ? JSON.parse(kept) : kept
  let imported = 0
  for (const [name, { current } = {}] of Object.entries(old?.scenes ?? {})) {
    if (!current || (TEMPLATES[name] && current === JSON.stringify(TEMPLATES[name]))) continue
    await storage.create(name, JSON.parse(current))
    imported++
  }
  storage.prefs.set("migrated", true)
  if (imported) await localforage.removeItem("scenes")
  return old?.activeScene
}

export async function startStorage() {
  let doc = await storage.init()
  if (!doc && !storage.prefs.get("migrated")) {
    await migrate().catch((e) => console.warn("Old scenes not imported:", e))
    if (status.value.project) doc = await storage.open(status.value.project.id)
  }
  if (doc) return load(doc)
  ui.suggested = titled(FIRST)
  load(await storage.untitled(structuredClone(TEMPLATES[FIRST]), { offer: true }))
  ui.examples = !status.value.recovery && (storage.prefs.get("examplesAtStart") ?? true)
}

// an untitled scene from an example, or from a dropped or picked file's scene
export async function newScene(from = FIRST, name = "") {
  settled()
  if (!(await mayReplace())) return
  const doc = typeof from === "string" ? structuredClone(TEMPLATES[from] ?? TEMPLATES[FIRST]) : from
  if (typeof from === "string" && SCENE_SCRIPTS[from]) doc.scripts = structuredClone(await SCENE_SCRIPTS[from]())
  ui.suggested = name || (typeof from === "string" ? titled(from) : "")
  return load(await storage.untitled(doc))
}

// a file's scene: the editor's scene JSON, or a project as saved (project.json), else null
export async function sceneOf(file) {
  try {
    const json = JSON.parse(await file.text())
    const tree = json?.data && json?.schema ? json.data : json
    return tree?.op && Array.isArray(tree.children ?? []) ? tree : null
  } catch {
    return null
  }
}
// a dropped glTF model, its bytes kept as an asset beside the scene: added at the root of this scene, or opened as a new
// scene holding only it, as the user chose ('add' or 'new')
export const isModel = (file) => /\.(glb|gltf)$/i.test(file.name)
export async function openModel(file, how) {
  const url = addAsset(new Uint8Array(await file.arrayBuffer()), /\.gltf$/i.test(file.name) ? "gltf" : "glb")
  const name = file.name.replace(/\.(glb|gltf)$/i, "")
  if (how === "add" && editor?.addModel) return editor.addModel(url, name)
  const model = { ...B_OPS.bjsGltf.getInstance(), args: { url }, name, id: 2 }
  return newScene({ op: "opUnion", args: { k: 0 }, id: 1, name: "Scene", modifiers: [], children: [model] }, name)
}
export const opensAsScene = (file) => /\.json$/i.test(file.name) || file.type === "application/json"
export async function openProject(id) {
  settled()
  if (!(await mayReplace())) return
  return load(await storage.open(id))
}
// the first Save of an untitled scene asks where, as Save As always does
export async function saveProject() {
  settled()
  if (status.value.untitled) return (ui.saveAs = true)
  if (editor) await storage.save(editor.snapshot())
}
export async function saveProjectAs(name, place) {
  settled()
  if (place === "folder" && !status.value.folder) await storage.linkFolder()
  if (editor) await storage.saveAs(name, editor.snapshot())
}
export const revertProject = async () => load(await storage.revert())
export const restoreRecovery = async () => load(await storage.restoreRecovery())
export const restoreSnapshot = async (time) => load(await storage.restoreSnapshot(time))

export async function removeProject(id) {
  const wasOpen = status.value.project?.id === id
  await storage.remove(id)
  if (!wasOpen) return
  return newScene()
}

// this app's data only, then a fresh start
export async function resetApp() {
  await storage.reset()
  location.reload()
}

if (typeof window !== "undefined") {
  addEventListener("pagehide", () => {
    settled()
    storage.flush()
  })
}
