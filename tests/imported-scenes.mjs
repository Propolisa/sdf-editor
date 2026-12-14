// Each imported scene (src/lib/scenes/imported) compiled and evaluated on the CPU, against its source's own evaluator
// rewritten in JS: Lipschitz Pruning's scene loader and eval.glsl, Sphere Carving's sdf.cpp.
// node tests/imported-scenes.mjs <LipschitzPruning clone> <SphereCarvingRelease clone>
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const [lpDir] = process.argv.slice(2)
if (!lpDir) throw new Error('usage: node tests/imported-scenes.mjs <LipschitzPruning clone>')
const f32 = Math.fround

import { compile, REGISTERS } from '../src/sdf/program.js'
import { evaluate } from '../src/sdf/evaluate.js'
const notes = []

// Lipschitz Pruning: scene.cpp's loader and eval.glsl's sdf(p)

const kernel = (x, k) => (k === 0 ? 0 : Math.max(0, k - x) ** 2 * 0.25 / k)
function packK(k) {
  const v = new DataView(new ArrayBuffer(4))
  v.setFloat32(0, k)
  v.setUint32(0, v.getUint32(0) & ~7)
  return v.getFloat32(0)
}
const mul = (a, b) =>
  [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => f32(a[4 * r] * b[c] + a[4 * r + 1] * b[4 + c] + a[4 * r + 2] * b[8 + c] + (c === 3 ? a[4 * r + 3] : 0))))
function lpLoad(j, mat = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]) {
  const m = mul(mat, j.matrix.map(f32))
  if (j.nodeType === 'binaryOperator') {
    return { op: j.blendMode, k: packK(j.blendRadius), l: lpLoad(j.leftChild, m), r: lpLoad(j.rightChild, m) }
  }
  const prim = { type: j.primitiveType, m }
  if (j.primitiveType === 'sphere') prim.data = [f32(j.radius)]
  if (j.primitiveType === 'cylinder') prim.data = [f32(j.height), f32(j.radius)]
  if (j.primitiveType === 'cone') prim.data = [f32(j.radius), f32(j.height)]
  if (j.primitiveType === 'box') {
    const s = j.sides.map(f32)
    const scale = f32(Math.max(s[0], s[2]) * 2)
    let bits = 0
    j.bevel.forEach((c, i) => (bits = (bits | (Math.trunc(f32(f32(f32(f32(c) * 255) * 2) / scale)) << (8 * i))) >>> 0))
    prim.data = [...s, bits]
    prim.round = [f32(j.round_x), f32(j.round_y)]
  }
  return prim
}
function sdRoundBox2(px, py, bx, by, r) {
  let [rx, ry] = px > 0 ? [r[0], r[1]] : [r[2], r[3]]
  rx = py > 0 ? rx : ry
  const qx = Math.abs(px) - bx + rx
  const qy = Math.abs(py) - by + rx
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - rx
}
function sdExtrude(d, z, h, r) {
  const qx = d + r
  const qy = Math.abs(z) - h
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r
}
function lpPrim(p, { type, m, data, round }) {
  const x = m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3]
  const y = m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7]
  const z = m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]
  if (type === 'sphere') return Math.hypot(x, y, z) - data[0]
  if (type === 'cylinder') {
    const dx = Math.abs(Math.hypot(x, z)) - data[1]
    const dy = Math.abs(y) - data[0] / 2
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0))
  }
  if (type === 'cone') {
    const radius = data[0]
    const half = data[1] * 0.5
    const px = Math.hypot(x, z) - radius
    const py = y + half
    const ex = -radius
    const ey = 2 * half
    const t = Math.min(Math.max((px * ex + py * ey) / (ex * ex + ey * ey), 0), 1)
    const qx = px - ex * t
    const qy = py - ey * t
    const d = Math.hypot(qx, qy)
    return Math.max(qx, qy) > 0 ? d : -Math.min(d, py)
  }
  const half = data.slice(0, 3).map((s) => f32(s * 0.5))
  const scale = f32(Math.max(half[0], half[2]) * 2)
  const r = [0, 1, 2, 3].map((i) => f32(f32(f32(((data[3] >>> (8 * i)) & 0xff) * scale) / 255) / 2))
  const d2 = sdRoundBox2(x, z, half[0], half[2], r)
  const er = y > 0 ? round[0] : round[1]
  return sdExtrude(d2, y, half[1] - er, er)
}
function lpEval(n, p) {
  if (!n.op) return lpPrim(p, n)
  const l = lpEval(n.l, p)
  const r = lpEval(n.r, p) * (n.op === 'sub' ? -1 : 1)
  const s = n.op === 'union' ? 1 : -1
  return s * (Math.min(s * l, s * r) - kernel(Math.abs(l - r), n.k))
}

