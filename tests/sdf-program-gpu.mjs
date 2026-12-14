// Each example scene's program on the GPU, by the interpreter and by the specialised shader, as WGSL on WebGPU and
// GLSL on WebGL 2, against its CPU evaluation: distance, colour and shape id per point.
// node tests/sdf-program-gpu.mjs [dev server, default http://localhost:5540/sdf-editor/spa/]
import { chromium } from 'playwright'
import { compile, image } from '../src/sdf/program.js'
import { evaluate } from '../src/sdf/evaluate.js'
import { interpreter, specialised } from '../src/sdf/shader.js'
import { wgsl } from '../src/sdf/dialect/wgsl.js'
import { glsl } from '../src/sdf/dialect/glsl.js'
import { SCENES } from '../src/lib/scenes.js'

const FILES = ['shapes', 'combine', 'warps', 'bunny']
const library = (target) => Promise.all(FILES.map((f) => import(`../src/sdf/gen/${f}.${target}.js`)))
const W = await library('wgsl')
const G = await library('glsl')
const COUNT = 4096

let seed = 5
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
const cases = []
const cpu = {}
for (const [name, scene] of Object.entries(SCENES)) {
  const program = compile(scene)
  const points = Float32Array.from({ length: 3 * COUNT }, () => (random() - 0.5) * 8)
  const distances = new Float64Array(COUNT)
  const colours = new Float64Array(5 * COUNT)
  evaluate(program, points, distances, colours)
  cpu[name] = { distances, colours }
  const common = { image: { ...image(program), data: Array.from(image(program).data) }, points: Array.from(points) }
  cases.push({ name: `${name} interpreter`, scene: name, wgsl: interpreter(wgsl, W, program.ops), glsl: interpreter(glsl, G, program.ops), ...common })
  cases.push({ name: `${name} specialised`, scene: name, wgsl: specialised(wgsl, W, program), glsl: specialised(glsl, G, program), ...common })
}

const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
const page = await browser.newPage()
await page.goto(process.argv[2] ?? 'http://localhost:5540/sdf-editor/spa/')
const out = await page.evaluate(async (cases) => (await import(new URL('tests/sdf-program.page.js', location.href).href)).run(cases), cases)
await browser.close()

let failed = 0
for (const c of cases) {
  for (const target of ['wgsl', 'glsl']) {
    const r = out[c.name][target]
    if (r.error) {
      failed++
      console.log(`FAIL ${c.name} ${target}: ${r.error.slice(0, 400)}`)
      continue
    }
    const { distances, colours } = cpu[c.scene]
    let distance = 0
    let colour = 0
    let ids = 0
    for (let i = 0; i < COUNT; i++) {
      const v = r.values.slice(6 * i, 6 * i + 6)
      distance = Math.max(distance, Math.abs(v[0] - distances[i]) / (1 + Math.abs(distances[i])))
      for (let k = 0; k < 4; k++) colour = Math.max(colour, Math.abs(v[1 + k] - colours[5 * i + k]))
      if (v[5] !== colours[5 * i + 4]) ids++
    }
    // (an id may differ where two shapes are within float error of equal distance)
    const ok = distance < 1e-4 && colour < 1e-3 && ids <= 2
    if (!ok) failed++
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${c.name.padEnd(22)} ${target} distance ${distance.toExponential(1)} colour ${colour.toExponential(1)} ids differing ${ids}`)
  }
}
if (failed) process.exit(1)
console.log('sdf programs: all agree')
