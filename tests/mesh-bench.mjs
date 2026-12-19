// GPU time per pass of the program mesher, best of a few runs, by hand (not in the gate).
// node tests/mesh-bench.mjs ['{"scenes":[...],"points":[...],"update":{...}}'] [gate server]
import { chromium } from 'playwright'

const options = { scenes: ['LpMonument', 'SophieSculpted', 'ScTeapot', 'BLOBBY'], points: [128, 256, 512], ...JSON.parse(process.argv[2] ?? '{}') }
const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
const page = await browser.newPage()
await page.goto(process.argv[3] ?? 'http://localhost:5542/sdf-editor/')
const rows = await page.evaluate(async (o) => (await import(new URL('tests/mesh-bench.page.js', location.href).href)).run(o), options)
await browser.close()
for (const r of rows) {
  if (r.error) console.log(`${r.name.padEnd(15)} ${String(r.points).padStart(3)} ERROR ${r.error}`)
  else console.log(`${r.name.padEnd(15)} ${String(r.points).padStart(3)} L ${r.lipschitz.toPrecision(3)} ${r.total.toFixed(2).padStart(7)} ms, ${r.triangles} triangles (${r.untimed} untimed, ${r.wall.toFixed(1)} ms wall) [${Object.entries(r.passes ?? {}).map(([k, v]) => `${k} ${v.toFixed(2)}`).join(', ')}]`)
}
