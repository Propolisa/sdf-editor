// A program's evaluation in WGSL, GLSL or C#: sdfDistance(p) and sdfSurface(p) (its colour and shape id), and with
// gradient sdfNear(p, pOther, reach) (its distance and gradient at p in one vec4, its shape id, and its distance at pOther: src/sdf/gradients),
// both points in one walk of the program, which passes over a bound only where it is far from both. The near form
// answers exactly only within reach (a program's slack past it, for its blends): a bound beyond the reach is passed
// over, and a first bound beyond it leaves its sphere's distance, a lower bound with no slope.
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
const XYZ = ['x', 'y', 'z']
// (the step of differences for an op without its own gradient, in f32)
const STEP = '0.0001'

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

// a vec3 of lanes, each from its lane name
const lanes3 = (target, lane) => target.construct('vec3', XYZ.map(lane))
// the gradient's statements for one instruction (as instruction's, its reads and arguments made): each register's
// Jacobian in columns jx, jy, jz, pulled through each warp; a shape's gradient through its point's; a combination's its
// children's by its weights (or, an op without them, by its colour's share)
function nearInstruction(target, name, step, args, all) {
  return [...nearOwn(target, name, step, args, all), 'if (pair) {', ...other(target, name, step, args).map((l) => `  ${l}`), '}']
}
// the same instruction's plain distance at the second point
function other(target, name, { a, b, c }, args) {
  const { kind } = OPS[name]
  if (kind === 'warp') return [`others[${a}] = ${target.call(name, [`others[${b}]`, ...args])};`]
  if (kind === 'modify') return [`otherDistances[${a}] = ${target.call(name, [`otherDistances[${a}]`, ...args])};`]
  if (kind === 'shape') {
    const scale = floatsOf(name) - 1
    return [`otherDistances[${a}] = ${target.call(name, [`others[${b}]`, ...args])} * t${scale >> 2}.${LANES[scale & 3]};`]
  }
  const k = OPS[name].params.length ? [c] : []
  return [`otherDistances[${a}] = ${target.call(name, [`otherDistances[${a}]`, `otherDistances[${b}]`, ...k])};`]
}
function nearOwn(target, name, { a, b, c }, args, all) {
  const { kind } = OPS[name]
  if (kind === 'warp') {
    const moved = (e) => target.call(name, [lanes3(target, (f) => `points[${b}].${f} + ${STEP} * j${e}[${b}].${f}`), ...args])
    const along = all[`${name}Along`]
      ? XYZ.map((e) => `j${e}[${a}] = ${target.call(`${name}Along`, [`points[${b}]`, `j${e}[${b}]`, ...args])};`)
      : XYZ.flatMap((e) => [target.declare(false, `m${e}`, 'vec3', moved(e)), `j${e}[${a}] = ${lanes3(target, (f) => `(m${e}.${f} - q.${f}) / ${STEP}`)};`])
    return [target.declare(false, 'q', 'vec3', target.call(name, [`points[${b}]`, ...args])), ...along, `points[${a}] = q;`]
  }
  if (kind === 'modify')
    return [
      ...(all[`${name}Weight`] ? [`grads[${a}] = ${lanes3(target, (e) => `grads[${a}].${e} * ${target.call(`${name}Weight`, [`distances[${a}]`, ...args])}`)};`] : []),
      `distances[${a}] = ${target.call(name, [`distances[${a}]`, ...args])};`,
    ]
  if (kind === 'shape') {
    const scale = floatsOf(name) - 1, rest = args, s = `t${scale >> 2}.${LANES[scale & 3]}`
    const own = all[`${name}Gradient`]
      ? [target.declare(false, 'g', 'vec4', target.call(`${name}Gradient`, [`points[${b}]`, ...rest]))]
      : [
          target.declare(false, 'g0', 'f32', target.call(name, [`points[${b}]`, ...rest])),
          target.declare(false, 'g', 'vec4', target.construct('vec4', ['g0', ...XYZ.map((e) => `(${target.call(name, [lanes3(target, (f) => `points[${b}].${f}${f === e ? ` + ${STEP}` : ''}`), ...rest])} - g0) / ${STEP}`)])),
        ]
    return [
      ...own,
      `distances[${a}] = g.x * ${s};`,
      `grads[${a}] = ${lanes3(target, (e) => `${s} * (g.y * j${e}[${b}].x + g.z * j${e}[${b}].y + g.w * j${e}[${b}].z)`)};`,
      `ids[${a}] = sdfTexel(${target.int(c)} + 1).x;`,
    ]
  }
  const k = OPS[name].params.length ? [c] : []
  return [
    target.declare(false, 'd1', 'f32', `distances[${a}]`),
    target.declare(false, 'd2', 'f32', `distances[${b}]`),
    all[`${name}Weights`]
      ? target.declare(false, 'w', 'vec2', target.call(`${name}Weights`, ['d1', 'd2', c]))
      : target.declare(false, 'w', 'vec2', target.construct('vec2', [target.call(`${name}Share`, ['d1', 'd2', c]), `1.0 - ${target.call(`${name}Share`, ['d1', 'd2', c])}`])),
    `grads[${a}] = ${lanes3(target, (e) => `w.x * grads[${a}].${e} + w.y * grads[${b}].${e}`)};`,
    `ids[${a}] = ${target.pick(`${target.call(`${name}Share`, ['d1', 'd2', c])} < 0.5`, `ids[${b}]`, `ids[${a}]`)};`,
    `distances[${a}] = ${target.call(name, ['d1', 'd2', ...k])};`,
  ]
}

