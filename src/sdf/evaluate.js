// A compiled program (program.js) evaluated on the CPU for many points: distances, and colours and ids if asked.
// Points and results are flat typed arrays; nothing is made per point.
import { OPS } from './gen/table.js'
import { LIBRARY as FUNCTIONS } from './gen/library.cpu.js'
import { BOUND, CUT, NAMES, REGISTERS, floatsOf, texelsOf } from './program.js'

/** program: compile()'s; points: x, y, z per point; distances: one per point; colours (optional): r, g, b, a, id;
 * bounds false evaluates every instruction (for checking the skips) */
export function evaluate(program, points, distances, colours, { bounds = true } = {}) {
  const at = pointEvaluator(program, { bounds, colours: !!colours })
  for (let i = 0; i < points.length / 3; i++) {
    distances[i] = at(points[3 * i], points[3 * i + 1], points[3 * i + 2])
    if (colours) colours.set(at.colour, 5 * i)
  }
}

/** A program's distance as a function of one point, `sdf(x, y, z)` */
export const distanceOf = (program, { bounds = true } = {}) => pointEvaluator(program, { bounds })

// a function of one point answering its distance; with colours, it leaves r, g, b, a, id in its `colour`
function pointEvaluator(program, { bounds, colours }) {
  const steps = decode(program)
  const point = new Float64Array(3 * REGISTERS)
  const distance = new Float64Array(REGISTERS)
  const colour = new Float64Array(5 * REGISTERS)
  const out = new Float64Array(3)
  const t = program.texels
  const at = (x, y, z) => {
    point[0] = x
    point[1] = y
    point[2] = z
    for (let at = 0; at < steps.length; at++) {
      const s = steps[at]
      const { kind, fn, a, b, c, args } = s
      if (kind === 'bound') {
        const [x, y, z, r] = args
        if (bounds && Math.hypot(point[0] - x, point[1] - y, point[2] - z) - r - c >= s.sign * distance[a]) at = s.past - 1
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
          for (let k = 0; k < 4; k++) colour[5 * a + k] = colour[5 * b + k] + (colour[5 * a + k] - colour[5 * b + k]) * share
          if (share < 0.5) colour[5 * a + 4] = colour[5 * b + 4]
        }
      } else distance[a] = fn(distance[a], ...args)
    }
    return distance[0]
  }
  at.colour = colour.subarray(0, 5)
  return at
}

// the program's instructions with their functions and arguments, read once
function decode({ texels, length }) {
  const steps = []
  const index = new Map()
  for (let at = 0; at < length; ) {
    index.set(at, steps.length)
    if (texels[4 * at] === BOUND || texels[4 * at] === CUT) {
      const [a, b, c] = texels.subarray(4 * at + 1, 4 * at + 4)
      steps.push({ kind: 'bound', sign: texels[4 * at] === CUT ? -1 : 1, a, c, args: Array.from(texels.subarray(4 * at + 4, 4 * at + 8)), past: at + 2 + b })
      at += 2
      continue
    }
    const name = NAMES[texels[4 * at]]
    const { kind } = OPS[name]
    const [a, b, c] = texels.subarray(4 * at + 1, 4 * at + 4)
    const values = Array.from(texels.subarray(4 * at + 4, 4 * at + 4 + floatsOf(name)))
    const step = { kind, fn: FUNCTIONS[name], a, b, c, args: values }
    if (kind === 'shape') step.scale = values.pop()
    if (kind === 'combine') Object.assign(step, { takesK: OPS[name].params.length > 0, share: FUNCTIONS[`${name}Share`] })
    steps.push(step)
    at += 1 + texelsOf(name)
  }
  index.set(length, steps.length)
  // a skip's end as a step
  for (const s of steps) if (s.kind === 'bound') s.past = index.get(s.past)
  return steps
}
