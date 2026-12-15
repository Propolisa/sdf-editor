// Each scene's pruned program on the GPU (tests/prune.page.js): in a near cell identical to the program without
// cells (distance, colour and id), in a far cell a bound that keeps the sign and is no further from the surface, and
// close to the CPU's pruned answer.
// node tests/prune-gpu.mjs [dev server, default http://localhost:5540/sdf-editor/spa/] [scene ...]
import { chromium } from 'playwright'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const [url = 'http://localhost:5540/sdf-editor/spa/', ...only] = process.argv.slice(2)
const names = only.length ? only : Object.keys({ ...SCENES, ...IMPORTED })
const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu', '--use-webgpu-power-preference=default-low-power'] })
const page = await browser.newPage()
page.on('pageerror', (e) => console.log('pageerror', e.message))
await page.goto(url)
const out = await page.evaluate(async (names) => (await import(new URL('tests/prune.page.js', location.href).href)).run(names), names)
await browser.close()
console.log('adapter', out.adapter)
let failed = 0
for (const name of names) {
  for (const [form, r] of Object.entries(out[name].results)) {
    const ok = !r.error && !r.differ && !r.beyond && r.fromCpu < 1e-4
    if (!ok) failed++
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(11)} ${form.padEnd(16)} ${r.error ? r.error.slice(0, 300) : `${r.differ} differ, ${r.beyond} far bounds beyond, ${r.fromCpu.toExponential(1)} from the CPU${r.ms ? `, built in ${r.ms} ms` : ''}${r.example ? ' ' + JSON.stringify(r.example) : ''}`}`)
  }
}
if (failed) process.exit(1)
console.log('pruned programs: all agree')