// one instruction's statements: at its texel address pc, header lanes a, b, c (expressions or numbers); surface true
// for the colour and id, 'near' for the gradient and id (all: the library's functions by name)
function instruction(target, name, { pc, a, b, c }, surface, count = false, all = {}) {
  const { kind } = OPS[name]
  const counted = count && kind !== 'warp' ? ['sdfNodes = sdfNodes + 1.0;'] : []
  const at = (i) => (typeof pc === 'number' ? pc + i : `${pc} + ${i}`)
  const reads = Array.from({ length: texelsOf(name) }, (_, i) => target.declare(false, `t${i}`, 'vec4', `sdfTexel(${at(i + 1)})`))
  const args = argumentsOf(target, name)
  if (surface === 'near') return [...reads, ...nearInstruction(target, name, { a, b, c }, args, all), ...counted]
  if (kind === 'warp') return [...reads, `points[${a}] = ${target.call(name, [`points[${b}]`, ...args])};`]
  if (kind === 'modify') return [...reads, `distances[${a}] = ${target.call(name, [`distances[${a}]`, ...args])};`, ...counted]
  if (kind === 'shape') {
    const scale = floatsOf(name) - 1
    const lines = [...reads, `distances[${a}] = ${target.call(name, [`points[${b}]`, ...args])} * t${scale >> 2}.${LANES[scale & 3]};`]
    if (surface) lines.push(`colours[${a}] = sdfTexel(${target.int(c)});`, `props[${a}] = sdfTexel(${target.int(c)} + 1);`, `ids[${a}] = props[${a}].x;`)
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
      // metallic and roughness blend as the colour does; the slot is the nearer shape's, as the id is
      target.declare(false, 'slot', 'f32', target.pick('share < 0.5', `props[${b}].w`, `props[${a}].w`)),
      `props[${a}] = props[${b}] * (1.0 - share) + props[${a}] * share;`,
      `props[${a}].w = slot;`,
    )
  }
  return lines
}