// Sphere Carving: sdf.cpp's evaluation(shape, p)

const len = (...v) => Math.hypot(...v)
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const dSphere = (p, r) => len(...p) - r
function dBox(p, s) {
  const q = p.map((v, i) => Math.abs(v) - s[i])
  return len(...q.map((v) => Math.max(v, 0))) + Math.min(Math.max(q[0], Math.max(q[1], q[2])), 0)
}
function dCyl(p, h, r) {
  const dx = Math.abs(len(p[0], p[2])) - r
  const dy = Math.abs(p[1]) - h
  return Math.min(Math.max(dx, dy), 0) + len(Math.max(dx, 0), Math.max(dy, 0))
}
function dCylAxis(p, a, axis, r, l) {
  const b = a.map((v, i) => f32(v + axis[i] * l))
  const ba = sub3(b, a)
  const pa = sub3(p, a)
  const baba = dot3(ba, ba)
  const paba = dot3(pa, ba)
  const x = len(...pa.map((v, i) => v * baba - ba[i] * paba)) - r * baba
  const y = Math.abs(paba - baba * 0.5) - baba * 0.5
  const x2 = x * x
  const y2 = y * y * baba
  const d = Math.max(x, y) < 0 ? -Math.min(x2, y2) : (x > 0 ? x2 : 0) + (y > 0 ? y2 : 0)
  return (Math.sign(d) * Math.sqrt(Math.abs(d))) / baba
}
function dSmoothUnion(d1, d2, r) {
  const h = Math.max(r - Math.abs(d1 - d2), 0) / r
  return (Math.min(d1, d2) - h * h * h * r * (1 / 6)) / Math.max(1, r)
}
function dTorus(p, c, axis, r, s) {
  const n = sub3(p, c)
  let z = dot3(n, axis)
  z *= z
  const d = dot3(n, n)
  let y = r - Math.sqrt(d - z)
  y = Math.sqrt(y * y + z)
  return y - s
}
const box2 = (p, c, d) => {
  const q = [Math.abs(p[0] - c[0]) - d[0], Math.abs(p[1] - c[1]) - d[1]]
  return len(Math.max(q[0], 0), Math.max(q[1], 0)) + Math.min(Math.max(q[0], q[1]), 0)
}
function c2Cylinders(p, a, axis, l, ri, re, e) {
  const n = sub3(p, a)
  const y = Math.abs(dot3(axis, n))
  const x = Math.sqrt(dot3(n, n) - y * y)
  return Math.min(box2([x, y], [0, 0], [ri, l]), box2([x, y], [0, l - e / 2], [re, e / 2]))
}
function c2Tubular(p, a, axis, mr, ht, l) {
  const q = sub3(p, a)
  let s = dot3(q, axis)
  let y = len(...q.map((v, i) => v - s * axis[i]))
  s = s > l / 2 ? s - l : -s
  y = Math.abs(y - mr) - ht
  if (s > 0) return Math.sqrt(s * s + Math.max(y, 0) ** 2)
  return Math.max(y, s)
}
function fold(x, y) {
  let a = Math.atan2(y, x)
  const r = len(x, y)
  a += a < 0 ? 2 * 3.14159 : 0
  a = a - 1.0472 * Math.floor(a / 1.0472)
  a = a > 0.5 * 1.0472 ? 1.0472 - a : a
  return [r * Math.cos(a), r * Math.sin(a)]
}
function c2Tri(p, a, b, c) {
  const s = (u, v) => [u[0] - v[0], u[1] - v[1]]
  const d2 = (u, v) => u[0] * v[0] + u[1] * v[1]
  const cl = (v) => Math.min(Math.max(v, 0), 1)
  const ab = s(b, a), ap = s(p, a), bc = s(c, b), bp = s(p, b), ca = s(a, c), cp = s(p, c)
  const nab = d2([ab[1], -ab[0]], ap)
  const nbc = d2([bc[1], -bc[0]], bp)
  const nca = d2([ca[1], -ca[0]], cp)
  const seg = (e, w) => {
    const t = cl(d2(e, w) / d2(e, e))
    return len(e[0] * t - w[0], e[1] * t - w[1])
  }
  if (nab > 0 || nbc > 0 || nca > 0) return Math.min(Math.min(seg(ab, ap), seg(bc, bp)), seg(ca, cp))
  return Math.max(Math.max(nab / len(...ab), nbc / len(...bc)), nca / len(...ca))
}
function extrude(d, s, h) {
  if (s <= 0) return len(s, Math.max(d, 0))
  if (s >= h) return len(s - h, Math.max(d, 0))
  return Math.max(d, Math.max(-s, s - h))
}
const z = [0, 0, 1]
function c2Tree(p) {
  const f = fold(p[0], p[1])
  const pf = [f[0], f[1], p[2]]
  const sub0 = c2Cylinders(pf, [7.79423, 4.5, -0.4], z, 0.5, 0.3, 0.4, 0.2)
  const sub1 = c2Cylinders(pf, [4.8, 0, 5.6], z, 0.3, 0.2, 0.3, 0.2)
  const sub2 = extrude(dSmoothUnion(len(p[0], p[1]) - 9, len(f[0] - 7.79423, f[1] - 4.5) - 1.4, 1.4), p[2] + 0.8, 0.8)
  const sub4 = extrude(c2Tri([f[0], f[1]], [3.4641, 2], [12.4641, 2], [7.9641, 9.79423]), p[2] - 0.7, 3.1) - 0.7
  const A = Math.max(dCylAxis(p, [0, 0, -0.8], z, 9, 6.1), -dTorus(p, [0, 0, 5], z, 9, 5))
  const B = Math.min(Math.max(A, -sub4), dCylAxis(p, [0, 0, -1.4], z, 8, 1.4))
  const t = Math.min(Math.max(dot3(sub3(p, [0, 0, -2]), [0, 0, 0.111111]), 0), 1)
  const caps = len(p[0], p[1], t * 9 - 2 - p[2]) - 2
  const rim = Math.max(Math.min(c2Tubular(p, [0, 0, 4.8], z, 3.65, 0.65, 0.5), c2Tubular(p, [0, 0, 5.3], z, 4.7, 0.8, 0.5)), -dTorus(p, [0, 0, 5.4], z, 3.7, 0.1))
  return Math.max(Math.max(Math.min(Math.max(Math.min(B, sub2), -caps), rim), -sub1), -sub0)
}
const sq = (x) => x * x
const smax = (a, b, k = 0.1) => -dSmoothUnion(-a, -b, k)
const tpTorus = (x, y, zz, R, r) => len(len(x, zz) - R, y) - r
function tpLid(x, y, zz) {
  y -= 0.06
  let v = Math.sqrt(sq(x) + sq(y - 0.55) + sq(zz)) - 1.4
  v = dSmoothUnion(v, tpTorus(y - 2, x, zz, 0.2, 0.08), 0.1)
  v = smax(v, -Math.sqrt(sq(x) + sq(y - 0.55) + sq(zz)) + 1.3)
  v = smax(v, Math.sqrt(sq(x) + sq(y - 2.5) + sq(zz)) - 1.3)
  v = smax(v, -Math.sqrt(sq(x - 0.25) + sq(zz - 0.35)) + 0.05, 0.05)
  return dSmoothUnion(v, tpTorus(x, (y - 1.45) * 0.75, zz, 0.72, 0.065), 0.2)
}
function tpNose(x, y, zz) {
  zz -= Math.sin((y + 0.8) * 3.6) * 0.15
  let v = Math.sqrt(sq(x) + sq(zz))
  v = Math.abs(v - 0.3 + Math.sin(y * 1.6 + 0.5) * 0.18) - 0.05
  v = smax(v, -y - 1)
  return smax(v, y - 0.85, 0.075)
}
function tpFinal(x, y, zz) {
  let v = Math.sqrt(x * x + zz * zz) - 1.2 - Math.sin(y * 1.5 + 2) * 0.4
  v = smax(v, Math.abs(y) - 1, 0.3)
  v = dSmoothUnion(v, tpTorus(y * 1.2 + 0.2 + zz * 0.3, x * 0.75, zz + 1.25 + y * 0.2, 0.8, 0.1), 0.25)
  v = dSmoothUnion(v, Math.sqrt(sq(x) + sq(y - 1.1) + sq(zz + 1.8)) - 0.05, 0.32)
  v = dSmoothUnion(v, tpNose(x, (y + zz) * Math.sqrt(0.5) - 1.6, (zz - y) * Math.sqrt(0.5) - 1.1), 0.2)
  v = smax(v, dSmoothUnion(Math.sin(y * 1.4 + 2) * 0.5 + 0.95 - Math.sqrt(x * x + zz * zz), y + 0.8, 0.2))
  v = smax(v, -Math.sqrt(sq(x) + sq(y + 0.15) + sq(zz - 1.5)) + 0.12)
  v = dSmoothUnion(v, tpTorus(x, y - 0.95, zz, 0.9, 0.075), 0.1)
  v = dSmoothUnion(v, tpTorus(x, y + 1.05, zz, 1.15, 0.05), 0.15)
  return Math.min(v, tpLid(x, y + 0.5 - 0.5, zz))
}
const SC = {
  ScSphere: (p) => dSphere(p, 1),
  ScSpheres: (p) =>
    [[[0.2, 0.3, 0.5], 0.15], [[0.3, -0.3, 0.1], 0.1], [[-0.2, 0, -0.4], 0.2], [[-0.4, -0.6, -0.2], 0.05]]
      .map(([c, r]) => dSphere(sub3(p, c), r))
      .reduce((a, b) => Math.min(a, b)),
  ScBox: (p) => dBox(p, [0.3, 0.6, 1]),
  ScCylinder: (p) => dCyl(p, 1, 0.3),
  ScCad1: (p) => {
    let d = dBox(p, [0.3, 0.6, 1])
    d = Math.max(d, -dBox(sub3(p, [0.2, -0.4, 0]), [0.3, 0.6, 0.1]))
    const q = [p[2], p[0], p[1]]
    d = Math.max(d, -dCyl(q, 0.4, 0.5))
    for (const [o, h] of [[[0.85, 0, 0.45], 4], [[-0.85, 0, 0.45], 0.4], [[0.85, 0, -0.45], 0.4], [[-0.85, 0, -0.45], 0.4]]) {
      d = Math.max(d, -dCyl(q.map((v, i) => v + o[i]), h, 0.1))
    }
    return d
  },
  ScCad2: (p) => c2Tree(p.map((v) => v * 6)) / 6,
  ScTeapot: (p) => tpFinal(p[0] * 2, p[2] * 2, p[1] * 2) * 0.5 * 0.8,
}

