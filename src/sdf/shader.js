// A program's evaluation in WGSL or GLSL: sdfDistance(p) and sdfSurface(p) (its colour and shape id).
// The interpreter reads any program of the ops it is made for from the texture sdfProgram. The specialised form is
// made for one program's structure and reads the same texture at fixed addresses, so it stays right while
// compile(scene).structure is unchanged. Both come from one description of each instruction below.
// library: the generated modules of the target (e.g. gen/shapes.wgsl.js), those holding the ops used.
import { OPS } from './gen/table.js'
import { REGISTERS, NAMES, WIDTH, floatsOf, texelsOf } from './program.js'

const FLOATS = { f32: 1, vec2: 2, vec3: 3, vec4: 4 }
const LANES = 'xyzw'

// the ops' functions and what they call, each once, in an order that defines a function before its use
function functions(library, names) {
  const all = Object.assign({}, ...library.map((m) => m.FUNCTIONS))
  const seen = new Set()
  const add = (name) => {
    if (seen.has(name) || !all[name]) return
    all[name].uses.forEach(add)
    seen.add(name)
  }
  names.forEach(add)
  return [...library.map((m) => m.CONSTANTS).filter(Boolean), ...[...seen].map((n) => all[n].code)]
}

// an op's arguments as expressions over its texels t0, t1 ... (packed tight after the header)
function argumentsOf(target, name) {
  let at = 0
  return OPS[name].params.map(([, type]) => {
    const lanes = Array.from({ length: FLOATS[type] }, (_, i) => at + i)
    at += lanes.length
    const texel = lanes[0] >> 2
    if (lanes.length === 4 && lanes[0] % 4 === 0) return `t${texel}`
    if (lanes.every((l) => l >> 2 === texel)) return `t${texel}.${lanes.map((l) => LANES[l & 3]).join('')}`
    return target.construct(type, lanes.map((l) => `t${l >> 2}.${LANES[l & 3]}`))
  })
}

// one instruction's statements: at its texel address pc, header lanes a, b, c (expressions or numbers)
function instruction(target, name, { pc, a, b, c }, surface) {
  const { kind } = OPS[name]
  const at = (i) => (typeof pc === 'number' ? pc + i : `${pc} + ${i}`)
  const reads = Array.from({ length: texelsOf(name) }, (_, i) => target.declare(false, `t${i}`, 'vec4', `sdfTexel(${at(i + 1)})`))
  const args = argumentsOf(target, name)
  if (kind === 'warp') return [...reads, `points[${a}] = ${target.call(name, [`points[${b}]`, ...args])};`]
  if (kind === 'modify') return [...reads, `distances[${a}] = ${target.call(name, [`distances[${a}]`, ...args])};`]
  if (kind === 'shape') {
    const scale = floatsOf(name) - 1
    const lines = [...reads, `distances[${a}] = ${target.call(name, [`points[${b}]`, ...args])} * t${scale >> 2}.${LANES[scale & 3]};`]
    if (surface) lines.push(`colours[${a}] = sdfTexel(${target.int(c)});`, `ids[${a}] = sdfTexel(${target.int(c)} + 1).x;`)
    return lines
  }
  const k = OPS[name].params.length ? [c] : []
  const lines = [
    target.declare(false, 'd1', 'f32', `distances[${a}]`),
    target.declare(false, 'd2', 'f32', `distances[${b}]`),
    `distances[${a}] = ${target.call(name, ['d1', 'd2', ...k])};`,
  ]
  if (surface) {
    lines.push(
      target.declare(false, 'share', 'f32', target.call(`${name}Share`, ['d1', 'd2', c])),
      `colours[${a}] = mix(colours[${b}], colours[${a}], share);`,
      `ids[${a}] = ${target.pick('share < 0.5', `ids[${b}]`, `ids[${a}]`)};`,
    )
  }
  return lines
}

function registers(target, surface) {
  return [
    target.array('vec3', 'points', REGISTERS),
    target.array('f32', 'distances', REGISTERS),
    ...(surface ? [target.array('vec4', 'colours', REGISTERS), target.array('f32', 'ids', REGISTERS)] : []),
    'points[0] = p;',
  ]
}
const ending = (surface) => (surface ? ['return SdfSurface(colours[0], ids[0]);'] : ['return distances[0];'])
const signature = (target, surface, body) =>
  target.define(surface ? 'sdfSurface' : 'sdfDistance', [['p', 'vec3']], surface ? 'SdfSurface' : 'f32', body.map((l) => `  ${l}`))

function preamble(target, library, names) {
  const helpers = [...names].flatMap((n) => (OPS[n].kind === 'combine' ? [n, `${n}Share`] : [n]))
  return [
    ...target.texels('sdfProgram', WIDTH),
    target.struct('SdfSurface', [['colour', 'vec4'], ['id', 'f32']]),
    ...functions(library, helpers),
  ]
}

/** the interpreter for programs of the given ops (a Set of names): a program ends at a header of op -1 */
export function interpreter(target, library, ops) {
  const names = [...ops].filter((n) => OPS[n])
  const body = (surface) => [
    ...registers(target, surface),
    target.declare(true, 'pc', 'i32', target.int('0')),
    ...target.until('false', [
      target.declare(false, 'h', 'vec4', 'sdfTexel(pc)'),
      target.declare(false, 'op', 'i32', target.int('h.x')),
      `if (op < 0) { break; }`,
      target.declare(false, 'a', 'i32', target.int('h.y')),
      target.declare(false, 'b', 'i32', target.int('h.z')),
      ...target.choose(
        'op',
        names.map((n) => [OPS[n].code, instruction(target, n, { pc: 'pc', a: 'a', b: 'b', c: 'h.w' }, surface)]),
      ),
      `pc = pc + 1 + ${target.call('sdfLength', ['op'])};`,
    ]),
    ...ending(surface),
  ]
  const lengths = target.define('sdfLength', [['op', 'i32']], 'i32', [
    ...target.choose(
      'op',
      names.map((n) => [OPS[n].code, [`return ${texelsOf(n)};`]]),
    ),
    '  return 0;',
  ])
  return [...preamble(target, library, names), lengths, signature(target, false, body(false)), signature(target, true, body(true))].join('\n')
}

/** a shader for programs of this one's structure, its numbers still read from the texture */
export function specialised(target, library, program) {
  const steps = []
  for (let at = 0; at < program.length; ) {
    const t = program.texels
    const name = NAMES[t[4 * at]]
    const kind = OPS[name].kind
    steps.push({ name, pc: at, a: t[4 * at + 1], b: t[4 * at + 2], c: kind === 'combine' ? `sdfTexel(${at}).w` : t[4 * at + 3] })
    at += 1 + texelsOf(name)
  }
  const body = (surface) => [
    ...registers(target, surface),
    ...steps.flatMap((s) => ['{', ...instruction(target, s.name, s, surface).map((l) => `  ${l}`), '}']),
    ...ending(surface),
  ]
  return [...preamble(target, library, new Set(steps.map((s) => s.name))), signature(target, false, body(false)), signature(target, true, body(true))].join('\n')
}
