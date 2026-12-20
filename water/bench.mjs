// Water parity benchmark, not part of the gate: the original WebGL Water (served from a local clone) against the port on
// WebGPU and WebGL2, at the same canvas sizes, camera, drops and sphere path, in the owner's Chrome on the fast GPU.
// GPU ms per frame from timer queries (EXT_disjoint_timer_query[_webgl2]) or WebGPU timestamps around each submit;
// CPU ms is the mean time spent in the frame's callbacks. GPU medians and 10th percentiles over many frames: ANGLE's
// TIME_ELAPSED also counts the wait for the swap chain, so a WebGL frame's low percentile is its work.
// --passes times each bind, clear and draw of a WebGL frame, and each render pass of a WebGPU one, on its own; --shots saves side by side pictures and their difference.
// pool-webgpu and pool-webgl run the editor's Pool (water) template, its one view maximized at the same size, drops and
// path mirrored in z (the editor's world is left-handed).
//   node water/bench.mjs [--frames 600] [--rounds 2] [--shots out-dir] [--passes] [--only original,webgpu,webgl,pool-webgpu,pool-webgl]
// WATER_ORIGINAL: the clone (default: the scratch clone); SDF_EDITOR: the dev server (default localhost:5542).
import { createServer } from 'http'
import { readFile, mkdir, writeFile } from 'fs/promises'
import { existsSync } from 'fs'
import { extname, join, resolve } from 'path'

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i < 0 ? fallback : process.argv[i + 1]
}
const FRAMES = +arg('frames', 600)
const WARMUP = 120
const ROUNDS = +arg('rounds', 2)
const SHOTS = arg('shots', null)
const PASSES = process.argv.includes('--passes')
const SHOT_FRAMES = 90
const ONLY = arg('only', 'original,webgpu,webgl').split(',')
const SIZES = [[1280, 720], [1920, 1080]]
const ORIGINAL = process.env.WATER_ORIGINAL ?? 'C:/Users/nifty/AppData/Local/Temp/claude/s/040472516592/scratchpad/src-water/webgl-water'
const EDITOR = process.env.SDF_EDITOR ?? 'http://localhost:5542/sdf-editor'
const BROWSER = process.env.AYA_BROWSER_MODULE ?? 'C:/Users/nifty/Documents/dev/Aya/scripts/browser.mjs'
// the original's help panel takes 300 px and its canvas 20 more
const HELP = 320

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg' }
function serve(dir) {
  const server = createServer(async (req, res) => {
    try {
      const file = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/$/, '/index.html'))
      const body = await readFile(file)
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body)
    } catch {
      res.writeHead(404).end()
    }
  })
  return new Promise((done) => server.listen(0, () => done(server)))
}

