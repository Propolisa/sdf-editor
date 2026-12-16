// Monument orbited at about 720p, once with every optimisation on and once with each switched off: median and p90
// frame time, the march's and the main pass's GPU time, the share of full resolution marched, and steps.
// node scripts/monument-profile.mjs [dev or gate server, default http://localhost:5542/sdf-editor/] [seconds a run]
// SCENE=PBR_GALLERY profiles another scene, SHADING=rendered another shading, ONLY=1 the run with all on alone
const { realBrowser } = await import('file:///C:/Users/nifty/Documents/dev/Aya/scripts/browser.mjs')

const [url = 'http://localhost:5542/sdf-editor/', seconds = '5'] = process.argv.slice(2)
// GPU=intel profiles on the iGPU; by default Chrome picks, as the owner's does (the NVIDIA card here)
const { browser, page } = await realBrowser({ size: [1700, 1000], viewport: { width: 1700, height: 1000 }, deviceScaleFactor: 1, intel: process.env.GPU === 'intel' })
page.on('pageerror', (e) => console.log('pageerror', e.message))
await page.goto(url)
await page.waitForFunction(() => document.querySelector('[data-storage-status]')?.textContent.includes('Untitled') || document.querySelector('[data-start]'), null, { timeout: 60000 })
const store = await page.evaluate(() => performance.getEntriesByType('resource').map((e) => e.name).find((n) => n.includes('/src/stores/scenes.js')))
await page.evaluate(async ([store, scene]) => {
  const { newScene, ui } = await import(store)
  ui.examples = false
  await newScene(scene)
}, [store, process.env.SCENE ?? 'LpMonument'])
await page.waitForFunction(() => window.__editor?.scene.getEngine().scenes.includes(window.__editor.scene) && window.__editor.raymarcher.stats().shader !== 'compiling', null, { timeout: 180000 })
// the view at 1280 x 720, the rest of the page as it is
await page.addStyleTag({ content: '#canvas { width: 1280px !important; height: 720px !important; }' })
await page.evaluate((shading) => {
  window.__editor.scene.getEngine().resize()
  window.__editor.scene.getEngine().enableGPUTimingMeasurements = true
  window.__editor.global_settings.display.shading = shading
  window.__editor.global_settings.display.target_fps = 120
  // framed on the Monument, filling the view as one would work on it
  const { camera, raymarcher } = window.__editor
  // a scene without a bound (an endless floor) keeps its own view
  const bound = raymarcher.program().bound
  if (!bound) return
  const [x, y, z, r] = bound
  camera.target.set(x, y, z)
  camera.radius = 1.2 * r
  camera.beta = 1.1
}, process.env.SHADING ?? 'solid')
await page.waitForTimeout(3000)

const ON = { prune: true, own: true, dynamic: true, temporal: true, edges: true, warm: true, ao: true, refine: true, volume: true, pbr: true }
// BASE='{"dynamic":false}' holds options for every run; RUNS=pbr,volume switches off only those
const BASE = JSON.parse(process.env.BASE ?? '{}')
// not pruning a long program outlasts the GPU's watchdog
const runs = [['all on', {}], ...(process.env.ONLY ? [] : Object.keys(ON).filter((k) => k !== 'prune' && (!process.env.RUNS || process.env.RUNS.split(',').includes(k))).map((k) => [`${k} off`, { [k]: false }]))]
console.log('run'.padEnd(16), 'fps', 'median ms', 'p90 ms', 'march GPU ms', 'light GPU ms', 'main GPU ms', 'share', 'measured ms', 'shader')
for (const [name, change] of runs) {
  const r = await page.evaluate(
    async ([options, seconds]) => {
      const { camera, raymarcher, global_settings, scene } = window.__editor
      Object.assign(global_settings.display.optimise, options)
      await new Promise((done) => setTimeout(done, 1500))
      const frames = [], march = [], light = [], main = [], share = [], took = [], trace = []
      const engine = scene.getEngine()
      const full = engine.getRenderWidth() * engine.getRenderHeight()
      let last = performance.now()
      const end = last + seconds * 1000
      await new Promise((done) => {
        const tick = (now) => {
          frames.push(now - last)
          last = now
          camera.alpha += 0.01
          const s = raymarcher.stats()
          if (s.gpu.march) march.push(s.gpu.march / 1e6)
          if (s.gpu.light) light.push(s.gpu.light / 1e6)
          const m = engine.gpuTimeInFrameForMainPass?.counter.current
          if (m) main.push(m / 1e6)
          share.push((s.size.width * s.size.height) / full)
          const t = raymarcher.gpuTime()
          if (t) took.push(t)
          trace.push(`${raymarcher.adaptive.share().toFixed(2)}${raymarcher.adaptive.edges() ? 'e' : ''}:${(t ?? 0).toFixed(1)}`)
          now < end ? requestAnimationFrame(tick) : done()
        }
        requestAnimationFrame(tick)
      })
      const q = (a, f) => (a.length ? [...a].sort((x, y) => x - y)[Math.floor(f * (a.length - 1))] : NaN)
      return { fps: frames.length / seconds, median: q(frames, 0.5), p90: q(frames, 0.9), march: q(march, 0.5), light: q(light, 0.5), main: q(main, 0.5), share: q(share, 0.5), took: q(took, 0.5), trace: trace.filter((_, i) => i % Math.ceil(trace.length / 24) === 0).join(' '), shader: raymarcher.stats().shader }
    },
    [{ ...ON, ...BASE, ...change }, Number(seconds)],
  )
  console.log(name.padEnd(16), r.fps.toFixed(0), r.median.toFixed(2), r.p90.toFixed(2), r.march.toFixed(2), r.light.toFixed(2), r.main.toFixed(2), r.share.toFixed(2), r.took.toFixed(2), r.shader)
  // TRACE=1: the share (e: edges on) and the measured ms through the run
  if (process.env.TRACE) console.log('  ', r.trace)
  if (process.env.OUT) await page.screenshot({ path: `${process.env.OUT}/monument-${name.replace(' ', '-')}.png`, clip: { x: 0, y: 0, width: 1280, height: 720 } })
}
await browser.close()
