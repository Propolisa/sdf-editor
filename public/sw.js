// The installed editor's offline copy: pages from the network first, the rest from the cache first, each kept as fetched.
const CACHE = 'sdf-editor-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('sdf-editor-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})

const kept = async (request, response) => {
  if (response.ok) await (await caches.open(CACHE)).put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((r) => kept(request, r)).catch(() => caches.match(request).then((r) => r ?? caches.match('./'))))
    return
  }
  event.respondWith(caches.match(request).then((hit) => hit ?? fetch(request).then((r) => kept(request, r))))
})
