// Draws the gallery's picture of each built-in scene, the whole scene as the Properties preview frames it, into
// public/examples/<key>.jpg, each from the same view.
// node scripts/example-pictures.mjs [gate server, default http://localhost:5542/sdf-editor/] [--headed] [key ...]
// --headed: in Chrome off the screen (Aya's realBrowser), for scenes headless Chromium cannot draw in time
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const { realBrowser } = await import('file:///C:/Users/nifty/Documents/dev/Aya/scripts/browser.mjs')

const args = process.argv.slice(2)
const headed = args.includes('--headed') && args.splice(args.indexOf('--headed'), 1).length > 0
const [url = 'http://localhost:5542/sdf-editor/', ...only] = args
// every picture's view: three quarters round from the front, 25 degrees above the ground
const AZIMUTH = 35
const ELEVATION = 25
const out = resolve(import.meta.dirname, '../public/examples')
mkdirSync(out, { recursive: true })

const headless = () => chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
// a fresh browser each, so a heavy scene cannot hold up the next
let browser
async function opened() {
  await browser?.close()
  let page
  if (headed) ({ browser, page } = await realBrowser({ size: [1280, 800], viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }))
  else {
    browser = await headless()
    page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 })
  }
  page.on('pageerror', (e) => console.log('pageerror', e.message))
  await page.goto(url)
  await page.waitForFunction(() => document.querySelector('[data-storage-status]')?.textContent.includes('Untitled') || document.querySelector('[data-start]'), null, { timeout: 60000 })
  // the store as the page loaded it (the dev server may stamp its URL)
  const store = await page.evaluate(() => performance.getEntriesByType('resource').map((e) => e.name).find((n) => n.includes('/src/stores/scenes.js')))
  return { page, store }
}

let { page, store } = await opened()
const keys = only.length ? only : await page.evaluate(async (store) => (await import(store)).EXAMPLES.map((e) => e.key), store)
for (const key of keys) {
  try {
    await page.evaluate(async ([store, key]) => {
      const { newScene, ui } = await import(store)
      ui.examples = false
      await newScene(key)
    }, [store, key])
    await page.locator('[data-outliner] [role=treeitem]').first().waitFor({ timeout: 120000 })
    // the scene rebuilds on load: wait for the live one
    await page.waitForFunction(() => window.__editor?.scene.getEngine().scenes.includes(window.__editor.scene))
    await page.waitForTimeout(1000)
    await page.evaluate(([azimuth, elevation]) => {
      const { camera } = window.__editor
      camera.alpha = ((azimuth - 90) * Math.PI) / 180
      camera.beta = ((90 - elevation) * Math.PI) / 180
    }, [AZIMUTH, ELEVATION])
    await page.locator('[data-outliner] [role=treeitem]').first().click({ timeout: 120000 })
    // a big scene prepares its cells before it draws
    await page.locator('.view-notice').waitFor({ state: 'detached', timeout: 180000 })
    // and the preview draws once its subtree's cells come: more of it than the waiting note covers
    await page.waitForFunction(() => {
      const canvas = document.querySelector('.node-preview canvas')
      const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height)
      let drawn = 0
      for (let i = 0; i < data.length; i += 4) drawn += Math.abs(data[i] - data[0]) + Math.abs(data[i + 1] - data[1]) + Math.abs(data[i + 2] - data[2]) > 24
      // a sparse scene (the Library's wall of ops) covers less
      return drawn > (data.length / 4) * 0.02
    }, null, { timeout: 180000, polling: 1000 })
    await page.waitForTimeout(4000)
    const box = await page.locator('.node-preview canvas').boundingBox()
    const side = Math.min(box.width, box.height)
    const clip = { x: box.x + (box.width - side) / 2, y: box.y + (box.height - side) / 2, width: side, height: side }
    await page.screenshot({ path: `${out}/${key}.jpg`, type: 'jpeg', quality: 82, clip, timeout: 90000 })
    console.log(key)
  } catch (e) {
    console.log(key, 'failed:', e.message.split('\n')[0])
  }
  ;({ page, store } = await opened())
}
await browser.close()