// the registers a tree needs as compile claims them: a combination's later children each hold one more distance
function registers(n) {
  if (!n.children) return 1
  return Math.max(registers(n.children[0]), ...n.children.slice(1).map((c) => 1 + registers(c)))
}
const depth = (n) => 1 + Math.max(0, ...(n.children ?? []).map(depth))

let seed = 7
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
const LP_FILES = { LpTest: 'test.json', LpTrees: 'trees.json', LpMonument: 'monument.json', LpMolecule: 'molecule.json' }
let failed = 0
for (const n of notes) console.log(`note: ${n}`)
for (const [name, scene] of Object.entries(IMPORTED)) {
  let reference
  let lo = [-1.5, -1.5, -1.5]
  let hi = [1.5, 1.5, 1.5]
  if (LP_FILES[name]) {
    const j = JSON.parse(readFileSync(join(lpDir, 'scenes', LP_FILES[name]), 'utf8'))
    const tree = lpLoad(j)
    reference = (p) => lpEval(tree, p)
    lo = j.aabb_min
    hi = j.aabb_max
  } else reference = SC[name]
  let program
  try {
    program = compile(scene)
  } catch (e) {
    failed++
    console.log(`FAIL ${name.padEnd(11)} ${e.message}: needs ${registers(scene)} distance registers of ${REGISTERS}, tree depth ${depth(scene)}`)
    continue
  }
  const count = name === 'LpMonument' ? 1024 : 4096
  const points = Float32Array.from({ length: 3 * count }, (_, i) => lo[i % 3] + (hi[i % 3] - lo[i % 3]) * random())
  const distances = new Float32Array(count)
  const t0 = performance.now()
  evaluate(program, points, distances)
  const ms = performance.now() - t0
  let worst = 0
  let near = 0
  for (let i = 0; i < count; i++) {
    const want = reference([...points.subarray(3 * i, 3 * i + 3)])
    worst = Math.max(worst, Math.abs(distances[i] - want) / (1 + Math.abs(want)))
    if (Math.abs(want) < 0.05) near++
  }
  const ok = worst < 1e-5
  if (!ok) failed++
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(11)} ${String(program.length).padStart(6)} texels, ${program.ops.size} ops, ` +
      `${registers(scene)} registers; worst ${worst.toExponential(1)} over ${count} points (${near} within 0.05); ${((ms / count) * 1e3).toFixed(1)} µs a point`,
  )
}
if (failed) process.exit(1)