function registers(target, surface) {
  const near = surface === 'near'
  return [
    target.array('vec3', 'points', REGISTERS),
    target.array('f32', 'distances', REGISTERS),
    ...(surface === true ? [target.array('vec4', 'colours', REGISTERS), target.array('vec4', 'props', REGISTERS)] : []),
    ...(surface ? [target.array('f32', 'ids', REGISTERS)] : []),
    ...(near ? [...XYZ.map((e) => target.array('vec3', `j${e}`, REGISTERS)), target.array('vec3', 'grads', REGISTERS)] : []),
    ...(near ? [target.array('vec3', 'others', REGISTERS), target.array('f32', 'otherDistances', REGISTERS), 'others[0] = pOther;'] : []),
    ...(near ? [target.declare(false, 'pair', 'bool', 'pOther.x != p.x || pOther.y != p.y || pOther.z != p.z')] : []),
    'points[0] = p;',
    ...(near ? XYZ.map((e) => `j${e}[0] = ${target.construct('vec3', XYZ.map((f) => (f === e ? '1.0' : '0.0')))};`) : []),
  ]
}
// a far cell's bound for p (cell: its SdfCell), where it is at least sdfFloor: the view's hit tolerance there, which a
// cell as small as a pixel's cone falls within. Nearer, and for a surface, p takes the whole program, as outside the cells
const farCell = (target, surface) => [
  target.declare(true, 'cell', 'SdfCell', 'sdfCellAt(p)'),
  `if (cell.record >= 0 && ${target.int('sdfCellTexel(cell.record).z')} == 0) {`,
  ...(surface ? [] : [`  ${target.declare(false, 'bound', 'f32', 'sdfFarBound(cell, p)')}`, '  if (abs(bound) >= sdfFloor) { return bound; }']),
  '  cell.record = -1;',
  '}',
  target.declare(false, 'count', 'i32', `${target.pick('cell.record < 0', '2', target.int('sdfCellTexel(max(cell.record, 0)).z'))}`),
]
// whether the world point lies beyond a bound's sphere by more than the margin and the distance it is against (the
// result so far, negated for a cutter): its skip
// (squared, with no root; the near form's: far from both its points)
const far = (sphere, margin, against, surface) =>
  surface === 'near'
    ? `(${far(sphere, margin, against)} && (!pair || ${beyond('others[0]', sphere, margin, against.replaceAll('distances[', 'otherDistances['))}))`
    : beyond('points[0]', sphere, margin, against)
const beyond = (p, sphere, margin, against) => `sdfBeyond(dot(${p} - ${sphere}.xyz, ${p} - ${sphere}.xyz), ${sphere}.w + ${margin} + ${against})`
// what a bound's skip is against: the result so far (negated for a cutter); the near form's no further than its
// reach, as it answers only distances within it
// (cut: whether it is a cutter, a condition or, known, a boolean)
const against = (target, surface, cut, a) => {
  const [cutter, joined] = [`-distances[${a}]`, surface === 'near' ? `min(distances[${a}], reach)` : `distances[${a}]`]
  return typeof cut === 'boolean' ? (cut ? cutter : joined) : target.pick(cut, cutter, joined)
}
// a first bound beyond the near form's reach: what it holds left at its sphere's distance, a lower bound, with no slope
const lowered = (target, sphere, margin, a) => [
  `distances[${a}] = sqrt(dot(points[0] - ${sphere}.xyz, points[0] - ${sphere}.xyz)) - ${sphere}.w - ${margin};`,
  `otherDistances[${a}] = sqrt(dot(others[0] - ${sphere}.xyz, others[0] - ${sphere}.xyz)) - ${sphere}.w - ${margin};`,
  `grads[${a}] = ${target.construct('vec3', ['0.0', '0.0', '0.0'])};`,
  `ids[${a}] = 0.0;`,
]
// each form's function and what it returns
const RESULT = { false: ['sdfDistance', 'f32'], true: ['sdfSurface', 'SdfSurface'], near: ['sdfNear', 'SdfNear'] }
const ending = (target, surface) => [
  `return ${
    surface === 'near'
      ? target.construct('SdfNear', [target.construct('vec4', ['distances[0]', 'grads[0].x', 'grads[0].y', 'grads[0].z']), 'ids[0]', target.pick('pair', 'otherDistances[0]', 'distances[0]')])
      : surface
        ? target.construct('SdfSurface', ['colours[0]', 'ids[0]', 'props[0]'])
        : 'distances[0]'
  };`,
]
const signature = (target, surface, body, name = '') => {
  const [fn, type] = RESULT[surface]
  return target.define(`${fn}${name}`, surface === 'near' ? [['p', 'vec3'], ['pOther', 'vec3'], ['reach', 'f32']] : [['p', 'vec3']], type, body.map((l) => `  ${l}`))
}
// the functions an op needs, its gradient's with gradient
const helpersOf = (n, gradient) => {
  const kind = OPS[n].kind
  const own = kind === 'combine' ? [n, `${n}Share`] : [n]
  if (!gradient) return own
  return [...own, ...{ combine: [`${n}Weights`], warp: [`${n}Along`], shape: [`${n}Gradient`], modify: [`${n}Weight`] }[kind]]
}

