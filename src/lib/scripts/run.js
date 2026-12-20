// A scene's scripts: its document's scripts ([{ name, source, assets }]), each an ES module run from a Blob URL once the
// user agrees, its default export given ctx and returning an optional cleanup. They are torn down when the scene closes,
// restarts (a new engine or canvas) or the scripts reload, and everything a script registered through ctx goes with
// it. A script's error is reported and never stops the editor; a frame hook that throws is dropped.
//
// ctx: name; BABYLON, vue and z (the modules, so scripts need not bundle them); scene and engine (Babylon's); settings
// (the editor's global settings); tree (the SDF scene) and root; node(name or id); replace(name or id, json) swaps a
// subtree as one edit; views() each 3D view's { id, camera, element, raymarcher, settings }, whose raymarcher.surface()
// holds the march's targets (G0: packed colour, opacity, shape id, view depth; G1: normal, material, slot); selection();
// assets (name to url); on(hook, fn) returning an unsubscribe; ui (a blender-ui registrar owned by the script);
// properties(schema, { update }) a property group kept in the scene under the script's name; own(disposable or
// function); unique(name) for shader and plugin names that never meet a stale compile; addShader, addInclude,
// registerMaterialPlugin and addLightTerm (src/sdf/babylon/light-terms.js); sdfProgram(json) a subtree's distance for
// the script's own shaders: { code, texture, bound }, code GLSL defining sdfDistance(p) and sdfSurface(p) (its colour,
// shape id and props), which read the program from the sampler sdfProgram, texture the program to bind there, bound a
// sphere [x, y, z, r] holding its surface or null; redraw().
// Hooks: load, beforeFrame(dt) and afterFrame(dt) in seconds, edit, select({ active, selection }), pointerdown,
// pointermove and pointerup over a 3D view ({ x, y, width, height, button, buttons, shift, ctrl, alt, view, native,
// consume() }), dispose. Node and modifier args a frame hook sets animate the view: the document and its undo steps
// keep their values from before, until an edit sets them.
import * as vue from "vue"
import { z } from "zod"
import { register } from "@propolisa/blender-ui"
import { ShaderStore } from "@babylonjs/core/Engines/shaderStore"
import { RegisterMaterialPlugin, UnregisterMaterialPlugin } from "@babylonjs/core/Materials/materialPluginManager"
import { SDFNode } from "src/lib/classes"
import { assetUrl } from "src/lib/assets.js"
import { B_OPS } from "src/lib/b-lib.js"
import { OPS } from "src/sdf/gen/table.js"
import { lightTermsOf } from "src/sdf/babylon/light-terms.js"
import { compile, image } from "src/sdf/program.js"
import { interpreter } from "src/sdf/shader.js"
import { glsl } from "src/sdf/dialect/glsl.js"
import { LIBRARY as GLSL_LIBRARY } from "src/sdf/gen/library.glsl.js"

const FRAME_HOOKS = new Set(["beforeFrame", "afterFrame"])
let babylon = null
let generations = 0

// a node's config without ids, checked for kinds the editor knows
function fresh({ id, ...node }) {
  if (!OPS[node.op] && !B_OPS[node.op]) throw new Error(`no node kind "${node.op}"`)
  return { ...node, modifiers: (node.modifiers ?? []).map(({ id, ...m }) => m), children: (node.children ?? []).map(fresh) }
}

/** Starts scripts on host: { sdf, doc (the reactive scene), scene, engine, settings, state, views(), redraw(), report() }.
 * Returns { loaded, emit(hook, ...args), pointer(type, event) → consumed, dispose() } at once; loaded settles when every
 * script has started. */
