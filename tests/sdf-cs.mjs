// The C# target compiled by a real C# compiler (C# 9, as Unity takes it) and run against the JS evaluation: every
// exported op function of the library at random arguments, then each scene's program at random points by the
// interpreter (made for every op) and by the specialised form, against distanceOf. The compiler is the dotnet SDK's
// csc, on the PATH's dotnet or one bundled with a Unity editor (or DOTNET_ROOT). Scenes of ops safe for collision run
// sdfNear too, its gradient against the JS evaluator's by angle.
// node tests/sdf-cs.mjs
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { compile, FIRST, BOUND } from '../src/sdf/program.js'
import { distanceOf, specialisedEvaluator } from '../src/sdf/evaluate.js'
import { CATALOGUE } from '../src/sdf/catalogue.js'
import { interpreter, specialised } from '../src/sdf/shader.js'
import { cs } from '../src/sdf/dialect/cs.js'
import { LIBRARY } from '../src/sdf/gen/library.cs.js'
import { LIBRARY as CPU } from '../src/sdf/gen/library.cpu.js'
import { OPS } from '../src/sdf/gen/table.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const COUNT = 4096
// the most a gradient may turn from the JS evaluator's, in degrees (f32 against f64, away from creases: a shape's
// differences, where it has no gradient of its own, turn most near one)
const GRADIENT_DEGREES = 1
const safe = (program) => [...program.ops].every((op) => op === 'opAffine' || CATALOGUE[op]?.safe)
const OP_COUNT = 1024
// specialised C# is one statement block a texel: past this the compiler takes minutes
const SPECIALISE_UP_TO = 12000
const SIZE = { f32: 1, vec2: 2, vec3: 3, vec4: 4 }
const TYPES = Object.assign({}, ...(await Promise.all(readdirSync(join(import.meta.dirname, '../src/sdf/gen')).filter((f) => f.endsWith('.types.js')).map((f) => import(`../src/sdf/gen/${f}`)))).map((m) => m.TYPES))

function toolchain() {
  const editors = 'C:/Program Files/Unity/Hub/Editor'
  const roots = [process.env.DOTNET_ROOT, 'C:/Program Files/dotnet', '/usr/share/dotnet', '/usr/local/share/dotnet']
  if (existsSync(editors)) roots.push(...readdirSync(editors).map((v) => `${editors}/${v}/Editor/Data/DotNetSdk`))
  const last = (dir) => (existsSync(dir) ? readdirSync(dir).sort().at(-1) : null)
  for (const root of roots.filter(Boolean)) {
    const sdk = last(`${root}/sdk`)
    const refs = last(`${root}/packs/Microsoft.NETCore.App.Ref`)
    const runtime = last(`${root}/shared/Microsoft.NETCore.App`)
    if (!sdk || !refs || !runtime) continue
    const refDir = `${root}/packs/Microsoft.NETCore.App.Ref/${refs}/ref`
    const tfm = last(refDir)
    const host = `${root}/${process.platform === 'win32' ? 'dotnet.exe' : 'dotnet'}`
    return { host, sdk, csc: `${root}/sdk/${sdk}/Roslyn/bincore/csc.dll`, refs: `${refDir}/${tfm}`, tfm, runtime }
  }
  return null
}

let seed = 7
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
const between = (lo, hi) => lo + (hi - lo) * random()
const f32 = (a) => new Float32Array(a)
const bytes = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength)

const shape = (op, args, modifiers = []) => ({ op, args, material: { r: 0.5, g: 0.4, b: 0.3, a: 1 }, modifiers })
const TAPERED = {
  op: 'opSmoothUnion',
  args: { k: 0.05 },
  material: {},
  modifiers: [{ op: 'opSymmetryX', args: {} }],
  children: [
    shape('sdTaperedBox', { b1: [0.15, 0.1], b2: [0.08, 0.12], o: [0.03, -0.02], h: 0.3, r: 0.02 }, [{ op: 'opRotateY', args: { a: 0.4 } }]),
    shape('sdRoundCone', { a: [0, 0, 0], b: [0, 0.3, 0.1], r1: 0.1, r2: 0.05 }, [{ op: 'opTranslate', args: { t: [0.2, 0, 0] } }]),
    shape('sdSphere', { r: 0.12 }, [{ op: 'opTransform', args: { transform: [0.9, 0, 0.1, 0, 0, 1, 0, 0, -0.1, 0, 0.9, 0, 0.1, 0.35, 0, 1] } }]),
  ],
}

