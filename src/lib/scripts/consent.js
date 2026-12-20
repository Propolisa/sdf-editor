// Consent to run a scene's scripts, asked once for a scene and its scripts' sources, as a browser asks for a site's
// permission. Answers are kept in the app's prefs ("script-consent") as { "<scene>|<hash>": "run" | "skip" }, so
// changed sources ask again.
import { reactive } from "vue"
import { storage } from "src/stores/scenes"

const KEY = "script-consent"

// SHA-256 where the page is a secure context, else a 64-bit FNV-1a (a LAN address over http has no crypto.subtle)
async function digest(text) {
  if (globalThis.crypto?.subtle) {
    const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)))
    return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("")
  }
  let a = 0x811c9dc5, b = 0x050c5d1f
  for (let i = 0; i < text.length; i++) {
    a = Math.imul(a ^ text.charCodeAt(i), 0x01000193)
    b = Math.imul(b ^ text.charCodeAt(i), 0x01000193)
  }
  return (a >>> 0).toString(16) + (b >>> 0).toString(16)
}

/** the key an answer is kept under: the scene's identity and its scripts' names and sources */
export const consentKey = async (scene, scripts) => `${scene}|${await digest(JSON.stringify(scripts.map((s) => [s.name, s.source])))}`

const answers = () => storage.prefs.get(KEY) ?? {}
export const answerFor = (key) => answers()[key] ?? null
export const remember = (key, answer) => storage.prefs.set(KEY, { ...answers(), [key]: answer })
export function forget(key) {
  const { [key]: _, ...rest } = answers()
  storage.prefs.set(KEY, rest)
}

// the question the consent dialog shows: { scripts, resolve(run) }
export const asking = reactive({ request: null })

/** whether to run the scripts: the answer kept for key, else the user's, then kept */
export async function consent(key, scripts) {
  const kept = answerFor(key)
  if (kept) return kept === "run"
  const run = await new Promise((resolve) => (asking.request = { scripts, resolve }))
  asking.request = null
  remember(key, run ? "run" : "skip")
  return run
}
