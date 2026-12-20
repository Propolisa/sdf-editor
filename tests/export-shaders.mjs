// Every export (src/sdf/export.js) as its platform runs it: Shadertoy's GLSL in WebGL 2 under its uniforms and main
// wrapper, compute.toys' WGSL in WebGPU under its prelude, in a headed browser off the screen. Each form's map(p) and
// colourAt(p) against the CPU evaluator at points, and each shaded and normals picture against the editor's own
// drawing of the program (its specialised shader and raymarch) from the same camera. Writes a contact sheet.
// node tests/export-shaders.mjs [gate server, default http://localhost:5542/sdf-editor/] [--sheet file.png] [--quick] [scene ...]
// --quick: the gate's check, Showcase shaded inlined with colours and by the interpreter on both platforms
import { compile } from '../src/sdf/program.js'
import { evaluate } from '../src/sdf/evaluate.js'
import { specialised } from '../src/sdf/shader.js'
import { glsl } from '../src/sdf/dialect/glsl.js'
import { LIBRARY as G } from '../src/sdf/gen/library.glsl.js'
import { CODE as RAYMARCH } from '../src/sdf/gen/raymarch.glsl.js'
import { exportScene, framing, FORMS, PLATFORMS, VIEWS } from '../src/sdf/export.js'
import { skyCode, worldUniforms } from '../src/sdf/world.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const BROWSER = 'C:/Users/nifty/Documents/dev/Aya/scripts/browser.mjs'
const args = process.argv.slice(2)
const sheetAt = args.indexOf('--sheet')
const sheetFile = sheetAt >= 0 ? args.splice(sheetAt, 2)[1] : null
const quick = args.includes('--quick') && args.splice(args.indexOf('--quick'), 1).length > 0
const [url = 'http://localhost:5542/sdf-editor/', ...only] = args
const [WIDTH, HEIGHT, COUNT] = [240, 180, 4096]

// smooth combines, warps and a rounded Bézier, none of which the built-in scenes hold
const at = (t) => ({ op: 'opTranslate', args: { t } })
const shape = (op, args, material, modifiers = []) => ({ op, args, material, modifiers, children: [] })
const SHOWCASE = {
  op: 'opSmoothUnion',
  name: 'Showcase',
  args: { k: 0.08 },
  modifiers: [],
  children: [
    shape('sdBezier', { A: [-0.6, -0.3, 0], B: [0, 0.6, 0], C: [0.6, -0.3, 0] }, { r: 0.9, g: 0.5, b: 0.1, a: 1 }, [{ op: 'opRound', args: { r: 0.06 } }]),
    shape('sdBox', { b: [0.12, 0.3, 0.12] }, { r: 0.2, g: 0.5, b: 0.9, a: 1 }, [at([0, -0.2, 0.25]), { op: 'opTwist', args: { k: 4 } }]),
    {
      op: 'opSmoothSubtract',
      name: 'Cut ring',
      args: { k: 0.04 },
      modifiers: [at([0, 0.25, -0.2]), { op: 'opRotateX', args: { a: 0.6 } }],
      children: [
        shape('sdTorus', { R: 0.3, r: 0.07 }, { r: 0.3, g: 0.8, b: 0.4, a: 1 }, [{ op: 'opElongate', args: { h: [0.1, 0, 0] } }]),
        shape('sdSphere', { r: 0.15 }, { r: 1, g: 1, b: 1, a: 1 }, [at([0.3, 0, 0])]),
      ],
    },
    {
      op: 'opUnion',
      name: 'Eyes',
      args: {},
      modifiers: [{ op: 'opSymmetryX' }, at([0.35, 0.45, 0.2]), { op: 'opScale', args: { s: 0.5 } }],
      children: [shape('sdSphere', { r: 0.12 }, { r: 0.1, g: 0.1, b: 0.1, a: 1 }), shape('sdCapsule', { a: [0, 0, 0], b: [0, 0.3, 0], r: 0.04 }, { r: 0.8, g: 0.1, b: 0.1, a: 1 })],
    },
  ],
}
const imported = (name) => IMPORTED[name].scene ?? IMPORTED[name]
const ALL = {
  ...SCENES,
  Showcase: SHOWCASE,
  'FISH tail': SCENES.FISH.children[0].children[2],
  'BLOBBY part': SCENES.BLOBBY.children[0].children[0],
  'Showcase ring': SHOWCASE.children[2],
  ScCad2: imported('ScCad2'),
  ScTeapot: imported('ScTeapot'),
  SophieSculpted: imported('SophieSculpted'),
}
const scenes = Object.entries(ALL).filter(([name]) => (quick ? name === 'Showcase' : !only.length || only.includes(name)))
const forms = quick ? ['colours', 'interpreter'] : Object.keys(FORMS)