// points in a box about the program's bound, if it has one
function pointsFor(program, count) {
  const t = program.texels
  const bounded = (t[0] === FIRST || t[0] === BOUND) && t[7] < 1e30
  const [cx, cy, cz, r] = bounded ? [t[4], t[5], t[6], 1.5 * t[7]] : [0, 0, 0, 4]
  return f32(Array.from({ length: 3 * count }, (_, i) => [cx, cy, cz][i % 3] + between(-r, r)))
}

// every exported function's arguments: a point and other vectors in a box, distances signed, sizes positive
function argumentsFor(fn) {
  return fn.params.flatMap((p) =>
    Array.from({ length: SIZE[p.type] }, () => (p.name === 'p' ? between(-2, 2) : /^d\d?$/.test(p.name) || SIZE[p.type] > 1 ? between(-1, 1) : between(0.05, 1))),
  )
}

const dir = join(tmpdir(), 'sdf-cs')
mkdirSync(dir, { recursive: true })
const tool = toolchain()
if (!tool) {
  console.log('sdf-cs: skipped, no dotnet SDK found (install one, or set DOTNET_ROOT)')
  process.exit(0)
}
const everyOp = new Set(Object.keys(OPS))
const classes = [`public static class Interpreter {\n${interpreter(cs, LIBRARY, everyOp, { gradient: true })}\n}`]
const main = []
const checks = []
const nears = []
// (its second point a little aside: the distance there, as the sixth)
const OTHER = 0.05
const near5 = (c) => `(x, y, z) => { var s = ${c}.sdfNear(x, y, z, x + ${OTHER}f, y, z, float.PositiveInfinity); return new float[] { s.near.x, s.near.y, s.near.z, s.near.w, s.id, s.other }; }`

const fns = Object.entries(TYPES).filter(([name]) => CPU[name])
fns.forEach(([name, fn], j) => {
  const width = fn.params.reduce((s, p) => s + SIZE[p.type], 0)
  const args = f32(Array.from({ length: OP_COUNT }, () => argumentsFor(fn)).flat())
  const lanes = SIZE[fn.returns]
  writeFileSync(join(dir, `o${j}.bin`), bytes(args))
  const at = Array.from({ length: width }, (_, k) => `a[s + ${k}]`)
  const outs = lanes > 1 ? Array.from({ length: lanes }, (_, k) => `out r[${lanes} * i + ${k}]`) : []
  const call = `Interpreter.${name}(${[...outs, ...at].join(', ')})`
  main.push(`{ var a = Read("o${j}"); var r = new float[${OP_COUNT * lanes}]; for (int i = 0, s = 0; i < ${OP_COUNT}; i++, s += ${width}) ${lanes > 1 ? `${call};` : `r[i] = ${call};`} Write("r${j}", r); }`)
  const want = new Float64Array(OP_COUNT * lanes)
  const out = new Float64Array(lanes)
  for (let i = 0; i < OP_COUNT; i++) {
    const x = args.subarray(width * i, width * (i + 1))
    if (lanes > 1) want.set(CPU[name](out, ...x), lanes * i)
    else want[i] = CPU[name](...x)
  }
  checks.push({ name, file: `r${j}`, want, kind: 'op' })
})

