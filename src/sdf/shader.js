// A program's evaluation in WGSL, GLSL or C#: sdfDistance(p) and sdfSurface(p) (its colour and shape id).
// The interpreter reads any program of the ops it is made for from the texture sdfProgram. The specialised form is
// made for one program's structure and reads the same texture at fixed addresses, so it stays right while
// compile(scene).structure is unchanged. Both come from one description of each instruction below.
// library: the generated modules of the target (e.g. gen/shapes.wgsl.js), those holding the ops used.
// With cells (src/sdf/prune, read from the texture sdfCells), a far cell answers its bound, and the interpreter runs
// only the ranges of the program p's cell keeps. With count, a debugging variant, each form counts the shapes and
// combinations it runs in sdfNodes.
import { OPS } from './gen/table.js'
import { BOUND, BOUND_TEXELS, CUT, FAR, FIRST, REGISTERS, NAMES, WIDTH, floatsOf, texelsOf } from './program.js'
import { cellReads } from './prune/cells.js'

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
function instruction(target, name, { pc, a, b, c }, surface, count = false) {
  const { kind } = OPS[name]
  const counted = count && kind !== 'warp' ? ['sdfNodes = sdfNodes + 1.0;'] : []
  const at = (i) => (typeof pc === 'number' ? pc + i : `${pc} + ${i}`)
  const reads = Array.from({ length: texelsOf(name) }, (_, i) => target.declare(false, `t${i}`, 'vec4', `sdfTexel(${at(i + 1)})`))
  const args = argumentsOf(target, name)
  if (kind === 'warp') return [...reads, `points[${a}] = ${target.call(name, [`points[${b}]`, ...args])};`]
  if (kind === 'modify') return [...reads, `distances[${a}] = ${target.call(name, [`distances[${a}]`, ...args])};`, ...counted]
  if (kind === 'shape') {
    const scale = floatsOf(name) - 1
    const lines = [...reads, `distances[${a}] = ${target.call(name, [`points[${b}]`, ...args])} * t${scale >> 2}.${LANES[scale & 3]};`]
    if (surface) lines.push(`colours[${a}] = sdfTexel(${target.int(c)});`, `ids[${a}] = sdfTexel(${target.int(c)} + 1).x;`)
    return [...lines, ...counted]
  }
  const k = OPS[name].params.length ? [c] : []
  const lines = [
    target.declare(false, 'd1', 'f32', `distances[${a}]`),
    target.declare(false, 'd2', 'f32', `distances[${b}]`),
    `distances[${a}] = ${target.call(name, ['d1', 'd2', ...k])};`,
    ...counted,
  ]
  if (surface) {
    lines.push(
      target.declare(false, 'share', 'f32', target.call(`${name}Share`, ['d1', 'd2', c])),
      `colours[${a}] = colours[${b}] * (1.0 - share) + colours[${a}] * share;`,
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
// a far cell's bound for p (cell: its SdfCell)
const farCell = (target, surface) => [
  target.declare(false, 'cell', 'SdfCell', 'sdfCellAt(p)'),
  target.declare(false, 'count', 'i32', `${target.pick('cell.record < 0', '2', target.int('sdfCellTexel(max(cell.record, 0)).z'))}`),
  'if (count == 0) {',
  `  return ${surface ? target.construct('SdfSurface', [target.construct('vec4', ['0.0']), '0.0']) : 'sdfFarBound(cell, p)'};`,
  '}',
]
// whether the world point lies beyond a bound's sphere by more than the margin and the distance it is against (the
// result so far, negated for a cutter): its skip
const far = (sphere, margin, against) => `length(points[0] - ${sphere}.xyz) - ${sphere}.w - ${margin} >= ${against}`
const ending = (target, surface) => [`return ${surface ? target.construct('SdfSurface', ['colours[0]', 'ids[0]']) : 'distances[0]'};`]
const signature = (target, surface, body, name = '') =>
  target.define(`${surface ? 'sdfSurface' : 'sdfDistance'}${name}`, [['p', 'vec3']], surface ? 'SdfSurface' : 'f32', body.map((l) => `  ${l}`))

function preamble(target, library, names, { cells, count }) {
  const helpers = [...names].flatMap((n) => (OPS[n].kind === 'combine' ? [n, `${n}Share`] : [n]))
  return [
    ...target.texels('sdfProgram', WIDTH),
    ...(cells ? [cellReads(target.language)] : []),
    target.struct('SdfSurface', [['colour', 'vec4'], ['id', 'f32']]),
    ...(count ? [target.global('f32', 'sdfNodes')] : []),
    ...functions(library, helpers),
  ]
}

/** what a compute pass needs to run instructions itself: the ops' functions and sdfLength(op) (code), and statements
 * running the instruction at texel pc whose header is h, into the arrays points and distances (dispatch) */
export function operations(target, library, ops) {
  const names = [...ops].filter((n) => OPS[n])
  const helpers = names.flatMap((n) => (OPS[n].kind === 'combine' ? [n, `${n}Share`] : [n]))
  return {
    code: [...functions(library, helpers), lengths(target, names)].join('\n'),
    dispatch: (pc) =>
      target.choose(
        `${target.int('h.x')}`,
        names.map((n) => [OPS[n].code, instruction(target, n, { pc, a: target.int('h.y'), b: target.int('h.z'), c: 'h.w' }, false)]),
      ),
  }
}

// how many texels follow each op's header
const lengths = (target, names) =>
  target.define('sdfLength', [['op', 'i32']], 'i32', [
    ...target.choose(
      'op',
      names.map((n) => [OPS[n].code, [`return ${texelsOf(n)};`]]),
    ),
    '  return 0;',
  ])

/** the interpreter for programs of the given ops (a Set of names): a program ends at a header of op -1 */
export function interpreter(target, library, ops, { cells = false, count = false } = {}) {
  const names = [...ops].filter((n) => OPS[n])
  // the program from pc to end: a skip may pass end
  const run = (surface) =>
    target.until('pc >= end', [
      target.declare(false, 'h', 'vec4', 'sdfTexel(pc)'),
      target.declare(false, 'op', 'i32', target.int('h.x')),
      target.declare(false, 'a', 'i32', target.int('h.y')),
      target.declare(false, 'b', 'i32', target.int('h.z')),
      `if (op == ${BOUND} || op == ${CUT} || op == ${FIRST}) {`,
      `  ${target.declare(false, 'sphere', 'vec4', 'sdfTexel(pc + 1)')}`,
      `  pc = pc + ${BOUND_TEXELS};`,
      `  if (op != ${FIRST} && ${far('sphere', 'h.w', `${target.pick(`op == ${CUT}`, '-1.0', '1.0')} * distances[a]`)}) { pc = pc + b; }`,
      '  continue;',
      '}',
      `if (op < 0) { break; }`,
      ...target.choose(
        'op',
        names.map((n) => [OPS[n].code, instruction(target, n, { pc: 'pc', a: 'a', b: 'b', c: 'h.w' }, surface, count)]),
      ),
      `pc = pc + 1 + ${target.call('sdfLength', ['op'])};`,
    ])
  // each range of the cell's list in turn; a pruned first leaves FAR, unless a skip passed it
  const ranges = (surface) => [
    target.declare(false, 'list', 'i32', target.pick('cell.record < 0', '0', target.int('sdfCellTexel(max(cell.record, 0)).y'))),
    ...target.until('r >= count', [
      target.declare(false, 'start', 'i32', 'sdfEntry(list + r)'),
      target.declare(false, 'end', 'i32', 'sdfEntry(list + r + 1)'),
      'r = r + 2;',
      'if (end == 0) {',
      '  if (start >= pc) {',
      `    ${target.declare(false, 'h', 'vec4', 'sdfTexel(start)')}`,
      `    distances[${target.int('h.y')}] = ${target.float(FAR)};`,
      `    pc = start + ${BOUND_TEXELS} + ${target.int('h.z')};`,
      '  }',
      '  continue;',
      '}',
      'pc = max(pc, start);',
      ...run(surface),
    ]),
  ]
  const body = (surface) => [
    ...(cells ? farCell(target, surface) : []),
    ...registers(target, surface),
    target.declare(true, 'pc', 'i32', target.int('0')),
    ...(cells ? [target.declare(true, 'r', 'i32', target.int('0')), ...ranges(surface)] : [target.declare(false, 'end', 'i32', target.int('1 << 30')), ...run(surface)]),
    ...ending(target, surface),
  ]
  return [...preamble(target, library, names, { cells, count }), lengths(target, names), signature(target, false, body(false)), signature(target, true, body(true))].join('\n')
}

/** a shader for programs of this one's structure, its numbers still read from the texture. Several of them go in one
 * shader by name (each pair named sdfDistance<name> and sdfSurface<name>), one alone made with shared, the ops of all,
 * holding the declarations they share */
export function specialised(target, library, program, { cells = false, count = false, name = '', shared = undefined } = {}) {
  const t = program.texels
  const names = new Set()
  // the statements for the instructions from texel at up to end, a bound's skip as an if around what it skips
  const block = (at, end, surface) => {
    const lines = []
    while (at < end) {
      const [op, a, b, c] = t.subarray(4 * at, 4 * at + 4)
      if (op === BOUND || op === CUT || op === FIRST) {
        const past = at + BOUND_TEXELS + b
        const inner = block(at + BOUND_TEXELS, past, surface).map((l) => `  ${l}`)
        if (op === FIRST) lines.push(...inner)
        else lines.push(`if (!(${far(`sdfTexel(${at + 1})`, `sdfTexel(${at}).w`, `${op === CUT ? '-' : ''}distances[${a}]`)})) {`, ...inner, '}')
        at = past
        continue
      }
      const name = NAMES[op]
      names.add(name)
      const step = { pc: at, a, b, c: OPS[name].kind === 'combine' ? `sdfTexel(${at}).w` : c }
      lines.push('{', ...instruction(target, name, step, surface, count).map((l) => `  ${l}`), '}')
      at += 1 + texelsOf(name)
    }
    return lines
  }
  const body = (surface) => [...(cells ? farCell(target, surface) : []), ...registers(target, surface), ...block(0, program.length, surface), ...ending(target, surface)]
  const distance = body(false)
  const surface = body(true)
  const declared = shared === undefined ? names : shared && new Set([...shared].filter((n) => OPS[n]))
  return [...(declared ? preamble(target, library, declared, { cells, count }) : []), signature(target, false, distance, name), signature(target, true, surface, name)].join('\n')
}