// the camera's vectors as Babylon's orbit camera makes them
function cameraOf({ target, alpha, beta, radius, fov }) {
  const eye = [Math.cos(alpha) * Math.sin(beta), Math.cos(beta), Math.sin(alpha) * Math.sin(beta)].map((v, i) => target[i] + radius * v)
  const norm = (v) => v.map((x) => x / Math.hypot(...v))
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  const forward = norm(target.map((t, i) => t - eye[i]))
  const right = norm(cross([0, 1, 0], forward))
  return { eye, forward, right, up: cross(forward, right), tanHalf: Math.tan(fov / 2) }
}
// the editor's drawing of a program in Rendered: its specialised shader, the program at full precision, its raymarch
// with the sun's soft shadow, and the World's light
function editorShader(program, view, world) {
  const texels = []
  for (let i = 0; i < program.texels.length; i += 4) texels.push(`vec4(${[...program.texels.subarray(i, i + 4)].map((v) => glsl.float(v)).join(', ')})`)
  const target = { ...glsl, texels: () => [`const vec4 T[${texels.length}] = vec4[${texels.length}](${texels.join(', ')});`, 'vec4 sdfTexel(int i) { return T[i]; }'] }
  const b = program.bound
  return `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec3 eye, forward, right, up;
uniform float tanHalf;
out vec4 colour;
${specialised(target, G, program)}
float sdfAt(vec3 p, float fine) { return sdfDistance(p); }
${RAYMARCH}
${skyCode('glsl', worldUniforms(world))}
void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - size) / size.y;
  vec3 dir = normalize(forward + tanHalf * (uv.x * right + uv.y * up));
  vec2 span = clipped(eye, dir, vec4(${b ? [...b.slice(0, 3), b[3] + 0.005].map(glsl.float).join(', ') : '0.0, 0.0, 0.0, 3.0e38'}), 300.0);
  float c = dot(dir, forward);
  mat4 r = mat4(0.0);
  if (span.x < span.y) r = trace(eye, dir, span.x, span.y, 0.005, 0.0, tanHalf / size.y * c * c, 70.0, 1.0, 1.0, 4.0, 0.001, 16.0, 0.1, SUN_DIR, 32.0, 1.0, 0.0, 0.0);
  if (r[0].y < 0.5) { colour = vec4(filmic(skyColour(dir)), 1.0); return; }
  ${view === 'normals' ? 'colour = vec4(r[1].xyz * 0.5 + 0.5, 1.0);' : 'vec3 lit = pow(max(sdfSurface(eye + dir * r[0].x).colour.rgb, 0.0), vec3(2.2)) * (SUN_COLOUR * max(dot(r[1].xyz, SUN_DIR), 0.0) * r[1].w + AMBIENT * skyLight(r[1].xyz) * r[0].w); colour = vec4(filmic(mix(FOG_COLOUR, lit, exp(-FOG_DENSITY * r[0].x))), 1.0);'}
}`
}