const scenes = { ...SCENES, ...IMPORTED, TAPERED }
// whether two shapes (by id) are as near p as float rounding can tell: the branches holding them at their nearest
// common node, each alone with its ancestors, give distances within rounding (a sculpted body's sections nearly meet)
function tiesOf(scene) {
  const paths = []
  const walk = (n, path) => (n.children?.length ? n.children.forEach((c, i) => walk(c, [...path, i])) : paths[n.id ?? paths.length] = path)
  walk(scene, [])
  const alone = (n, path) => (path.length ? { ...n, children: [alone(n.children[path[0]], path.slice(1))] } : n)
  const branches = new Map()
  const branch = (path) => branches.get(String(path)) ?? branches.set(String(path), distanceOf(compile(alone(scene, path)))).get(String(path))
  return (a, b, x, y, z) => {
    const [pa, pb] = [paths[a], paths[b]]
    if (!pa || !pb) return false
    let k = 0
    while (pa[k] === pb[k]) k++
    const [da, db] = [branch(pa.slice(0, k + 1))(x, y, z), branch(pb.slice(0, k + 1))(x, y, z)]
    return Math.abs(da - db) <= 1e-5 * Math.max(1, Math.abs(da))
  }
}
Object.entries(scenes).forEach(([name, scene], j) => {
  const program = compile(scene)
  const points = pointsFor(program, COUNT)
  writeFileSync(join(dir, `p${j}.bin`), bytes(program.texels))
  writeFileSync(join(dir, `x${j}.bin`), bytes(points))
  const sdf = distanceOf(program)
  const want = Float64Array.from({ length: COUNT }, (_, i) => sdf(points[3 * i], points[3 * i + 1], points[3 * i + 2]))
  main.push(`Interpreter.sdfProgram = Read("p${j}"); Write("i${j}", Run(Interpreter.sdfDistance, Read("x${j}")));`)
  checks.push({ name, file: `i${j}`, want, kind: 'interpreter', length: program.length })
  if (safe(program)) {
    const near = specialisedEvaluator(program, { colours: 'id', gradient: true })
    const tied = tiesOf(scene)
    const gradients = new Float64Array(6 * COUNT)
    for (let i = 0; i < COUNT; i++) {
      const [x, y, z] = [points[3 * i], points[3 * i + 1], points[3 * i + 2]]
      gradients.set([near(x, y, z), ...near.gradient, near.colour[4], sdf(Math.fround(x + OTHER), y, z)], 6 * i)
    }
    main.push(`Write("n${j}", RunNear(${near5('Interpreter')}, Read("x${j}")));`)
    nears.push({ name, file: `n${j}`, want: gradients, tied, points, length: program.length })
  }
  if (program.length > SPECIALISE_UP_TO) return
  classes.push(`public static class Specialised${j} {\n${specialised(cs, LIBRARY, program, { gradient: safe(program) })}\n}`)
  if (safe(program)) {
    main.push(`Specialised${j}.sdfProgram = Read("p${j}"); Write("m${j}", RunNear(${near5(`Specialised${j}`)}, Read("x${j}")));`)
    nears.push({ name: `${name} specialised`, file: `m${j}`, want: nears.at(-1).want, tied: nears.at(-1).tied, points, length: program.length })
  }
  main.push(`Specialised${j}.sdfProgram = Read("p${j}"); Write("s${j}", Run(Specialised${j}.sdfDistance, Read("x${j}")));`)
  checks.push({ name, file: `s${j}`, want, kind: 'specialised', length: program.length })
})

const source = `using System;
using System.IO;
${classes.join('\n')}
public static class Program {
  static string dir;
  static float[] Read(string name) { var b = File.ReadAllBytes(Path.Combine(dir, name + ".bin")); var a = new float[b.Length / 4]; Buffer.BlockCopy(b, 0, a, 0, b.Length); return a; }
  static void Write(string name, float[] a) { var b = new byte[a.Length * 4]; Buffer.BlockCopy(a, 0, b, 0, b.Length); File.WriteAllBytes(Path.Combine(dir, name + ".bin"), b); }
  static float[] RunNear(Func<float, float, float, float[]> sdf, float[] p) { var d = new float[6 * (p.Length / 3)]; for (int i = 0; i < p.Length / 3; i++) sdf(p[3 * i], p[3 * i + 1], p[3 * i + 2]).CopyTo(d, 6 * i); return d; }
  static float[] Run(Func<float, float, float, float> sdf, float[] p) { var d = new float[p.Length / 3]; for (int i = 0; i < d.Length; i++) d[i] = sdf(p[3 * i], p[3 * i + 1], p[3 * i + 2]); return d; }
  // (on a thread of a large stack: the JIT gives a long specialised form a frame with no slot reused)
  public static void Main(string[] args) {
    dir = args[0];
    var run = new System.Threading.Thread(Run, 1 << 28);
    run.Start();
    run.Join();
  }
  static void Run() {
    ${main.join('\n    ')}
  }
}
`
writeFileSync(join(dir, 'sdf.cs'), source)
const references = readdirSync(tool.refs).filter((f) => f.endsWith('.dll')).map((f) => `-reference:"${tool.refs}/${f}"`)
writeFileSync(join(dir, 'csc.rsp'), [...references, '-nologo', '-langversion:9', '-optimize+', '-nowarn:CS0162,CS0219', `-out:"${join(dir, 'sdf.dll')}"`, `"${join(dir, 'sdf.cs')}"`].join('\n'))
writeFileSync(join(dir, 'sdf.runtimeconfig.json'), JSON.stringify({ runtimeOptions: { tfm: tool.tfm, framework: { name: 'Microsoft.NETCore.App', version: tool.runtime } } }))
let t0 = performance.now()
try {
  execFileSync(tool.host, ['exec', tool.csc, `@${join(dir, 'csc.rsp')}`], { stdio: 'pipe', maxBuffer: 1 << 26 })
} catch (e) {
  console.log(`FAIL compile: ${String(e.stdout).split('\n').slice(0, 30).join('\n')}`)
  process.exit(1)
}
const compileMs = performance.now() - t0
t0 = performance.now()
execFileSync(tool.host, [join(dir, 'sdf.dll'), dir], { stdio: 'inherit' })
console.log(`C# by csc of SDK ${tool.sdk} (${tool.tfm}, runtime ${tool.runtime}), -langversion:9: compiled ${(compileMs / 1e3).toFixed(1)} s, ran ${((performance.now() - t0) / 1e3).toFixed(1)} s`)