// runs in each page before its scripts: seeded Math.random, GPU timers, and frames that run free or only when pumped
function instrument({ hold, passes }) {
  let seed = 1
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  addEventListener('unhandledrejection', (e) => console.error(`unhandled: ${e.reason?.stack ?? e.reason}`))
  addEventListener('error', (e) => console.error(`error: ${e.error?.stack ?? e.message}`))
  const stats = (window.__stats = { gpu: [], cpu: [], passes: {}, frame: 0, gpuName: '' })
  const timers = { begin() {}, end() {} }

  const getContext = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    const gl = getContext.call(this, type, options)
    // the latest context is timed (the original's float-linear polyfill makes a throwaway one first)
    if (!gl || !/webgl/.test(type) || timers.gl === gl) return gl
    timers.gl = gl
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    stats.gpuName = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''
    stats.samples = gl.getParameter(gl.SAMPLES)
    const webgl2 = type === 'webgl2'
    const ext = gl.getExtension(webgl2 ? 'EXT_disjoint_timer_query_webgl2' : 'EXT_disjoint_timer_query')
    if (!ext) return gl
    const make = () => (webgl2 ? gl.createQuery() : ext.createQueryEXT())
    const begin = (q) => (webgl2 ? gl.beginQuery(ext.TIME_ELAPSED_EXT, q) : ext.beginQueryEXT(ext.TIME_ELAPSED_EXT, q))
    const end = () => (webgl2 ? gl.endQuery(ext.TIME_ELAPSED_EXT) : ext.endQueryEXT(ext.TIME_ELAPSED_EXT))
    const ready = (q) => (webgl2 ? gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE) : ext.getQueryObjectEXT(q, ext.QUERY_RESULT_AVAILABLE_EXT))
    const result = (q) => (webgl2 ? gl.getQueryParameter(q, gl.QUERY_RESULT) : ext.getQueryObjectEXT(q, ext.QUERY_RESULT_EXT))
    const free = []
    const waiting = []
    let segment = -1
    const open = (label) => {
      const q = free.pop() ?? make()
      begin(q)
      waiting.push({ q, label })
    }
    const collect = () => {
      const disjoint = gl.getParameter(ext.GPU_DISJOINT_EXT)
      while (waiting.length && ready(waiting[0].q)) {
        const { q, label } = waiting.shift()
        if (!disjoint && label === 'frame') stats.gpu.push(result(q) / 1e6)
        else if (!disjoint) (stats.passes[label] ??= []).push(result(q) / 1e6)
        free.push(q)
      }
    }
    // passes: each framebuffer bind, clear and draw in a frame timed on its own, labelled by order, call and viewport width
    let call = 'start'
    const label = () => `${segment} ${call} ${gl.getParameter(gl.VIEWPORT)[2]}`
    const split = (name, original) =>
      function (...args) {
        if (segment >= 0) {
          end()
          waiting.at(-1).label = label()
          segment++
          call = name
          open('next')
        }
        return original.apply(gl, args)
      }
    if (passes) for (const name of ['bindFramebuffer', 'clear', 'drawElements', 'drawArrays']) gl[name] = split(name, gl[name])
    timers.begin = () => {
      segment = 0
      call = 'start'
      open('frame')
    }
    timers.end = () => {
      end()
      if (passes) waiting.at(-1).label = label()
      segment = -1
      collect()
    }
    return gl
  }

  if (navigator.gpu) {
    const requestDevice = GPUAdapter.prototype.requestDevice
    GPUAdapter.prototype.requestDevice = async function (descriptor = {}) {
      const timed = this.features.has('timestamp-query')
      const features = [...new Set([...(descriptor.requiredFeatures ?? []), ...(timed ? ['timestamp-query'] : [])])]
      const device = await requestDevice.call(this, { ...descriptor, requiredFeatures: features })
      stats.gpuName = `${this.info?.vendor} ${this.info?.architecture} ${this.info?.description}`
      if (!timed) return device
      // per frame: a pair of stamps around each submit, then (passes) a pair inside each render pass, in encoding order
      const SUBMITS = 16
      const PASSES = passes ? 16 : 0
      const STAMPS = 2 * (SUBMITS + PASSES)
      const SLOTS = 8
      const set = device.createQuerySet({ type: 'timestamp', count: STAMPS * SLOTS })
      const slots = Array.from({ length: SLOTS }, (_, i) => ({
        base: STAMPS * i,
        resolved: device.createBuffer({ size: 8 * STAMPS, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }),
        read: device.createBuffer({ size: 8 * STAMPS, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }),
        busy: false,
      }))
      const submit = device.queue.submit.bind(device.queue)
      const stamp = (writes) => {
        const encoder = device.createCommandEncoder()
        encoder.beginComputePass({ timestampWrites: { querySet: set, ...writes } }).end()
        return encoder.finish()
      }
      let slot = null
      let used = 0
      let passed = 0
      device.queue.submit = (buffers) => {
        if (!slot || used === SUBMITS) return submit(buffers)
        const at = slot.base + 2 * used++
        submit([stamp({ beginningOfPassWriteIndex: at }), ...buffers, stamp({ endOfPassWriteIndex: at + 1 })])
      }
      if (passes) {
        const beginRenderPass = GPUCommandEncoder.prototype.beginRenderPass
        GPUCommandEncoder.prototype.beginRenderPass = function (descriptor) {
          if (!slot || passed === PASSES || descriptor.timestampWrites) return beginRenderPass.call(this, descriptor)
          const at = slot.base + 2 * (SUBMITS + passed++)
          return beginRenderPass.call(this, { ...descriptor, timestampWrites: { querySet: set, beginningOfPassWriteIndex: at, endOfPassWriteIndex: at + 1 } })
        }
      }
      timers.begin = () => {
        slot = slots.find((s) => !s.busy) ?? null
        used = passed = 0
      }
      timers.end = () => {
        if (!slot || !used) return
        const { base, resolved, read } = slot
        const encoder = device.createCommandEncoder()
        encoder.resolveQuerySet(set, base, STAMPS, resolved, 0)
        encoder.copyBufferToBuffer(resolved, 0, read, 0, 8 * STAMPS)
        submit([encoder.finish()])
        const done = slot
        const [count, passCount] = [used, passed]
        done.busy = true
        slot = null
        read.mapAsync(GPUMapMode.READ).then(() => {
          const t = new BigInt64Array(read.getMappedRange())
          const span = (i) => Number(t[2 * i + 1] - t[2 * i]) / 1e6
          let ms = 0
          for (let i = 0; i < count; i++) ms += span(i)
          stats.gpu.push(ms)
          for (let i = 0; i < passCount; i++) (stats.passes[`${i}`] ??= []).push(span(SUBMITS + i))
          read.unmap()
          done.busy = false
        })
      }
      return device
    }
  }

  // the scripted workload, the same each frame for both pages: a sphere circling and dipping, a drop every third frame
  const workload = (k) => {
    if (!window.bench?.ready) return
    window.bench.sphere(0.5 * Math.cos(k / 40), -0.45 + 0.35 * Math.sin(k / 23), 0.5 * Math.sin(k / 40))
    if (k % 3 === 0) window.bench.drop(0.7 * Math.cos(k * 0.37), 0.7 * Math.sin(k * 0.53))
  }
  const raf = window.requestAnimationFrame.bind(window)
  let queue = []
  let budget = 0
  let pumped = null
  window.requestAnimationFrame = (callback) => queue.push(callback)
  const tick = (time) => {
    if (queue.length && (!hold || budget > 0 || !window.bench?.ready)) {
      const callbacks = queue
      queue = []
      if (window.bench?.ready) workload(stats.frame++)
      timers.begin()
      const start = performance.now()
      for (const callback of callbacks) callback(time)
      stats.cpu.push(performance.now() - start)
      timers.end()
      if (hold && window.bench?.ready && --budget === 0) pumped?.()
    }
    raf(tick)
  }
  raf(tick)
  window.__pump = (n) => new Promise((done) => ((budget = n), (pumped = done)))
  // the original's globals as the harness's hooks, set up right after its own onload
  addEventListener('DOMContentLoaded', () =>
    addEventListener('load', () => {
      if (window.bench || !window.water) return
      window.bench = {
        engine: 'original',
        drop: (x, z) => window.water.addDrop(x, z, 0.03, 0.01),
        sphere: (x, y, z) => (window.center = new window.GL.Vector(x, y, z)),
        ready: true,
      }
    }),
  )
}