let seed = 7
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
const cases = []
const cpu = {}
for (const [name, scene] of scenes) {
  const program = compile(scene)
  const camera = framing(program)
  const [cx, cy, cz, r] = program.bound ?? [0, 0, 0, 1]
  const points = Float32Array.from({ length: 3 * COUNT }, (_, i) => [cx, cy, cz][i % 3] + (random() - 0.5) * 2.4 * r)
  const distances = new Float64Array(COUNT)
  const colours = new Float64Array(5 * COUNT)
  evaluate(program, points, distances, colours)
  cpu[name] = { distances, colours }
  const picture = { width: WIDTH, height: HEIGHT }
  for (const view of quick ? ['shaded'] : ['shaded', 'normals']) cases.push({ name: `${name} editor ${view}`, kind: 'editor', code: editorShader(program, view, scene.world), camera: cameraOf(camera), ...picture })
  for (const platform of Object.keys(PLATFORMS))
    for (const form of forms) {
      const views = form === 'colours' && !quick ? Object.keys(VIEWS) : ['shaded']
      for (const view of views) {
        const code = exportScene(scene, { platform, form, view, title: name, world: scene.world })
        cases.push({ name: `${name} ${platform} ${form} ${view}`, scene: name, platform, form, view, code, ...picture, points: view === 'shaded' ? Array.from(points) : null })
      }
    }
}

const { realBrowser } = await import(`file:///${BROWSER}`)
const { browser, page } = await realBrowser({ size: [1400, 1000] })
// (the harness alone on the dev server's origin, without the editor)
const page_ = new URL('tests/export.page.js', url).href
await page.goto(page_)
const out = await page.evaluate(async ([cases, page_]) => (await import(page_)).run(cases), [cases, page_])

let failed = 0
const report = (ok, line) => {
  if (!ok) failed++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${line}`)
}
for (const c of cases) {
  const r = out[c.name]
  if (r.error) {
    report(false, `${c.name}: ${r.error.slice(0, 600)}`)
    continue
  }
  if (c.kind === 'editor') continue
  const parts = []
  let ok = true
  if (r.values) {
    const { distances, colours } = cpu[c.scene]
    let worst = 0
    let off = 0
    for (let i = 0; i < COUNT; i++) {
      worst = Math.max(worst, Math.abs(r.values[4 * i] - distances[i]) / (1 + Math.abs(distances[i])))
      if (c.form !== 'inlined' && [0, 1, 2].some((k) => Math.abs(r.values[4 * i + 1 + k] - colours[5 * i + k]) > 2e-3)) off++
    }
    // (a hard union's colour may flip where two shapes are within float error of equal distance)
    ok = worst < 2e-4 && off <= COUNT * 0.002
    parts.push(`distance ${worst.toExponential(1)}`, c.form === 'inlined' ? '' : `colours off ${off}`)
  }
  if (c.view === 'shaded' || c.view === 'normals') {
    const reference = `${c.scene} editor ${c.view}`
    const d = await page.evaluate(async ([a, b, p]) => (await import(p)).compare(a, b), [c.name, reference, page_])
    // (the inlined form without colours draws every shape one grey, so only its normals compare)
    if (d && !(c.form === 'inlined' && c.view === 'shaded')) {
      ok = ok && d.differ < 0.01 && d.mean < 0.01
      parts.push(`picture: ${(100 * d.differ).toFixed(2)}% of pixels differ, mean ${d.mean.toFixed(4)}`)
    }
  }
  report(ok, `${c.name.padEnd(48)} ${parts.filter(Boolean).join(', ')}`)
}

if (sheetFile) {
  const shown = scenes.map(([name]) => name).filter((n) => ['Tricolor', 'FISH', 'Showcase', 'FISH tail', 'ScTeapot', 'SophieSculpted', ...only].includes(n))
  const columns = ['editor', 'Shadertoy', 'compute.toys', 'normals', 'distance', 'steps', 'specialised', 'interpreter']
  const rows = shown.map((n) => [n, [`${n} editor shaded`, `${n} shadertoy colours shaded`, `${n} computetoys colours shaded`, `${n} shadertoy colours normals`, `${n} computetoys colours distance`, `${n} shadertoy colours steps`, `${n} computetoys specialised shaded`, `${n} shadertoy interpreter shaded`]])
  await page.evaluate(async ([rows, columns, p]) => (await import(p)).sheet('Exports as their platforms draw them, beside the editor', rows, columns), [rows, columns, page_])
  await page.locator('#sheet').screenshot({ path: sheetFile })
  console.log(`sheet: ${sheetFile}`)
}
await browser.close()
if (failed) process.exit(1)
console.log('exports: all compile, draw and agree')
