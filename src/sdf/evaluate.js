// A compiled program (program.js) evaluated on the CPU for many points: distances, and colours and ids if asked.
// Points and results are flat typed arrays; nothing is made per point.
import { OPS } from './gen/table.js'
import { LIBRARY as FUNCTIONS } from './gen/library.cpu.js'
import { BOUND, BOUND_TEXELS, CUT, FAR, FIRST, NAMES, REGISTERS, floatsOf, texelsOf } from './program.js'
import { cellOf, farBound, listOf } from './prune/cells.js'

/** program: compile()'s; points: x, y, z per point; distances: one per point; colours (optional): r, g, b, a, id;
 * bounds false evaluates every instruction (for checking the skips); cells: src/sdf/prune's, whose pruning it takes */
export function evaluate(program, points, distances, colours, { bounds = true, cells = null } = {}) {
  const at = pointEvaluator(program, { bounds, colours: !!colours, cells })
  for (let i = 0; i < points.length / 3; i++) {
    distances[i] = at(points[3 * i], points[3 * i + 1], points[3 * i + 2])
    if (colours) colours.set(at.colour, 5 * i)
  }
}

/** A program's distance as a function of one point, `sdf(x, y, z)` */
export const distanceOf = (program, { bounds = true, cells = null } = {}) => pointEvaluator(program, { bounds, cells })

/** A program's gradient direction as a function of one point, `normal(x, y, z)` → [x, y, z] (one array, reused):
 * the tetrahedral differences normalAt takes in the shaders, h apart */
export function normalOf(program, { bounds = true, cells = null, h = 1e-3 } = {}) {
  const sdf = pointEvaluator(program, { bounds, cells })
  const n = new Float64Array(3)
  return (x, y, z) => {
    const a = sdf(x + h, y - h, z - h)
    const b = sdf(x - h, y - h, z + h)
    const c = sdf(x - h, y + h, z - h)
    const d = sdf(x + h, y + h, z + h)
    n[0] = a - b - c + d
    n[1] = -a - b + c + d
    n[2] = -a + b - c + d
    const length = Math.hypot(n[0], n[1], n[2]) || 1
    for (let i = 0; i < 3; i++) n[i] /= length
    return n
  }
}