const quantile = (xs, q) => [...xs].sort((a, b) => a - b)[Math.floor(q * (xs.length - 1))] ?? NaN
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length

async function launch() {
  const args = ['--force_high_performance_gpu', '--enable-dawn-features=allow_unsafe_apis', '--enable-webgpu-developer-features', '--disable-dawn-features=timestamp_quantization', '--use-angle=d3d11']
  if (existsSync(BROWSER)) {
    const { realBrowser } = await import(`file:///${resolve(BROWSER).replace(/\\/g, '/')}`)
    return realBrowser({ intel: false, size: [2300, 1200], args })
  }
  const { chromium } = await import('playwright')
  const browser = await chromium.launch({ channel: 'chrome', headless: false, args: [...args, '--window-position=-32000,-32000', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] })
  return { browser, context: await browser.newContext() }
}

async function open(context, kind, [width, height], hold, url) {
  const page = await context.newPage()
  page.on('pageerror', (e) => console.log(`  [${kind}] ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && console.log(`  [${kind}] ${m.text()}`))
  const original = kind === 'original'
  const pool = kind.startsWith('pool-')
  // the editor's top bar and footer around the view
  await page.setViewportSize(pool ? { width: width + 4, height: height + 52 } : { width: width + (original ? HELP : 0), height })
  await page.addInitScript(instrument, { hold, passes: PASSES })
  await page.goto(original ? url : pool ? `${EDITOR}/?engine=${kind.slice(5)}` : `${EDITOR}/water/harness.html?engine=${kind}&size=${width}x${height}`)
  if (pool) await openPool(page, kind)
  await page.waitForFunction(() => window.bench?.ready, null, { timeout: 60000, polling: 100 }).catch(async (e) => {
    console.log(`  [${kind}] never ready:`, await page.evaluate(() => JSON.stringify({ bench: !!window.bench, water: !!window.water, state: document.readyState })))
    throw e
  })
  return page
}

// the Pool template, its scripts allowed, its view maximized at the original's camera and field of view
async function openPool(page, kind) {
  await page.waitForFunction(() => document.querySelector('[data-storage-status]') || document.querySelector('[data-start]'), null, { timeout: 60000 })
  const store = await page.evaluate(() => performance.getEntriesByType('resource').map((e) => e.name).find((n) => n.includes('/src/stores/scenes.js')))
  await page.evaluate(async (store) => {
    const { newScene, ui } = await import(store)
    ui.examples = false
    await newScene('POOL')
  }, store)
  await page.waitForSelector('[data-script-run]', { timeout: 30000 }).then((b) => b.click()).catch(() => {})
  await page.waitForFunction(() => window.__editor?.scene.metadata?.pool, null, { timeout: 60000 })
  // the start's examples may open after the scene
  await page.evaluate(async (store) => ((await import(store)).ui.examples = false), store)
  await page.evaluate(() => {
    const e = window.__editor
    e.ui.call('screen.screen_full_area', { area: [...e.viewports.views.keys()][0], use_hide_panels: true })
  })
  await page.waitForTimeout(500)
  await page.evaluate((engine) => {
    const e = window.__editor
    for (const v of e.viewports.views.values()) {
      const { width, height } = v.element.getBoundingClientRect()
      const c = v.camera
      c.setTarget(c.target.clone().set(0, -0.5, 0))
      Object.assign(c, { alpha: 1.213, beta: 1.134, radius: 4 })
      if (v.settings.camera) v.settings.camera.lens = 36 / (Math.tan(Math.PI / 8) * Math.max(1, width / height))
    }
    const pool = e.scene.metadata.pool
    window.bench = { engine, drop: (x, z) => pool.addDrop(x, -z, 0.03, 0.01), sphere: (x, y, z) => pool.setCentre([x, y, -z]) }
  }, kind)
  // the volumes baked and the shaders compiled
  await page.waitForFunction(() => window.__editor.scene.getMeshByName('pool-water')?.isVisible, null, { timeout: 120000, polling: 200 })
  await page.evaluate(() => (window.bench.ready = true))
}

async function measure(context, kind, size, url) {
  const page = await open(context, kind, size, false, url)
  await page.waitForFunction((n) => window.__stats.frame >= n, WARMUP, { timeout: 120000, polling: 100 })
  await page.evaluate(() => Object.assign(window.__stats, { gpu: [], cpu: [] }))
  await page.waitForFunction((n) => window.__stats.cpu.length >= n && (window.__stats.gpu.length >= n * 0.9 || Object.keys(window.__stats.passes).length > 0), FRAMES, { timeout: 300000, polling: 250 })
  const { gpu, cpu, gpuName, samples, passes } = await page.evaluate(() => window.__stats)
  await page.close()
  for (const [label, ms] of Object.entries(passes).filter(([, ms]) => ms.length > FRAMES / 2))
    console.log(`    pass ${label.padEnd(10)} median ${quantile(ms, 0.5).toFixed(4)} p10 ${quantile(ms, 0.1).toFixed(4)} ms (${ms.length})`)
  return { gpu: quantile(gpu, 0.5), gpuLow: quantile(gpu, 0.1), cpu: mean(cpu), gpuName, samples, frames: gpu.length }
}

async function shoot(context, kind, size, url) {
  const page = await open(context, kind, size, true, url)
  // the same scripted frames from the first, whatever ran before the page was ready
  await page.evaluate((n) => ((window.__stats.frame = 0), window.__pump(n)), SHOT_FRAMES)
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: size[0], height: size[1] } })
  await page.close()
  return png
}

// side by side, with the absolute difference (x4) on the right, and the mean difference per channel in 0-255
async function compare(context, pngs, file) {
  const page = await context.newPage()
  const result = await page.evaluate(async (urls) => {
    const images = await Promise.all(urls.map(async (u) => createImageBitmap(await (await fetch(u)).blob())))
    const [w, h] = [images[0].width, images[0].height]
    const canvas = new OffscreenCanvas(w * (images.length + 1), h)
    const c = canvas.getContext('2d')
    images.forEach((im, i) => c.drawImage(im, i * w, 0))
    const base = c.getImageData(0, 0, w, h)
    const diffs = []
    for (let i = 1; i < images.length; i++) {
      const other = c.getImageData(i * w, 0, w, h)
      const out = c.createImageData(w, h)
      let sum = 0
      for (let p = 0; p < base.data.length; p += 4) {
        for (let k = 0; k < 3; k++) {
          const d = Math.abs(base.data[p + k] - other.data[p + k])
          sum += d
          out.data[p + k] = Math.min(255, d * 4)
        }
        out.data[p + 3] = 255
      }
      diffs.push(sum / (w * h * 3))
      if (i === images.length - 1) c.putImageData(out, images.length * w, 0)
    }
    const blob = await canvas.convertToBlob({ type: 'image/png' })
    return { diffs, data: [...new Uint8Array(await blob.arrayBuffer())] }
  }, pngs.map((p) => `data:image/png;base64,${p.toString('base64')}`))
  await page.close()
  await writeFile(file, Buffer.from(result.data))
  return result.diffs
}

const server = await serve(ORIGINAL)
const url = `http://localhost:${server.address().port}/index.html`
const { browser, context } = await launch()
try {
  if (SHOTS) {
    await mkdir(SHOTS, { recursive: true })
    for (const size of SIZES) {
      const shots = []
      for (const kind of ONLY) shots.push(await shoot(context, kind, size, url))
      const file = join(SHOTS, `water-${size.join('x')}.png`)
      const diffs = await compare(context, shots, file)
      console.log(`${size.join('x')}: ${ONLY.join(' | ')} | diff of last; mean abs diff vs ${ONLY[0]}: ${diffs.map((d) => d.toFixed(2)).join(', ')} -> ${file}`)
    }
  } else {
    const rows = []
    for (let round = 0; round < ROUNDS; round++)
      for (const size of SIZES)
        for (const kind of ONLY) {
          const r = await measure(context, kind, size, url)
          rows.push({ round, size: size.join('x'), kind, ...r })
          console.log(`round ${round} ${size.join('x')} ${kind.padEnd(8)} GPU median ${r.gpu.toFixed(3)} p10 ${r.gpuLow.toFixed(3)} ms  CPU mean ${r.cpu.toFixed(3)} ms  (${r.frames} frames, ${r.samples ?? '-'} samples, ${r.gpuName})`)
        }
    console.log(JSON.stringify(rows))
  }
} finally {
  await browser.close()
  server.close()
}
