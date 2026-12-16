// Each example scene compiled to a program and evaluated on the CPU, against the scene tree walked as the earlier
// interpreter walked it: every modifier applied in turn to the point, distances times the scale reached. Bounds skip
// only what cannot change the result: with them a program equals itself without them near the surface (within 0.1)
// and is nowhere less (an approximate field such as the ellipsoid's reads short of its true distance far out).
import { compile } from '../src/sdf/program.js'
import { evaluate, pointEvaluator, specialisedEvaluator } from '../src/sdf/evaluate.js'
import { CATALOGUE } from '../src/sdf/catalogue.js'
import { SCENES } from '../src/lib/scenes.js'
import * as bunny from '../src/sdf/gen/bunny.cpu.js'
import * as combine from '../src/sdf/gen/combine.cpu.js'
import * as imported from '../src/sdf/gen/imported.cpu.js'
import * as shapes from '../src/sdf/gen/shapes.cpu.js'
import * as warps from '../src/sdf/gen/warps.cpu.js'
import { OPS } from '../src/sdf/gen/table.js'

const F = { ...bunny, ...combine, ...imported, ...shapes, ...warps }
const flat = (op, args = {}) => (op === 'opTransform' ? args.transform : OPS[op].params.flatMap(([n, t]) => (Array.isArray(args[n]) ? args[n] : [args[n] ?? 0]).slice(0, { f32: 1, vec2: 2, vec3: 3, vec4: 4 }[t])))

// a node's distance, then its modify modifiers (round, onion) on it in its own units
function walk(n, p, scale) {
  const modifies = (n.modifiers ?? []).filter((m) => OPS[m.op]?.kind === 'modify')
  const [d, at] = reach(n, p, scale)
  return modifies.reduce((d, m) => F[m.op](d / at, ...flat(m.op, m.args)) * at, d)
}

function reach(n, p, scale) {
  const out = new Float64Array(3)
  for (const m of n.modifiers ?? []) {
    if (OPS[m.op]?.kind !== 'warp') continue
    F[m.op](out, ...p, ...flat(m.op, m.args))
    if (m.op === 'opScale') scale *= m.args.s
    if (m.op === 'opTransform') scale /= Math.hypot(...m.args.transform.slice(0, 3))
    p = [...out]
  }
  if (OPS[n.op].kind === 'shape') return [F[n.op](...p, ...flat(n.op, n.args)) * scale, scale]
  let d = walk(n.children[0], p, scale)
  const k = Object.values(n.args ?? {})[0] * scale
  for (const c of n.children.slice(1)) d = F[n.op](d, walk(c, p, scale), k)
  return [d, scale]
}

// a body sculpted as Fit Collider sculpts one: tapered boxes cut by planes (each plane first, as an intersection's
// bound is its tightest child's), smooth intersections, a subtraction, joined by smooth unions; its points nearer
const node = (id, op, args, modifiers = [], children = []) => ({ id, op, args, material: {}, modifiers, children })
const turned = (x, y, z, a) => [{ op: 'opRotateZ', args: { a } }, { op: 'opTranslate', args: { t: [x, y, z] } }]
const box = (id, x, y, a) => node(id, 'sdTaperedBox', { b1: [0.1, 0.06], b2: [0.06, 0.09], o: [0.02, -0.01], h: 0.3, r: 0.01 }, turned(x, y, 0, a))
const plane = (id, h, a) => node(id, 'sdPlane', { n: [0, 1, 0], h }, turned(0, 0, 0, a))
const SCULPT = node(1, 'opSmoothUnion', { k: 0.02 }, [], [
  node(2, 'opSmoothIntersect', { k: 0.01 }, [], [plane(3, -0.1, 0.2), box(4, -0.3, 0, 0.1)]),
  node(5, 'opIntersect', {}, [], [plane(6, 0.05, -0.3), box(7, 0, 0.1, -0.2), plane(8, -0.3, 2.9)]),
  node(9, 'opSubtract', {}, [], [box(10, 0.3, -0.1, 0.3), node(11, 'sdSphere', { r: 0.08 }, [{ op: 'opTranslate', args: { t: [0.35, 0.1, 0] } }])]),
  node(12, 'opSmoothUnion', { k: 0.02 }, [], [box(13, 0, -0.4, 0), box(14, 0.1, -0.6, 0.5), box(15, -0.1, -0.8, -0.5), box(16, 0, -1, 0.2)]),
])