// a function of one point answering its distance; with colours, it leaves r, g, b, a, id in its `colour`; with gradient,
// the distance's gradient in its `gradient`, from the same pass (as specialisedEvaluator's). Its numbers are read from
// the texels as it runs, so its steps are decoded once per structure.
export function pointEvaluator(program, { bounds = true, colours = false, cells = null, gradient = false }) {
  const steps = stepsOf(program)
  const point = new Float64Array(3 * REGISTERS)
  // (each register's Jacobian, its columns in turn, and its distance's gradient)
  const jacobian = new Float64Array(9 * REGISTERS)
  jacobian.frames = new Int32Array(REGISTERS)
  const grad = new Float64Array(3 * REGISTERS)
  const distance = new Float64Array(REGISTERS)
  const colour = new Float64Array(5 * REGISTERS)
  const out = new Float64Array(4)
  const t = program.texels
  const whole = [0, program.length]
  // (reach: only distances within it are wanted, a first bound beyond it leaving its sphere's distance, a lower bound)
  const at = (x, y, z, reach = Infinity) => {
    point[0] = x
    point[1] = y
    point[2] = z
    if (gradient) jacobian.frames[0] = IDENTITY
    let list = whole
    if (cells) {
      const cell = cellOf(cells, x, y, z)
      const [first, count] = listOf(cells, cell.record)
      if (!count) return farBound(cells, cell, x, y, z)
      list = cells.subarray(4 * cells[7] + first, 4 * cells[7] + first + count)
    }
    // the list's ranges of texels in turn: a skip may pass the end of a range, and what it passes is not run
    let at = 0
    for (let r = 0; r < list.length; r += 2) {
      const from = steps.byTexel[list[r]]
      if (list[r + 1] === 0) {
        if (from >= at) {
          distance[steps[from].a] = FAR
          at = steps[from].past
        }
        continue
      }
      const end = steps.byTexel[list[r + 1]]
      for (at = Math.max(at, from); at < end; at++) {
        const s = steps[at]
        const kind = s.kind, a = s.a, b = s.b, k = s.k
        if (kind === 'bound') {
          if (!bounds || (s.first && reach === Infinity)) continue
          const dx = point[0] - t[k], dy = point[1] - t[k + 1], dz = point[2] - t[k + 2]
          const away = Math.sqrt(dx * dx + dy * dy + dz * dz) - t[k + 3] - s.c
          if (s.first) {
            if (away >= reach) {
              distance[a] = away
              grad.fill(0, 3 * a, 3 * a + 3)
              colour[5 * a + 4] = 0
              at = s.past - 1
            }
          } else if (away >= (s.sign > 0 ? Math.min(distance[a], reach) : -distance[a])) at = s.past - 1
        } else if (kind === 'warp') {
          if (gradient) warpJacobian(s, t, point, jacobian)
          s.call(out, point[3 * b], point[3 * b + 1], point[3 * b + 2], t, k)
          point[3 * a] = out[0]
          point[3 * a + 1] = out[1]
          point[3 * a + 2] = out[2]
        } else if (kind === 'shape') {
          distance[a] = gradient ? shapeGradient(s, t, point, jacobian, grad) : s.call(point[3 * b], point[3 * b + 1], point[3 * b + 2], t, k) * t[s.scale]
          if (colours) {
            const c = 4 * s.c
            for (let q = 0; q < 5; q++) colour[5 * a + q] = t[c + q]
          }
        } else if (kind === 'combine') {
          const d1 = distance[a]
          const d2 = distance[b]
          const kk = t[4 * s.texel + 3]
          distance[a] = s.fn(d1, d2, kk)
          if (gradient) combineGradient(s, d1, d2, kk, grad)
          if (colours) {
            const share = s.share(d1, d2, kk)
            for (let q = 0; q < 4; q++) colour[5 * a + q] = colour[5 * b + q] * (1 - share) + colour[5 * a + q] * share
            if (share < 0.5) colour[5 * a + 4] = colour[5 * b + 4]
          }
        } else {
          if (gradient) modifyGradient(s, t, distance[a], grad)
          distance[a] = s.call(distance[a], t, k)
        }
      }
    }
    return distance[0]
  }
  at.colour = colour.subarray(0, 5)
  at.gradient = grad.subarray(0, 3)
  return at
}

// a call of fn with lead arguments and then n read from the texels at k, made once for each lead and n
const callers = new Map()
function caller(lead, n) {
  const key = `${lead}|${n}`
  if (!callers.has(key)) {
    const leads = Array.from({ length: lead }, (_, i) => `l${i}`)
    const reads = Array.from({ length: n }, (_, i) => `t[k + ${i}]`)
    callers.set(key, new Function('fn', `return (${[...leads, 't', 'k'].join(', ')}) => fn(${[...leads, ...reads].join(', ')})`))
  }
  return callers.get(key)
}
// a program's steps, each with its calls and where its numbers lie (k), decoded once per structure
const decoded = new Map()
function stepsOf(program) {
  if (decoded.has(program.structure)) return decoded.get(program.structure)
  const steps = decode(program)
  for (const s of steps) {
    s.k = 4 * s.texel + 4
    if (s.kind === 'bound') continue
    const n = floatsOf(s.name) - (s.kind === 'shape' ? 1 : 0)
    if (s.kind === 'shape') s.scale = s.k + n
    const lead = { warp: 4, shape: 3, modify: 1, combine: 0 }[s.kind]
    if (s.kind !== 'combine') s.call = caller(lead, n)(s.fn)
    if (s.along) s.along = caller(7, n)(s.along)
    if (s.own) s.own = caller(4, n)(s.own)
    if (s.weight) s.weight = caller(1, n)(s.weight)
  }
  if (program.structure) decoded.set(program.structure, steps)
  return steps
}

