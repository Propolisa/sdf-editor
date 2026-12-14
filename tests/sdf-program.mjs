// Each example scene compiled to a program and evaluated on the CPU, against the scene tree walked as the earlier
// interpreter walked it: every modifier applied in turn to the point, distances times the scale reached. Bounds skip
// only what cannot change the result: with them a program equals itself without them near the surface (within 0.1)
// and is nowhere less (an approximate field such as the ellipsoid's reads short of its true distance far out).
import { compile } from '../src/sdf/program.js'
import { evaluate } from '../src/sdf/evaluate.js'
import { SCENES } from '../src/lib/scenes.js'
import * as bunny from '../src/sdf/gen/bunny.cpu.js'
import * as combine from '../src/sdf/gen/combine.cpu.js'
import * as shapes from '../src/sdf/gen/shapes.cpu.js'
import * as warps from '../src/sdf/gen/warps.cpu.js'
import { OPS } from '../src/sdf/gen/table.js'

const F = { ...bunny, ...combine, ...shapes, ...warps }
const flat = (op, args = {}) => (op === 'opTransform' ? args.transform : OPS[op].params.flatMap(([n, t]) => (Array.isArray(args[n]) ? args[n] : [args[n] ?? 0]).slice(0, { f32: 1, vec2: 2, vec3: 3, vec4: 4 }[t])))

function walk(n, p, scale) {
  const out = new Float64Array(3)
  for (const m of n.modifiers ?? []) {
    if (OPS[m.op]?.kind !== 'warp') continue
    F[m.op](out, ...p, ...flat(m.op, m.args))
    if (m.op === 'opScale') scale *= m.args.s
    if (m.op === 'opTransform') scale /= Math.hypot(...m.args.transform.slice(0, 3))
    p = [...out]
  }
  if (OPS[n.op].kind === 'shape') return F[n.op](...p, ...flat(n.op, n.args)) * scale
  let d = walk(n.children[0], p, scale)
  const k = Object.values(n.args ?? {})[0] * scale
  for (const c of n.children.slice(1)) d = F[n.op](d, walk(c, p, scale), k)
  return d
}

let seed = 3
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
let failed = 0
for (const [name, scene] of Object.entries(SCENES)) {
  const program = compile(scene)
  const n = 4096
  const points = Float32Array.from({ length: 3 * n }, () => (random() - 0.5) * 8)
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
}
if (failed) process.exit(1)
