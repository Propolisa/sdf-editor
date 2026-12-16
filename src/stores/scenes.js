// The editor's projects: each an SDF scene kept by @propolisa/project-storage under the sdf-editor namespace, in this
// browser's storage or synced with a folder on disk. The built-in scenes are templates a new project starts from.
import { reactive, shallowRef } from "vue"
import localforage from "localforage"
import { createProjectStorage } from "@propolisa/project-storage"
import { SCENES } from "src/lib/scenes.js"
import { IMPORTED } from "src/lib/scenes/imported/index.js"

export const TEMPLATES = { ...SCENES, ...IMPORTED }
const FIRST = "DEFAULT"

// the scene the editor shows, replaced when a project loads and never on an edit
export const loaded = shallowRef(null)
const load = (doc) => {
  if (doc) loaded.value = { doc }
  return doc
}

export const storage = createProjectStorage({ app: "sdf-editor", schema: 1, received: load })
export const status = shallowRef(storage.getState())
storage.subscribe((s) => (status.value = s))

// which dialog the storage UI shows
export const ui = reactive({ dialog: false, tab: "projects" })

// the editor's live scene: snapshot() for Save, flush() to hand over an edit still settling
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
    const active = await migrate().catch((e) => console.warn("Old scenes not imported:", e))
    if (status.value.project) doc = await storage.open(status.value.project.id)
    else if (active && TEMPLATES[active]) return newProject(active, active)
  }
  if (!doc && status.value.projects.length) doc = await storage.open(status.value.projects[0].id)
  if (!doc) return newProject("Untitled", FIRST)
  return load(doc)
}

export async function newProject(name, template = FIRST) {
  settled()
  const doc = structuredClone(TEMPLATES[template] ?? TEMPLATES[FIRST])
  await storage.create(name, doc)
  return load(doc)
}
export async function openProject(id) {
  settled()
  return load(await storage.open(id))
}
export async function saveProject() {
  settled()
  if (editor) await storage.save(editor.snapshot())
}
export const revertProject = async () => load(await storage.revert())
export const restoreRecovery = async () => load(await storage.restoreRecovery())

export async function removeProject(id) {
  const wasOpen = status.value.project?.id === id
  await storage.remove(id)
  if (!wasOpen) return
  const next = status.value.projects[0]
  return next ? openProject(next.id) : newProject("Untitled")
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