// a register's frame: identity, an affine warp's rows from identity (its texels at frame), or held in jacobian
const IDENTITY = -1
const HELD = -2
// (entry k, c of a frame)
const entry = (frame, t, k, c) => (frame === IDENTITY ? +(k === c) : t[frame + 4 * k + c])
const o4 = new Float64Array(4)
const columns = new Float64Array(9)
// p_a's Jacobian from p_b's: the warp's own product with each column, else its difference along it
function warpJacobian({ name, along, a, b, k, call }, t, point, jacobian) {
  const frames = jacobian.frames, from = frames[b]
  if (name === 'opAffine' && from === IDENTITY) return void (frames[a] = k)
  const x = point[3 * b], y = point[3 * b + 1], z = point[3 * b + 2]
  for (let q = 0; q < 9; q++) columns[q] = from === HELD ? jacobian[9 * b + q] : entry(from, t, q % 3, Math.floor(q / 3))
  frames[a] = HELD
  if (!along) call(o4, x, y, z, t, k)
  const qx = o4[0], qy = o4[1], qz = o4[2]
  for (let c = 0; c < 3; c++) {
    const vx = columns[3 * c], vy = columns[3 * c + 1], vz = columns[3 * c + 2], j = 9 * a + 3 * c
    if (along) {
      along(o4, x, y, z, vx, vy, vz, t, k)
      jacobian[j] = o4[0], jacobian[j + 1] = o4[1], jacobian[j + 2] = o4[2]
    } else {
      call(o4, x + STEP * vx, y + STEP * vy, z + STEP * vz, t, k)
      jacobian[j] = (o4[0] - qx) / STEP, jacobian[j + 1] = (o4[1] - qy) / STEP, jacobian[j + 2] = (o4[2] - qz) / STEP
    }
  }
}
// a shape's distance, its gradient in the world through its point's Jacobian, scaled: its own gradient, or differences
function shapeGradient({ own, call, a, b, k, scale }, t, point, jacobian, grad) {
  const x = point[3 * b], y = point[3 * b + 1], z = point[3 * b + 2], s = t[scale]
  let d
  if (own) d = own(o4, x, y, z, t, k)[0]
  else {
    d = call(x, y, z, t, k)
    o4[1] = (call(x + STEP, y, z, t, k) - d) / STEP
    o4[2] = (call(x, y + STEP, z, t, k) - d) / STEP
    o4[3] = (call(x, y, z + STEP, t, k) - d) / STEP
  }
  const frame = jacobian.frames[b]
  for (let c = 0; c < 3; c++) {
    const j = 9 * b + 3 * c
    grad[3 * a + c] =
      frame === HELD
        ? s * (o4[1] * jacobian[j] + o4[2] * jacobian[j + 1] + o4[3] * jacobian[j + 2])
        : frame === IDENTITY
          ? s * o4[1 + c]
          : s * (o4[1] * t[frame + c] + o4[2] * t[frame + 4 + c] + o4[3] * t[frame + 8 + c])
  }
  return d * s
}
// a combination's gradient: its children's by its derivative in each, its own where the core has it
function combineGradient({ fn, weights, a, b }, d1, d2, k, grad) {
  let w1, w2
  if (weights) weights(o4, d1, d2, k), (w1 = o4[0]), (w2 = o4[1])
  else {
    const at = fn(d1, d2, k)
    w1 = (fn(d1 + STEP, d2, k) - at) / STEP
    w2 = (fn(d1, d2 + STEP, k) - at) / STEP
  }
  for (let e = 0; e < 3; e++) grad[3 * a + e] = w1 * grad[3 * a + e] + w2 * grad[3 * b + e]
}
function modifyGradient({ call, weight, a, k }, t, d, grad) {
  const w = weight ? weight(d, t, k) : (call(d + STEP, t, k) - call(d, t, k)) / STEP
  for (let e = 0; e < 3; e++) grad[3 * a + e] *= w
}

