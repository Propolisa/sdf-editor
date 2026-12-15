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