// difference relative to the distance's own size, as float rounding grows with it; NaN only where JS gives NaN
let failed = 0
const TOLERANCE = { op: 1e-4, interpreter: 1e-4, specialised: 1e-4 }
const worst = { op: 0, interpreter: 0, specialised: 0 }
for (const c of checks) {
  const got = new Float32Array(readFileSync(join(dir, `${c.file}.bin`)).buffer.slice(0))
  let max = 0
  let absolute = 0
  let mismatched = 0
  for (let i = 0; i < c.want.length; i++) {
    if (Number.isNaN(c.want[i]) || Number.isNaN(got[i])) {
      if (Number.isNaN(c.want[i]) !== Number.isNaN(got[i])) mismatched++
      continue
    }
    const d = Math.abs(got[i] - c.want[i])
    absolute = Math.max(absolute, d)
    max = Math.max(max, d / Math.max(1, Math.abs(c.want[i])))
  }
  worst[c.kind] = Math.max(worst[c.kind], max)
  const ok = max < TOLERANCE[c.kind] && !mismatched
  if (!ok) failed++
  if (!ok || c.kind !== 'op' || max > 1e-5)
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${c.kind.padEnd(11)} ${c.name.padEnd(22)} ${c.length ?? ''} max ${max.toExponential(1)} (absolute ${absolute.toExponential(1)})${mismatched ? `, ${mismatched} NaN apart` : ''}`)
}
// a gradient by its angle to the JS evaluator's, where that is a unit (off creases); its distance and id as above
const angles = []
for (const c of nears) {
  const got = new Float32Array(readFileSync(join(dir, `${c.file}.bin`)).buffer.slice(0))
  let distance = 0, ids = 0, angle = 0
  for (let i = 0; i < COUNT; i++) {
    const [d, gx, gy, gz, id, o] = got.subarray(6 * i, 6 * i + 6), w = c.want.subarray(6 * i, 6 * i + 6)
    distance = Math.max(distance, Math.abs(d - w[0]) / Math.max(1, Math.abs(w[0])), Math.abs(o - w[5]) / Math.max(1, Math.abs(w[5])))
    if (id !== w[4] && !c.tied(w[4], id, c.points[3 * i], c.points[3 * i + 1], c.points[3 * i + 2])) ids++
    const unit = Math.hypot(w[1], w[2], w[3])
    if (Math.abs(unit - 1) > 1e-3) continue
    angle = Math.max(angle, (Math.acos(Math.min(1, (gx * w[1] + gy * w[2] + gz * w[3]) / (Math.hypot(gx, gy, gz) * unit))) * 180) / Math.PI)
  }
  const ok = distance < 1e-4 && ids <= 2 && angle < GRADIENT_DEGREES
  if (!ok) failed++
  angles.push(angle)
  console.log(`${ok ? 'ok  ' : 'FAIL'} near        ${c.name.padEnd(22)} ${c.length} distance ${distance.toExponential(1)} gradient ${angle.toFixed(3)} deg, ids differing ${ids}`)
}
console.log(`worst: ops ${worst.op.toExponential(1)} over ${fns.length} functions, interpreter ${worst.interpreter.toExponential(1)}, specialised ${worst.specialised.toExponential(1)}`)
if (failed) process.exit(1)
