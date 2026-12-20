// Bytes a scene refers to by name (asset:<name>), such as a dropped model's: kept beside the scene as a project blob
// (src/stores/scenes.js), never inside it, so an edit's undo step and recovery stay small
const bytesOf = new Map()
const urls = new Map()
const PREFIX = 'asset:'

// a name for bytes: their FNV-1a hash and length, with the file's extension
function nameOf(bytes, ext) {
  let h = 0x811c9dc5
  for (let i = 0; i < bytes.length; i++) h = Math.imul(h ^ bytes[i], 0x01000193)
  return `${(h >>> 0).toString(16)}-${bytes.length}.${ext}`
}

/** keeps bytes (a Uint8Array) as an asset; returns the url a node holds */
export function addAsset(bytes, ext) {
  const name = nameOf(bytes, ext)
  bytesOf.set(name, bytes)
  return PREFIX + name
}

/** a url a loader can fetch: an asset's object URL, anything else as it is */
export function assetUrl(url) {
  if (!url?.startsWith(PREFIX)) return url
  const name = url.slice(PREFIX.length)
  if (!urls.has(name) && bytesOf.has(name)) urls.set(name, URL.createObjectURL(new Blob([bytesOf.get(name)])))
  return urls.get(name) ?? null
}

// the urls of a scene's scripts' assets ({ name: url } each)
const scriptUrls = (doc) => (doc.scripts ?? []).flatMap((s) => Object.values(s.assets ?? {}))

// the asset names a scene's tree and scripts hold
function namesIn(node, out = new Set()) {
  for (const url of [node.args?.url, ...scriptUrls(node)]) if (url?.startsWith?.(PREFIX)) out.add(url.slice(PREFIX.length))
  for (const c of node.children ?? []) namesIn(c, out)
  return out
}

// a data URL's bytes, and the extension its type gives
function decoded(url) {
  const binary = atob(url.slice(url.indexOf(',') + 1))
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return { bytes, ext: url.slice(5, url.indexOf(';')).split('/')[1]?.replace('+json', '') || 'bin' }
}

/** the scene's assets by name, as project blobs */
export const assetsOf = (doc) => Object.fromEntries([...namesIn(doc)].filter((n) => bytesOf.has(n)).map((n) => [n, bytesOf.get(n)]))

/** reads a scene's assets from its project (blob(name) → bytes) */
export async function loadAssets(doc, blob) {
  for (const name of namesIn(doc)) if (!bytesOf.has(name)) {
    const bytes = await blob(name)
    if (bytes) bytesOf.set(name, bytes)
  }
  return doc
}

/** a scene saved with its models and its scripts' files inside, as data URLs, given them as assets instead */
export function fromDataUrls(node) {
  const url = node.args?.url
  if (typeof url === 'string' && url.startsWith('data:')) node.args.url = addAsset(decoded(url).bytes, url.includes('gltf+json') ? 'gltf' : 'glb')
  for (const script of node.scripts ?? [])
    for (const [name, file] of Object.entries(script.assets ?? {}))
      if (file?.startsWith?.('data:')) {
        const { bytes, ext } = decoded(file)
        script.assets[name] = addAsset(bytes, ext)
      }
  for (const c of node.children ?? []) fromDataUrls(c)
  return node
}