let seed = 3
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
let failed = 0
for (const [name, scene] of Object.entries({ ...SCENES, SCULPT })) {
  const program = compile(scene)
  const n = 4096
  const spread = scene === SCULPT ? 2.5 : 8
  const points = Float32Array.from({ length: 3 * n }, () => (random() - 0.5) * spread)
  const distances = new Float32Array(n)
  const t0 = performance.now()
  evaluate(program, points, distances)
  const ms = performance.now() - t0
  const full = new Float32Array(n)
  evaluate(program, points, full, undefined, { bounds: false })
  let worst = 0
  let near = 0
  let less = 0
  for (let i = 0; i < n; i++) {
    const want = walk(scene, [...points.subarray(3 * i, 3 * i + 3)], 1)
    worst = Math.max(worst, Math.abs(full[i] - want) / (1 + Math.abs(want)))
    if (Math.abs(full[i]) < 0.1) near = Math.max(near, Math.abs(distances[i] - full[i]))
    if (distances[i] < full[i] - 1e-6) less++
  }
  const ok = worst < 1e-5 && near < 1e-6 && less === 0
  if (!ok) failed++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(10)} ${program.length} texels of program, ${program.ops.size} ops; worst ${worst.toExponential(1)}; bounded near ${near.toExponential(1)}, lower ${less}; ${((ms / n) * 1e3).toFixed(2)} µs a point`)
  if ([...program.ops].every((op) => op === 'opAffine' || CATALOGUE[op]?.safe)) failed += gradientChecked(name, program, points)
  failed += reachChecked(name, program, points)
}

// asked within a reach, both evaluators the same to the bit where the distance lies within it, and beyond it at least it
function reachChecked(name, program, points) {
  const reach = 0.05 + program.slack
  let differ = 0, under = 0, within = 0
  for (const make of [pointEvaluator, specialisedEvaluator]) {
    const at = make(program, { colours: true, gradient: true })
    for (let i = 0; i < points.length / 3; i++) {
      const p = [...points.subarray(3 * i, 3 * i + 3)]
      const d = at(...p), g = [...at.gradient], id = at.colour[4]
      const r = at(...p, reach)
      if (d < reach - program.slack) {
        within++
        if (r !== d || at.gradient.some((v, e) => v !== g[e]) || at.colour[4] !== id) differ++
      } else if (r < reach - program.slack && d >= reach - program.slack) under++
    }
  }
  const ok = differ === 0 && under === 0
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(10)} within a reach: ${within} the same to the bit (${differ} differ), ${under} beyond it answered nearer`)
  return ok ? 0 : 1
}

// a program of safe ops: its gradient from one pass against central differences of its distance, where those give a
// unit (off creases), and its distance the same
function gradientChecked(name, program, points) {
  const plain = specialisedEvaluator(program)
  const near = specialisedEvaluator(program, { gradient: true })
  const h = 1e-6
  let angle = 0, apart = 0, counted = 0
  for (let i = 0; i < points.length / 3; i++) {
    const p = [...points.subarray(3 * i, 3 * i + 3)]
    apart = Math.max(apart, Math.abs(near(...p) - plain(...p)))
    const g = near.gradient
    const fd = [0, 1, 2].map((k) => (plain(...p.map((v, e) => v + (e === k ? h : 0))) - plain(...p.map((v, e) => v - (e === k ? h : 0)))) / (2 * h))
    const unit = Math.hypot(...fd)
    if (Math.abs(unit - 1) > 1e-4) continue
    counted++
    angle = Math.max(angle, (Math.acos(Math.min(1, (fd[0] * g[0] + fd[1] * g[1] + fd[2] * g[2]) / (unit * Math.hypot(g[0], g[1], g[2])))) * 180) / Math.PI)
  }
  const ok = angle < 0.01 && apart < 1e-12
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(10)} gradient within ${angle.toFixed(4)} deg of differences over ${counted} points, distance within ${apart.toExponential(0)}`)
  return ok ? 0 : 1
}
if (failed) process.exit(1)