// the program's instructions with their functions and arguments, read once
export function decode({ texels, length }) {
  const steps = []
  // each instruction's step by its texel, and the program's end
  steps.byTexel = new Int32Array(length + 1).fill(-1)
  for (let at = 0; at < length; ) {
    steps.byTexel[at] = steps.length
    if (texels[4 * at] === BOUND || texels[4 * at] === CUT || texels[4 * at] === FIRST) {
      const [a, b, c] = texels.subarray(4 * at + 1, 4 * at + 4)
      const [index, lipschitz, soFar, union] = texels.subarray(4 * at + 8, 4 * at + 12)
      steps.push({ kind: 'bound', texel: at, sign: texels[4 * at] === CUT ? -1 : 1, a, c, args: Array.from(texels.subarray(4 * at + 4, 4 * at + 8)), past: at + BOUND_TEXELS + b, index, lipschitz, soFar, union, first: texels[4 * at] === FIRST })
      at += BOUND_TEXELS
      continue
    }
    const name = NAMES[texels[4 * at]]
    const { kind } = OPS[name]
    const [a, b, c] = texels.subarray(4 * at + 1, 4 * at + 4)
    const values = Array.from(texels.subarray(4 * at + 4, 4 * at + 4 + floatsOf(name)))
    const step = { kind, name, texel: at, fn: FUNCTIONS[name], a, b, c, args: values }
    // (the functions of its gradient, where the core has them)
    Object.assign(step, { along: FUNCTIONS[`${name}Along`], own: FUNCTIONS[`${name}Gradient`], weights: FUNCTIONS[`${name}Weights`], weight: FUNCTIONS[`${name}Weight`] })
    if (kind === 'shape') step.scale = values.pop()
    if (kind === 'combine') Object.assign(step, { takesK: OPS[name].params.length > 0, share: FUNCTIONS[`${name}Share`] })
    steps.push(step)
    at += 1 + texelsOf(name)
  }
  steps.byTexel[length] = steps.length
  // a skip's end as a step, and as a texel
  for (const s of steps) if (s.kind === 'bound') [s.pastTexel, s.past] = [s.past, steps.byTexel[s.past]]
  return steps
}

// each structure's made function, kept: a program of the same structure takes it with its own numbers
const made = new Map()

/** the specialised form on the CPU: a point evaluator made for one program's structure, its numbers read from the
 * program's texels at fixed addresses, so it stays right while compile(scene).structure is unchanged. As
 * pointEvaluator, with colours it leaves r, g, b, a, id in its `colour`; with colours 'id' the id alone. With near (a
 * distance), its `near(x, y, z)` answers for a point within near of the one last evaluated, through only the shapes
 * that point's bounds kept (each kept then if it might be within near: so the same answer, for less). With
 * gradient, it leaves the distance's gradient in its `gradient` from the same pass: each shape's own where the core
 * has it (src/sdf/gradients), else by differences of that shape alone, pulled back through the warps above it and
 * weighted through each combination by its derivative */
export function specialisedEvaluator(program, { colours = false, near = 0, gradient = false } = {}) {
  const key = `${colours}|${near}|${gradient}|${program.structure}`
  if (!made.has(key)) made.set(key, made1(program, colours, near, gradient))
  return made.get(key)(program.texels, FUNCTIONS)
}

// (how many bounds in turn one test may pass over)
const RUN = 5
const XYZ = ['x', 'y', 'z']
// the unions a shape at least their blend beyond the rest leaves as it was (k: by the blend its texel holds)
const UNIONS = { opUnion: 'hard', opSmoothUnion: 'k' }

// (a step for differences: of a warp along its Jacobian's columns, of a shape or a distance without its own gradient)
const STEP = 1e-6

