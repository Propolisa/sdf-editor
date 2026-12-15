// Every op of src/sdf/ops on the same random points and arguments: its WGSL on WebGPU and GLSL on WebGL 2 (in Chrome,
// against the dev server) and its generated JS on the CPU, each against the library's earlier WGSL body where the op
// keeps that body's arguments. node tests/sdf-ops.mjs [server, default http://localhost:5540/sdf-editor/spa/]
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { readModule, printModule, closure } from '../src/sdf/dialect/compile.js'
import { wgsl } from '../src/sdf/dialect/wgsl.js'
import { glsl } from '../src/sdf/dialect/glsl.js'

const root = resolve(import.meta.dirname, '..')
const FILES = ['shapes', 'combine', 'warps', 'bunny']
const COUNT = 2048
const FLOATS = { f32: 1, vec2: 2, vec3: 3, vec4: 4 }

// the earlier library's WGSL bodies by name, as its file declared them
function earlier() {
  let s = readFileSync(resolve(root, 'src/lib/sd-lib.js'), 'utf8')
  s = s.slice(s.indexOf('let SD_LIB = '), s.indexOf('// Define sets of contextual'))
  const lib = new Function(s.replace('let SD_LIB =', 'return'))()
  return Object.assign({}, ...Object.values(lib))
}

// (a seeded generator, so a failure repeats)
let seed = 7
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
const between = (a, b) => a + (b - a) * random()
const unit = (n) => {
  const v = Array.from({ length: n }, () => between(-1, 1))
  const l = Math.hypot(...v)
  return v.map((x) => x / l)
}
// an argument by its name: sizes and periods positive, directions of unit length, sin and cos of one angle
function argument(name, type, op) {
  const n = FLOATS[type]
  if (name === 'sincos') {
    const a = between(0.2, 1.3)
    return [Math.sin(a), Math.cos(a)]
  }
  if (['n', 'e'].includes(name)) return unit(n)
  if (op === 'sdRoundVerticalCone' && name === 'h') return [between(1.0, 1.5)]
  if (op.startsWith('op') && ['d1', 'd2', 'd'].includes(name)) return [between(-1, 1)]
  if (name === 'p') return Array.from({ length: n }, () => between(-1.6, 1.6))
  if (['b', 'r', 'h', 'c', 'lim', 'R', 's', 'k'].includes(name) || n === 1) return Array.from({ length: n }, () => between(0.15, 1.1))
  return Array.from({ length: n }, () => between(-1, 1))
}

const modules = Object.fromEntries(FILES.map((f) => [f, readModule(readFileSync(resolve(root, `src/sdf/ops/${f}.js`), 'utf8'))]))
const old = earlier()
const cases = []
const cpu = {}
for (const [file, module] of Object.entries(modules)) {
  const js = await import(`../src/sdf/gen/${file}.cpu.js`)
  for (const fn of module.functions.filter((f) => f.exported && f.returns === 'f32')) {
    const names = closure(module, [fn.name])
    const code = (target) => {
      const { constants, functions } = printModule(module, target, names)
      return [...constants, ...functions].join('\n')
    }
    const width = fn.params.reduce((s, p) => s + FLOATS[p.type], 0)
    const data = []
    for (let i = 0; i < COUNT; i++) for (const p of fn.params) data.push(...argument(p.name, p.type, fn.name))
    const f32 = Float32Array.from(data)
    cpu[fn.name] = Array.from({ length: COUNT }, (_, i) => js[fn.name](...f32.subarray(i * width, (i + 1) * width)))
    const before = old[fn.name]
    const same = before && before.returns === 'f32' && Object.keys(before.args).length === fn.params.length && Object.entries(before.args).every(([n, t], i) => fn.params[i].name === n && t.replace(/f$/, '') === fn.params[i].type.replace(/^f32$/, 'f32'))
    const reference = same
      ? `fn ref_${fn.name}(${Object.entries(before.args).map(([n, t]) => `${n}: ${t}`).join(', ')}) -> ${before.returns} {\n${before.body}\n}`
      : null
    cases.push({ name: fn.name, params: fn.params, width, data: Array.from(f32), wgsl: code(wgsl), glsl: code(glsl), reference })
  }
}

const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
const page = await browser.newPage()
await page.goto(process.argv[2] ?? 'http://localhost:5540/sdf-editor/spa/')
const { adapter, out } = await page.evaluate(async (cases) => (await import(new URL('tests/sdf-ops.page.js', location.href).href)).run(cases), cases)
await browser.close()

// (f32 against f32: one part in 1e5 of the value's size; the CPU's f64 against the GPU's f32: one part in 1e3)
const worst = (a, b, tolerance) => {
  let most = 0
  let at = -1
  for (let i = 0; i < a.length; i++) {
    if (Number.isNaN(a[i]) && Number.isNaN(b[i])) continue
    const gap = Math.abs(a[i] - b[i]) / (1 + Math.abs(b[i]))
    if (!(gap <= most)) [most, at] = [Number.isNaN(gap) ? Infinity : gap, i]
  }
  return { most, at, ok: most <= tolerance }
}
let failed = 0
const rows = []
for (const c of cases) {
  const r = out[c.name]
  const errors = ['wgsl', 'glsl', 'reference'].filter((k) => r[k]?.error).map((k) => `${k}: ${r[k].error}`)
  if (errors.length) {
    failed++
    rows.push(`FAIL ${c.name}: ${errors.join(' | ')}`)
    continue
  }
  const checks = {
    'glsl/wgsl': worst(r.glsl.values, r.wgsl.values, 1e-4),
    'cpu/wgsl': worst(cpu[c.name], r.wgsl.values, 1e-3),
    ...(r.reference && { 'wgsl/earlier': worst(r.wgsl.values, r.reference.values, 1e-5) }),
  }
  const bad = Object.entries(checks).filter(([, w]) => !w.ok)
  if (bad.length) failed++
  rows.push(`${bad.length ? 'FAIL' : 'ok  '} ${c.name.padEnd(22)} ${Object.entries(checks).map(([k, w]) => `${k} ${w.most.toExponential(1)}`).join('  ')}${r.reference ? '' : '  (no earlier body to match)'}`)
}
console.log(`on ${adapter}\n${rows.join('\n')}`)
if (failed) {
  console.log(`${failed} of ${cases.length} ops differ`)
  process.exit(1)
}
console.log(`sdf ops: all ${cases.length} agree`)
