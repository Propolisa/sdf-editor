// The open scene's scripts as the Scripts panel sees them: whether the user let them run, and what it can do (run them
// again, revoke the answer, ask again, change a script). openScripts runs them with consent (consent.js, run.js).
import { reactive } from "vue"
import { consent, consentKey, forget, remember } from "./consent.js"
import { startScripts } from "./run.js"

// answer: "run", "skip" or null (never asked, or revoked); running: whether they run now
export const session = reactive({ answer: null, running: false, actions: null })

/** The scene's scripts on host (run.js), its identity scene; returns { emit, pointer, dispose } for the editor. */
export function openScripts(host, scene) {
  let handle = null
  let closed = false
  let key = null
  // the latest decision: an older one still waiting gives way
  let turns = 0
  const scripts = () => host.sdf.scripts
  const stop = () => {
    handle?.dispose()
    handle = null
    session.running = false
  }
  // asks unless the answer is kept, then runs them if allowed
  async function decide() {
    stop()
    const list = scripts()
    if (!list.length) return (session.answer = null)
    const turn = ++turns
    key = await consentKey(scene, list)
    if (closed || turn !== turns) return
    const run = await consent(key, list)
    if (closed || turn !== turns) return
    session.answer = run ? "run" : "skip"
    if (run) {
      handle = startScripts(list, host)
      session.running = true
    }
  }
  // the scene's scripts given as next, an edit the user made: their new sources run without asking
  async function setScripts(next) {
    host.doc.scripts = next
    if (next.length) remember(await consentKey(scene, next), "run")
    await decide()
  }
  session.actions = {
    reload: () => decide(),
    revoke() {
      if (key) forget(key)
      stop()
      session.answer = null
    },
    ask() {
      if (key) forget(key)
      return decide()
    },
    save: (index, script) => setScripts(index < scripts().length ? scripts().map((s, i) => (i === index ? script : s)) : [...scripts(), script]),
    remove: (index) => setScripts(scripts().filter((_, i) => i !== index)),
  }
  decide()
  return {
    emit: (hook, ...args) => handle?.emit(hook, ...args),
    pointer: (type, event) => !!handle?.pointer(type, event),
    loaded: () => handle?.loaded,
    dispose() {
      closed = true
      stop()
      Object.assign(session, { answer: null, actions: null })
    },
  }
}