function made1(program, colours, near, gradient) {
  const steps = decode(program)
  let lines = [], bounds = 0
  const runs = []
  const lanes = colours === 'id' ? [4] : colours ? [0, 1, 2, 3, 4] : []
  const call = (name, args, into) => (Array.isArray(into) ? `F.${name}(o, ${args.join(', ')}); ${into.map((v, k) => `${v} = o[${k}]`).join('; ')}` : `${into} = F.${name}(${args.join(', ')})`)
  const t = (i) => `t[${i}]`
  const arg = (s, k) => t(4 * s.texel + 4 + k)
  const args = (s, n) => Array.from({ length: n }, (_, k) => arg(s, k))
  // the steps from i up to end (a step index): a bound's skip an if around what it skips
  const block = (i, end, indent, grouped = false) => {
    while (i < end) {
      const s = steps[i], pad = indent
      const run = !grouped && runFrom(i, end)
      if (run) {
        // (a run of bounds joined in turn to one register, in a sphere around theirs: one test passes over them all)
        const k = runs.push(run.map((r) => r.texel)) - 1, kept = bounds++
        const skip = `Math.sqrt((p0x - R${k}[0]) ** 2 + (p0y - R${k}[1]) ** 2 + (p0z - R${k}[2]) ** 2) - R${k}[3]${near ? ` - ${2 * near}` : ''} >= Math.min(d${s.a}, reach)`
        lines.push(`${pad}if (${!near ? `!(${skip})` : replaying ? `kept[${kept}]` : `(kept[${kept}] = +!(${skip}))`}) {`)
        block(i, run.past, `${pad}  `, true)
        lines.push(`${pad}}`)
        i = run.past
        continue
      }
      // (a first bound skips only beyond the reach, what it holds left at its sphere's distance, a lower bound)
      if (s.kind === 'bound' && s.first) {
        bounds++
        const [x, y, z, r, c] = [4, 5, 6, 7, 3].map((k) => t(4 * s.texel + k))
        lines.push(`${pad}const away${s.texel} = reach === Infinity ? 0 : Math.sqrt((p0x - ${x}) ** 2 + (p0y - ${y}) ** 2 + (p0z - ${z}) ** 2) - ${r} - ${c}`)
        lines.push(`${pad}if (reach !== Infinity && away${s.texel} >= reach) {`, `${pad}  d${s.a} = away${s.texel}${gradient ? `; ${XYZ.map((e) => `g${s.a}${e} = 0`).join('; ')}` : ''}${lanes.includes(4) ? `; c${s.a}_4 = 0` : ''}`, `${pad}} else {`)
        block(i + 1, s.past, `${pad}  `)
        lines.push(`${pad}}`)
        i = s.past
        continue
      }
      if (s.kind === 'bound') {
        const [x, y, z] = [4, 5, 6].map((k) => t(4 * s.texel + k))
        // (a register moves at most as far as the point, so a bound twice near past it skips for any point within near)
        const skip = `Math.sqrt((p0x - ${x}) ** 2 + (p0y - ${y}) ** 2 + (p0z - ${z}) ** 2) - ${t(4 * s.texel + 7)} - ${t(4 * s.texel + 3)}${near ? ` - ${2 * near}` : ''} >= ${s.sign < 0 ? `-d${s.a}` : `Math.min(d${s.a}, reach)`}`
        const kept = bounds++, last = steps[s.past - 1]
        // (recording, a shape joined by a union whose result it left as it was, as far as near could change that, is
        // passed over too)
        const unchanged = near && last?.kind === 'combine' && last.a === s.a && UNIONS[last.name]
        lines.push(`${pad}if (${!near ? `!(${skip})` : replaying ? `kept[${kept}]` : `(kept[${kept}] = +!(${skip}))`}) {${unchanged && !replaying ? ` const before = d${s.a}` : ''}`)
        block(i + 1, s.past, `${pad}  `)
        if (unchanged && !replaying) lines.push(`${pad}  kept[${kept}] = +(d${last.b} - before < ${UNIONS[last.name] === 'k' ? t(4 * last.texel + 3) : 0} + ${2 * near})`)
        lines.push(`${pad}}`)
        i = s.past
        continue
      }
      const { a, b } = s, n = floatsOf(s.name)
      if (s.kind === 'warp') {
        lines.push(`${pad}${call(s.name, [`p${b}x`, `p${b}y`, `p${b}z`, ...args(s, n)], [`p${a}x`, `p${a}y`, `p${a}z`])}`)
        if (gradient) lines.push(...jacobian(s, a, b).map((l) => pad + l))
      } else if (s.kind === 'shape') {
        if (gradient) lines.push(...shapeGradient(s, a, b, n).map((l) => pad + l))
        else lines.push(`${pad}${call(s.name, [`p${b}x`, `p${b}y`, `p${b}z`, ...args(s, n - 1)], `d${a}`)}; d${a} = d${a} * ${arg(s, n - 1)}`)
        if (colours) lines.push(`${pad}${lanes.map((k) => `c${a}_${k} = ${t(4 * s.c + k)}`).join('; ')}`)
      } else if (s.kind === 'combine') {
        const k = s.takesK ? `, ${t(4 * s.texel + 3)}` : ''
        if (colours) lines.push(`${pad}{ const h = F.${s.name}Share(d${a}, d${b}${s.takesK ? k : ', 0'}); ${lanes.slice(0, -1).map((q) => `c${a}_${q} = c${b}_${q} * (1 - h) + c${a}_${q} * h; `).join('')}if (h < 0.5) c${a}_4 = c${b}_4 }`)
        const both = [`d${a}`, `d${b}`, ...(s.takesK ? [t(4 * s.texel + 3)] : [])]
        if (gradient) lines.push(...combineGradient(s, a, b, both).map((l) => pad + l))
        lines.push(`${pad}${call(s.name, both, `d${a}`)}`)
      } else {
        if (gradient && FUNCTIONS[`${s.name}Weight`]) lines.push(`${pad}{ const w = F.${s.name}Weight(d${a}${n ? `, ${args(s, n).join(', ')}` : ''}); ${XYZ.map((e) => `g${a}${e} *= w`).join('; ')} }`)
        else if (gradient) lines.push(`${pad}{ const w = (F.${s.name}(d${a} + ${STEP}${n ? `, ${args(s, n).join(', ')}` : ''}) - F.${s.name}(d${a}${n ? `, ${args(s, n).join(', ')}` : ''})) / ${STEP}; ${XYZ.map((e) => `g${a}${e} *= w`).join('; ')} }`)
        lines.push(`${pad}${call(s.name, [`d${a}`, ...args(s, n)], `d${a}`)}`)
      }
      i++
    }
  }
  // each register's Jacobian as known when the code is made: identity, an affine warp's rows (read from its texels), or
  // held in its columns j<r>_<c> (made by materialised)
  const frames = new Map([[0, { kind: 'identity' }]])
  const held = new Set()
  // (entry R[k][c] of a frame known when made)
  const entry = (f, k, c) => (f.kind === 'identity' ? (k === c ? '1' : '0') : arg(f.s, 4 * k + c))
  const materialised = (r) => {
    const f = frames.get(r)
    if (f.kind === 'held') return []
    held.add(r)
    return [0, 1, 2].map((c) => XYZ.map((e, k) => `j${r}_${c}${e} = ${entry(f, k, c)}`).join('; '))
  }
  // p_a's Jacobian from p_b's: an affine warp's rows from identity kept as known, else the warp's product with each
  // column, or its difference along it
  function jacobian(s, a, b) {
    if (s.name === 'opAffine' && frames.get(b).kind === 'identity') return frames.set(a, { kind: 'affine', s }), []
    const lines = materialised(b)
    const at = [`p${b}x`, `p${b}y`, `p${b}z`], rest = args(s, floatsOf(s.name))
    frames.set(a, { kind: 'held' })
    held.add(a)
    if (FUNCTIONS[`${s.name}Along`]) return [...lines, ...[0, 1, 2].map((c) => call(`${s.name}Along`, [...at, ...XYZ.map((e) => `j${b}_${c}${e}`), ...rest], XYZ.map((e) => `j${a}_${c}${e}`)))]
    return [...lines, ...[0, 1, 2].map((c) => `${call(s.name, XYZ.map((e) => `p${b}${e} + ${STEP} * j${b}_${c}${e}`).concat(rest), XYZ.map((e) => `j${a}_${c}${e}`))}; ${XYZ.map((e) => `j${a}_${c}${e} = (j${a}_${c}${e} - p${a}${e}) / ${STEP}`).join('; ')}`)]
  }
  // a shape's distance and its gradient in the world: its own gradient, or differences, through p_b's Jacobian, scaled
  function shapeGradient(s, a, b, n) {
    const at = [`p${b}x`, `p${b}y`, `p${b}z`], rest = args(s, n - 1), scale = arg(s, n - 1), f = frames.get(b)
    const local = FUNCTIONS[`${s.name}Gradient`]
      ? [`F.${s.name}Gradient(o, ${[...at, ...rest].join(', ')}); d${a} = o[0]; const lx = o[1], ly = o[2], lz = o[3]`]
      : [`d${a} = F.${s.name}(${[...at, ...rest].join(', ')})`, `const ${XYZ.map((e, k) => `l${e} = (F.${s.name}(${at.map((v, q) => (q === k ? `${v} + ${STEP}` : v)).concat(rest).join(', ')}) - d${a}) / ${STEP}`).join(', ')}`]
    const column = (c) => (f.kind === 'held' ? XYZ.map((e) => `l${e} * j${b}_${c}${e}`) : XYZ.map((e, k) => `l${e} * ${entry(f, k, c)}`)).join(' + ')
    return ['{', ...local.map((l) => `  ${l}`), `  ${XYZ.map((e, c) => `g${a}${e} = ${scale} * (${column(c)})`).join('; ')}`, `  d${a} = d${a} * ${scale}`, '}']
  }
  // a combination's gradient: its children's by its derivative in each, its own where the core has it
  function combineGradient(s, a, b, both) {
    const weights = FUNCTIONS[`${s.name}Weights`]
      ? `F.${s.name}Weights(o, ${both.join(', ')}); const w1 = o[0], w2 = o[1]`
      : `const at = F.${s.name}(${both.join(', ')}), w1 = (F.${s.name}(${[`d${a} + ${STEP}`, ...both.slice(1)].join(', ')}) - at) / ${STEP}, w2 = (F.${s.name}(${[both[0], `d${b} + ${STEP}`, ...both.slice(2)].join(', ')}) - at) / ${STEP}`
    return [`{ ${weights}; ${XYZ.map((e) => `g${a}${e} = w1 * g${a}${e} + w2 * g${b}${e}`).join('; ')} }`]
  }
  // the bounds from i, each starting where the last ends, joined to the same register (RUN of them at most)
  function runFrom(i, end) {
    const run = [], s = steps[i]
    if (s.kind !== 'bound' || s.first || s.sign < 0) return null
    let j = i
    while (run.length < RUN && j < end && steps[j].kind === 'bound' && !steps[j].first && steps[j].sign > 0 && steps[j].a === s.a) { run.push(steps[j]); j = steps[j].past }
    return run.length > 1 ? Object.assign(run, { past: j }) : null
  }
  let replaying = false
  block(0, steps.length, '  ')
  const recorded = lines
  lines = []; bounds = 0; replaying = true
  if (near) block(0, steps.length, '  ')
  // (the registers the program uses)
  const registers = [...new Set([0, ...steps.flatMap((s) => (s.kind === 'bound' ? [] : [s.a, s.b]).filter((r) => r >= 0 && r < REGISTERS))])]
  const declared = [
    `let ${registers.map((r) => `p${r}x = 0, p${r}y = 0, p${r}z = 0, d${r} = ${FAR}`).join(', ')}`,
    ...(colours ? [`let ${registers.flatMap((r) => lanes.map((k) => `c${r}_${k} = 0`)).join(', ')}`] : []),
    ...(gradient ? [`let ${registers.flatMap((r) => [...XYZ.map((e) => `g${r}${e} = 0`), ...(held.has(r) ? [0, 1, 2].flatMap((c) => XYZ.map((e) => `j${r}_${c}${e} = 0`)) : [])]).join(', ')}`] : []),
  ]
  const ending = lanes.map((k) => `colour[${k}] = c0_${k}\n  `).join('') + (gradient ? 'grad[0] = g0x; grad[1] = g0y; grad[2] = g0z\n  ' : '')
  const body = `const o = new Float64Array(4), colour = new Float64Array(5), grad = new Float64Array(3)
const kept = new Uint8Array(${bounds})
const enclose = (texels) => {
  const n = texels.length, c = [0, 1, 2].map((e) => texels.reduce((sum, k) => sum + t[4 * k + 4 + e], 0) / n)
  return [...c, Math.max(...texels.map((k) => Math.hypot(t[4 * k + 4] - c[0], t[4 * k + 5] - c[1], t[4 * k + 6] - c[2]) + t[4 * k + 7] + t[4 * k + 3]))]
}
${runs.map((r, k) => `const R${k} = enclose([${r.join(', ')}])`).join('\n')}
${[['at', recorded], ...(near ? [['replay', lines]] : [])].map(([name, body]) => `const ${name} = (x, y, z, reach = Infinity) => {
  ${declared.join('\n  ')}
  p0x = x; p0y = y; p0z = z
${body.join('\n')}
  ${ending}return d0
}`).join('\n')}${near ? '\nat.near = replay' : ''}
at.colour = colour
at.gradient = grad
return at`
  return new Function('t', 'F', body)
}