function preamble(target, library, names, { cells, count, gradient }) {
  const helpers = [...names].flatMap((n) => helpersOf(n, gradient))
  return [
    ...target.texels('sdfProgram', WIDTH),
    ...(cells ? [cellReads(target.language), target.global('f32', 'sdfFloor')] : []),
    target.struct('SdfSurface', [['colour', 'vec4'], ['id', 'f32'], ['props', 'vec4']]),
    ...(gradient ? [target.struct('SdfNear', [['near', 'vec4'], ['id', 'f32'], ['other', 'f32']])] : []),
    ...(count ? [target.global('f32', 'sdfNodes')] : []),
    target.define('sdfBeyond', [['dd', 'f32'], ['e', 'f32']], 'bool', ['return e <= 0.0 || dd >= e * e;']),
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

const libraryOf = (library) => Object.assign({}, ...library.map((m) => m.FUNCTIONS))
// the forms made: distance and surface, and with gradient near
const formsOf = (gradient) => (gradient ? [false, true, 'near'] : [false, true])

/** the interpreter for programs of the given ops (a Set of names): a program ends at a header of op -1. With subgroups
 * (WGSL's, enabled by the module), a subgroup walks the program together: it passes over a bound only when each of its
 * lanes may, a lane far from it idling to its end, so all run the same instruction at once */
export function interpreter(target, library, ops, { cells = false, count = false, gradient = false, subgroups = false } = {}) {
  const names = [...ops].filter((n) => OPS[n])
  const all = libraryOf(library)
  // (a first bound skips only for the near form, beyond its reach)
  const skips = (surface) =>
    surface === 'near'
      ? target.pick(`op == ${FIRST}`, far('sphere', 'h.w', 'reach', surface), far('sphere', 'h.w', against(target, surface, `op == ${CUT}`, 'a'), surface))
      : `(op != ${FIRST} && ${far('sphere', 'h.w', against(target, surface, `op == ${CUT}`, 'a'), surface)})`
  const lower = (surface) => (surface === 'near' ? [`  if (op == ${FIRST}) {`, ...lowered(target, 'sphere', 'h.w', 'a').map((l) => `    ${l}`), '  }'] : [])
  const choose = (surface) =>
    target.choose(
      'op',
      names.map((n) => [OPS[n].code, instruction(target, n, { pc: 'pc', a: 'a', b: 'b', c: 'h.w' }, surface, count, all)]),
    )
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
      ...(subgroups
        ? [
            `  ${target.declare(false, 'passes', 'bool', `pc < until || ${skips(surface)}`)}`,
            '  if (passes && pc >= until) {',
            ...lower(surface).map((l) => `  ${l}`),
            '    until = pc + b;',
            '  }',
            '  if (subgroupAll(passes)) { pc = pc + b; continue; }',
          ]
        : [`  if (${skips(surface)}) {`, ...lower(surface), '    pc = pc + b;', '    continue;', '  }']),
      '  continue;',
      '}',
      `if (op < 0) { break; }`,
      ...(subgroups ? ['if (pc >= until) {', ...choose(surface).map((l) => `  ${l}`), '}'] : choose(surface)),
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
    ...(subgroups ? [target.declare(true, 'until', 'i32', target.int('0'))] : []),
    ...(cells ? [target.declare(true, 'r', 'i32', target.int('0')), ...ranges(surface)] : [target.declare(false, 'end', 'i32', target.int('1 << 30')), ...run(surface)]),
    ...ending(target, surface),
  ]
  return [...preamble(target, library, names, { cells, count, gradient }), lengths(target, names), ...formsOf(gradient).map((f) => signature(target, f, body(f)))].join('\n')
}

// a register of the specialised code, read at a constant index
const REGISTER = /\b(points|distances|colours|props|ids)\[(\d+)\]/g
const REGISTER_TYPES = { points: 'vec3', distances: 'f32', colours: 'vec4', props: 'vec4', ids: 'f32' }
// the lines with each register a variable of its own in place of the arrays, for drivers that miscompile them
function scalarRegisters(target, lines) {
  const renamed = ['points[0] = p;', ...lines].map((l) => l.replace(REGISTER, '$1_$2'))
  const used = new Set(renamed.join('\n').match(/\b(points|distances|colours|props|ids)_\d+\b/g))
  const zero = (type) => (type === 'f32' ? '0.0' : target.construct(type, ['0.0']))
  return [...[...used].map((n) => target.declare(true, n, REGISTER_TYPES[n.split('_')[0]], zero(REGISTER_TYPES[n.split('_')[0]]))), ...renamed]
}

/** a shader for programs of this one's structure, its numbers still read from the texture. Several of them go in one
 * shader by name (each pair named sdfDistance<name> and sdfSurface<name>), one alone made with shared, the ops of all,
 * holding the declarations they share. Its constructs can be turned off for drivers that miscompile them: skips (a
 * bound's test around what it skips) and arrays (scalars: each register a variable; not for the gradient's form) */
export function specialised(target, library, program, { cells = false, count = false, gradient = false, name = '', shared = undefined, skips = true, scalars = false } = {}) {
  const t = program.texels
  const all = libraryOf(library)
  const names = new Set()
  // the statements for the instructions from texel at up to end, a bound's skip as an if around what it skips
  const block = (at, end, surface) => {
    const lines = []
    while (at < end) {
      const [op, a, b, c] = t.subarray(4 * at, 4 * at + 4)
      if (op === BOUND || op === CUT || op === FIRST) {
        const past = at + BOUND_TEXELS + b
        const inner = block(at + BOUND_TEXELS, past, surface).map((l) => `  ${l}`)
        const sphere = `sdfTexel(${at + 1})`, margin = `sdfTexel(${at}).w`
        if (op === FIRST && surface === 'near') lines.push(`if (${far(sphere, margin, 'reach', surface)}) {`, ...lowered(target, sphere, margin, a).map((l) => `  ${l}`), '} else {', ...inner, '}')
        else if (op === FIRST || !skips) lines.push(...inner)
        else lines.push(`if (!(${far(sphere, margin, against(target, surface, op === CUT, a), surface)})) {`, ...inner, '}')
        at = past
        continue
      }
      const name = NAMES[op]
      names.add(name)
      const step = { pc: at, a, b, c: OPS[name].kind === 'combine' ? `sdfTexel(${at}).w` : c }
      lines.push('{', ...instruction(target, name, step, surface, count, all).map((l) => `  ${l}`), '}')
      at += 1 + texelsOf(name)
    }
    return lines
  }
  const body = (surface) => {
    const code = [...block(0, program.length, surface), ...ending(target, surface)]
    const held = scalars && surface !== 'near' ? scalarRegisters(target, code) : [...registers(target, surface), ...code]
    return [...(cells ? farCell(target, surface) : []), ...held]
  }
  const forms = formsOf(gradient).map((f) => signature(target, f, body(f), name))
  const declared = shared === undefined ? names : shared && new Set([...shared].filter((n) => OPS[n]))
  return [...(declared ? preamble(target, library, declared, { cells, count, gradient }) : []), ...forms].join('\n')
}
