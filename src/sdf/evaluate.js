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

// a function of one point answering its distance; with colours, it leaves r, g, b, a, id in its `colour`
export function pointEvaluator(program, { bounds = true, colours = false, cells = null }) {
  const steps = decode(program)
  const point = new Float64Array(3 * REGISTERS)
  const distance = new Float64Array(REGISTERS)
  const colour = new Float64Array(5 * REGISTERS)
  const out = new Float64Array(3)
  const t = program.texels
  const whole = [0, program.length]
  const at = (x, y, z) => {
    point[0] = x
    point[1] = y
    point[2] = z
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
        const { kind, fn, a, b, c, args } = s
        if (kind === 'bound') {
          const [x, y, z, r] = args
          if (bounds && !s.first && Math.hypot(point[0] - x, point[1] - y, point[2] - z) - r - c >= s.sign * distance[a]) at = s.past - 1
        } else if (kind === 'warp') {
          fn(out, point[3 * b], point[3 * b + 1], point[3 * b + 2], ...args)
          point.set(out, 3 * a)
        } else if (kind === 'shape') {
          distance[a] = fn(point[3 * b], point[3 * b + 1], point[3 * b + 2], ...args) * s.scale
          if (colours) for (let k = 0; k < 4; k++) colour[5 * a + k] = t[4 * c + k]
          if (colours) colour[5 * a + 4] = t[4 * c + 4]
        } else if (kind === 'combine') {
          const d1 = distance[a]
          const d2 = distance[b]
          distance[a] = s.takesK ? fn(d1, d2, c) : fn(d1, d2)
          if (colours) {
            const share = s.share(d1, d2, c)
            for (let k = 0; k < 4; k++) colour[5 * a + k] = colour[5 * b + k] * (1 - share) + colour[5 * a + k] * share
            if (share < 0.5) colour[5 * a + 4] = colour[5 * b + 4]
          }
        } else distance[a] = fn(distance[a], ...args)
      }
    }
    return distance[0]
  }
  at.colour = colour.subarray(0, 5)
  return at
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
 * that point's bounds kept (each kept then if it might be within near: so the same answer, for less) */
export function specialisedEvaluator(program, { colours = false, near = 0 } = {}) {
  const key = `${colours}|${near}|${program.structure}`
  if (!made.has(key)) made.set(key, made1(program, colours, near))
  return made.get(key)(program.texels, FUNCTIONS)
}

// (how many bounds in turn one test may pass over)
const RUN = 5
// the unions a shape at least their blend beyond the rest leaves as it was (k: by the blend its texel holds)
const UNIONS = { opUnion: 'hard', opSmoothUnion: 'k' }

function made1(program, colours, near) {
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
        const skip = `Math.sqrt((p0x - R${k}[0]) ** 2 + (p0y - R${k}[1]) ** 2 + (p0z - R${k}[2]) ** 2) - R${k}[3]${near ? ` - ${2 * near}` : ''} >= d${s.a}`
        lines.push(`${pad}if (${!near ? `!(${skip})` : replaying ? `kept[${kept}]` : `(kept[${kept}] = +!(${skip}))`}) {`)
        block(i, run.past, `${pad}  `, true)
        lines.push(`${pad}}`)
        i = run.past
        continue
      }
      // (a first bound skips nothing: what it holds runs in line)
      if (s.kind === 'bound' && s.first) {
        bounds++
        i++
        continue
      }
      if (s.kind === 'bound') {
        const [x, y, z] = [4, 5, 6].map((k) => t(4 * s.texel + k))
        // (a register moves at most as far as the point, so a bound twice near past it skips for any point within near)
        const skip = `Math.sqrt((p0x - ${x}) ** 2 + (p0y - ${y}) ** 2 + (p0z - ${z}) ** 2) - ${t(4 * s.texel + 7)} - ${t(4 * s.texel + 3)}${near ? ` - ${2 * near}` : ''} >= ${s.sign < 0 ? '-' : ''}d${s.a}`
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
      if (s.kind === 'warp') lines.push(`${pad}${call(s.name, [`p${b}x`, `p${b}y`, `p${b}z`, ...args(s, n)], [`p${a}x`, `p${a}y`, `p${a}z`])}`)
      else if (s.kind === 'shape') {
        lines.push(`${pad}${call(s.name, [`p${b}x`, `p${b}y`, `p${b}z`, ...args(s, n - 1)], `d${a}`)}; d${a} = d${a} * ${arg(s, n - 1)}`)
        if (colours) lines.push(`${pad}${lanes.map((k) => `c${a}_${k} = ${t(4 * s.c + k)}`).join('; ')}`)
      } else if (s.kind === 'combine') {
        const k = s.takesK ? `, ${t(4 * s.texel + 3)}` : ''
        if (colours) lines.push(`${pad}{ const h = F.${s.name}Share(d${a}, d${b}${s.takesK ? k : ', 0'}); ${lanes.slice(0, -1).map((q) => `c${a}_${q} = c${b}_${q} * (1 - h) + c${a}_${q} * h; `).join('')}if (h < 0.5) c${a}_4 = c${b}_4 }`)
        lines.push(`${pad}${call(s.name, [`d${a}`, `d${b}`, ...(s.takesK ? [t(4 * s.texel + 3)] : [])], `d${a}`)}`)
      } else lines.push(`${pad}${call(s.name, [`d${a}`, ...args(s, n)], `d${a}`)}`)
      i++
    }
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
  const registers = Array.from({ length: REGISTERS }, (_, r) => r)
  const declared = [
    `let ${registers.map((r) => `p${r}x = 0, p${r}y = 0, p${r}z = 0, d${r} = ${FAR}`).join(', ')}`,
    ...(colours ? [`let ${registers.flatMap((r) => lanes.map((k) => `c${r}_${k} = 0`)).join(', ')}`] : []),
  ]
  const ending = lanes.map((k) => `colour[${k}] = c0_${k}\n  `).join('')
  const body = `const o = new Float64Array(3), colour = new Float64Array(5)
const kept = new Uint8Array(${bounds})
const enclose = (texels) => {
  const n = texels.length, c = [0, 1, 2].map((e) => texels.reduce((sum, k) => sum + t[4 * k + 4 + e], 0) / n)
  return [...c, Math.max(...texels.map((k) => Math.hypot(t[4 * k + 4] - c[0], t[4 * k + 5] - c[1], t[4 * k + 6] - c[2]) + t[4 * k + 7] + t[4 * k + 3]))]
}
${runs.map((r, k) => `const R${k} = enclose([${r.join(', ')}])`).join('\n')}
${[['at', recorded], ...(near ? [['replay', lines]] : [])].map(([name, body]) => `const ${name} = (x, y, z) => {
  ${declared.join('\n  ')}
  p0x = x; p0y = y; p0z = z
${body.join('\n')}
  ${ending}return d0
}`).join('\n')}${near ? '\nat.near = replay' : ''}
at.colour = colour
return at`
  return new Function('t', 'F', body)
}
