// The editor's view on WebGPU, by the structure's own shader and by the interpreter: the own shader passes its
// self-test, a selected shape is outlined in the selection's orange, X-ray outlines it in Wireframe, and node icons
// drawn on the same engine leave the view's march as it was.
// node tests/view.mjs [gate server, default http://localhost:5542/sdf-editor/]
import { chromium } from 'playwright'

const URL_ = process.argv[2] ?? 'http://localhost:5542/sdf-editor/'
const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
let failed = 0
const check = (ok, what) => {
  if (!ok) failed++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`)
}

// pixels of the view in the selection's oranges
async function orange(page) {
  const box = await page.locator('canvas').first().boundingBox()
  const png = (await page.screenshot({ clip: box })).toString('base64')
  return page.evaluate(async (png) => {
    const image = new Image()
    image.src = `data:image/png;base64,${png}`
    await image.decode()
    const canvas = new OffscreenCanvas(image.width, image.height)
    const context = canvas.getContext('2d')
    context.drawImage(image, 0, 0)
    const { data } = context.getImageData(0, 0, image.width, image.height)
    let n = 0
    for (let i = 0; i < data.length; i += 4) if (data[i] > 200 && data[i + 1] > 60 && data[i + 1] < 190 && data[i + 2] < 90) n++
    return n
  }, png)
}

// frames for the view to draw what changed
const settle = (page) => page.evaluate(() => new Promise((r) => { let n = 20; const step = () => (--n ? requestAnimationFrame(step) : r()); requestAnimationFrame(step) }))

for (const own of [true, false]) {
  const path = own ? 'own shader' : 'interpreter'
  const page = await browser.newPage({ viewport: { width: 1400, height: 860 } })
  await page.goto(`${URL_}?engine=webgpu${own ? '' : '&own=0'}`)
  await page.locator('[data-start]').getByText('Fish', { exact: true }).first().click({ timeout: 60000 })
  await page.waitForFunction(() => { let f = false; window.__editor?.sdf?.()?.traverse((n) => { f ||= n.name === 'Eye right' }); return f }, null, { timeout: 60000 })
  const drawn = await page.waitForFunction((own) => window.__editor.raymarcher.drawing() === (own ? 'own' : 'general'), own, { timeout: 60000 }).then(() => true, () => false)
  check(drawn, `${path} draws${drawn ? '' : `: ${JSON.stringify(await page.evaluate(() => window.__editor.raymarcher.stats().check))}`}`)
  const select = (name, shading) => page.evaluate(([name, shading]) => {
    const e = window.__editor
    e.global_settings.display.shading = shading
    const ids = []
    e.sdf().traverse((n) => n.name === name && ids.push(n.id))
    e.state.selection = ids
    e.state.selected_shape_id = ids[0]
  }, [name, shading])
  await select('', 'solid')
  await settle(page)
  const none = await orange(page)
  await select('Belly', 'solid')
  await settle(page)
  check((await orange(page)) > none + 100, `${path}: a selected shape is outlined`)
  await select('Eye right', 'wireframe')
  await settle(page)
  check((await orange(page)) > none + 100, `${path}: X-ray outlines the selection in Wireframe`)

  if (own) {
    await select('', 'solid')
    await settle(page)
    const same = await page.evaluate(async () => {
      const e = window.__editor
      const r = e.raymarcher
      const before = (await r.pixels()).data
      const { createNodeIcons } = await import(new URL('src/lib/node-icons.js', location.href).href)
      const icons = createNodeIcons({ engine: e.scene.getEngine(), sdf: e.sdf(), march: () => e.global_settings.display.raymarch })
      const drawn = new Promise((resolve) => icons.events.addEventListener('icons', resolve, { once: true }))
      let differing = 0
      const until = performance.now() + 20000
      let done = false
      drawn.then(() => (done = true))
      while (!done && performance.now() < until) {
        r.march(true)
        await new Promise(requestAnimationFrame)
        const after = (await r.pixels()).data
        for (let i = 2; i < before.length; i += 4) if (before[i] !== after[i]) differing++
      }
      icons.dispose()
      return { done, differing }
    })
    check(same.done && same.differing === 0, `node icons leave the view's march as it was (${same.differing} pixels differ${same.done ? '' : ', no icons drawn'})`)
    // the self-test draws into a square target: a march with one bound sees the view as the view does
    const squared = await page.evaluate(async () => {
      const r = window.__editor.raymarcher
      const engine = window.__editor.scene.getEngine()
      r.march(true)
      const before = (await r.pixels()).data
      const square = engine.createRenderTargetTexture({ width: 48, height: 48 }, {})
      if (!window.__control) engine.bindFramebuffer(square)
      r.march(true)
      if (!window.__control) engine.unBindFramebuffer(square)
      square.dispose()
      const after = (await r.pixels()).data
      let differing = 0
      for (let i = 2; i < before.length; i += 4) if (before[i] !== after[i]) differing++
      return differing
    })
    check(squared === 0, `a march with a square target bound draws the view's aspect (${squared} pixels differ)`)
  }
  await page.close()
}
await browser.close()
if (failed) process.exit(1)
console.log('view: selection and shaders agree')