export function startScripts(scripts, host) {
  const generation = ++generations
  const hooks = new Map()
  const teardowns = []
  let disposed = false
  const fail = (name, e, where) => host.report(`Script "${name}"${where ? ` in ${where}` : ""}: ${e?.message ?? e}`, e)
  const call = (entry, hook, args) => {
    try {
      entry.fn(...args)?.catch?.((e) => fail(entry.name, e, hook))
    } catch (e) {
      fail(entry.name, e, hook)
      if (FRAME_HOOKS.has(hook)) hooks.get(hook).delete(entry)
    }
  }
  const emit = (hook, ...args) => {
    for (const entry of [...(hooks.get(hook) ?? [])]) call(entry, hook, args)
  }

  const find = (key) => {
    const { sdf } = host
    if (typeof key === "number") return sdf.findNodeById(key)
    let found = null
    sdf.traverse((n) => (found ??= n.name === key ? n : null))
    return found
  }
  // the node's subtree given way to json's, in its place, with one sync and redraw
  function replace(key, json) {
    const { sdf } = host
    const node = find(key)
    if (!node?.parent) throw new Error(`no node "${key}" below the root to replace`)
    const config = fresh(json)
    const parent = node.parent
    const free = (n) => {
      n.children.forEach(free)
      n.modifiers.forEach((m) => sdf.releaseId(m.id))
      sdf.releaseId(n.id)
    }
    free(node)
    const made = new SDFNode(config, sdf, parent)
    sdf._adoptRecursive(made)
    parent.children.splice(parent.children.indexOf(node), 1, made)
    node.parent = null
    sdf.updateAdapters()
    return made
  }

  function contextFor(script, BABYLON) {
    const { name } = script
    const ui = register(`script:${generation}:${name}`)
    const disposers = []
    // (GLSL reserves names with two underscores in a row)
    const tag = `_script${generation}x`
    const own = (thing) => (disposers.push(typeof thing === "function" ? thing : () => thing.dispose()), thing)
    const stores = (language) => (language === "WGSL" ? [ShaderStore.ShadersStoreWGSL, ShaderStore.IncludesShadersStoreWGSL] : [ShaderStore.ShadersStore, ShaderStore.IncludesShadersStore])
    const guarded = (fn, where) => fn && ((...args) => {
      try {
        return fn(...args)
      } catch (e) {
        fail(name, e, where)
      }
    })
    const ctx = {
      name,
      BABYLON,
      vue,
      z,
      scene: host.scene,
      engine: host.engine,
      settings: host.settings,
      tree: host.sdf,
      get root() {
        return host.sdf.root
      },
      node: find,
      replace,
      views: host.views,
      selection: () => ({ active: host.state.selected_shape_id, selection: [...host.state.selection] }),
      assets: Object.fromEntries(Object.entries(script.assets ?? {}).map(([key, url]) => [key, assetUrl(url)])),
      on(hook, fn) {
        const entry = { fn, name, ctx }
        if (!hooks.has(hook)) hooks.set(hook, new Set())
        hooks.get(hook).add(entry)
        const off = () => hooks.get(hook)?.delete(entry)
        disposers.push(off)
        return off
      },
      ui,
      properties: (schema, { update } = {}) =>
        ui.definePropertyGroup({
          bl_idname: `script.${name}`,
          schema,
          store: { get: () => host.doc.properties[name], set: (values) => (host.doc.properties = { ...host.doc.properties, [name]: values }) },
          update: update && guarded((group, key) => update(group.values, key), "update"),
        }),
      own,
      unique: (base) => `${base}${tag}`,
      addShader({ name: base, vertex, fragment, language = "GLSL" }) {
        const key = ctx.unique(base)
        const [store] = stores(language)
        const entries = { [`${key}VertexShader`]: vertex, [`${key}FragmentShader`]: fragment }
        for (const [k, code] of Object.entries(entries)) if (code) store[k] = code
        disposers.push(() => Object.keys(entries).forEach((k) => delete store[k]))
        return key
      },
      addInclude(include, code, language = "GLSL") {
        const [, store] = stores(language)
        const before = store[include]
        store[include] = code
        disposers.push(() => (before === undefined ? delete store[include] : (store[include] = before)))
      },
      registerMaterialPlugin(plugin, factory) {
        RegisterMaterialPlugin(plugin, guarded(factory, plugin))
        disposers.push(() => UnregisterMaterialPlugin(plugin))
      },
      addLightTerm(term) {
        const remove = lightTermsOf(host.scene).add({ ...term, bind: guarded(term.bind, `light term ${term.name}`) })
        disposers.push(remove)
        host.redraw()
        return remove
      },
      sdfProgram(json) {
        const program = compile(fresh(json))
        const { width, height, data } = image(program)
        const { RawTexture, Texture, Constants } = BABYLON
        const texture = own(RawTexture.CreateRGBATexture(data, width, height, host.scene, false, false, Texture.NEAREST_SAMPLINGMODE, Constants.TEXTURETYPE_FLOAT))
        return { code: interpreter(glsl, GLSL_LIBRARY, program.ops), texture, bound: program.bound }
      },
      redraw: host.redraw,
    }
    // the script's own dispose hooks, then what it made, the latest first, then its interface and compiled shaders
    const teardown = () => {
      for (const entry of [...(hooks.get("dispose") ?? [])]) if (entry.ctx === ctx) call(entry, "dispose", [])
      for (const dispose of disposers.reverse()) {
        try {
          dispose()
        } catch (e) {
          fail(name, e, "teardown")
        }
      }
      ui.unregister()
      for (const [key, effect] of Object.entries(host.engine._compiledEffects ?? {})) if (key.includes(tag)) effect.dispose(true)
      host.redraw()
    }
    return { ctx, own, teardown }
  }

  async function start(script, BABYLON) {
    const { ctx, own, teardown } = contextFor(script, BABYLON)
    teardowns.push(teardown)
    const url = URL.createObjectURL(new Blob([script.source], { type: "text/javascript" }))
    try {
      const module = await import(/* @vite-ignore */ url)
      if (disposed) return
      const cleanup = await module.default?.(ctx)
      // (a scene closed while the script started cleans up at once)
      if (typeof cleanup === "function") disposed ? cleanup() : own(cleanup)
    } catch (e) {
      fail(script.name, e)
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  const loaded = (async () => {
    const BABYLON = await (babylon ??= import("@babylonjs/core"))
    for (const script of scripts) if (!disposed) await start(script, BABYLON)
    if (!disposed) emit("load")
  })()

  return {
    loaded,
    emit,
    pointer(type, event) {
      if (!hooks.get(type)?.size) return false
      let consumed = false
      emit(type, { ...event, consume: () => (consumed = true) })
      return consumed
    },
    dispose() {
      disposed = true
      for (const teardown of teardowns.reverse()) teardown()
    },
  }
}
