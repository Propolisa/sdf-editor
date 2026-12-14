// A scene tree compiled to a program of register instructions, packed in texels (4 floats each) for a texture.
// Each instruction is a header texel [op, a, b, c] and its arguments packed tight in the texels after it:
//   warp     [op, to point, from point, 0]    point[to] = warp(point[from], ...)
//   shape    [op, to distance, from point, material address]    distance[to] = shape(point[from], ...) * scale
//   combine  [op, into distance, other distance, k]    distance[into] = combine(distance[into], distance[other], k)
//   modify   [op, distance, 0, 0]    distance = modify(distance, ...)
//   bound    [-2, distance, texels to skip, margin] [x, y, z, radius]: skips what follows (a union's child and its
//            combination) when p is further from the sphere than distance + margin, as that cannot change the result
//   cut      [-3, ...] as bound, for a cutter: skips when p is further from the sphere than margin - distance
// The program ends at a header of op -1. A shape's material is two texels after it: its colour, then [id, 0, 0, 0].
// Translations, rotations, scales and free transforms in a row fold into one affine warp (opAffine) computed here,
// so a value edit changes the numbers alone: `structure` changes only when a recompile of a specialised shader is due.
import { OPS } from './gen/table.js'
import * as warps from './gen/warps.cpu.js'
import { BOUNDS, merge } from './bounds.js'

const RIGID = new Set(['opTranslate', 'op90RotateX', 'op90RotateY', 'op90RotateZ', 'opRotateX', 'opRotateY', 'opRotateZ', 'opRotateE', 'opScale', 'opTransform'])
export const REGISTERS = 16
// texels a row of the texture holding a program
export const WIDTH = 1024
const FLOATS = { f32: 1, vec2: 2, vec3: 3, vec4: 4 }
// the floats an instruction stores after its header: a combination's one argument rides in the header
export const floatsOf = (op) =>
  OPS[op].kind === 'combine' ? 0 : OPS[op].params.reduce((n, [, t]) => n + FLOATS[t], 0) + (OPS[op].kind === 'shape' ? 1 : 0)
export const texelsOf = (op) => Math.ceil(floatsOf(op) / 4)
const IDENTITY = { m: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], scale: 1, folded: false }
export const BOUND = -2
export const CUT = -3
// per combination of argument k: how far its result can fall below its nearer child (its bound's margin), and how
// far beyond the result so far a child must lie to leave it unchanged (none: a child can always change it)
const SLACK = {
  opUnion: { below: () => 0, beyond: () => 0 },
  opSmoothUnion: { below: (k) => k / 4, beyond: (k) => k },
  opChamferUnion: { below: (r) => r / 2, beyond: (r) => r },
  opSubtract: { below: () => 0, beyond: () => 0, cut: true },
  opIntersect: { below: () => 0 },
  opSmoothSubtract: { below: (k) => k / 4, beyond: (k) => k, cut: true },
  opSmoothIntersect: { below: (k) => k / 4 },
  opChamferSubtract: { below: () => 0, beyond: (r) => r, cut: true },
  opChamferIntersect: { below: () => 0 },
}
// combinations whose result is at least their first child's (less the margin): bounded by that child alone
const FIRST_ONLY = new Set(['opSubtract', 'opIntersect', 'opSmoothSubtract', 'opSmoothIntersect', 'opChamferSubtract', 'opChamferIntersect'])
const NO_BOUND = [0, 0, 0, 3e38]

const SKIPS = new Set([BOUND, CUT])

// a sphere from a move's local space to the world (the move maps world to local)
function toWorld(sphere, move) {
  if (!sphere) return null
  const [a, b, c, tx, d, e, f, ty, g, h, i, tz] = move.m
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)
  const inv = [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d].map((v) => v / det)
  const q = [sphere[0] - tx, sphere[1] - ty, sphere[2] - tz]
  const w = [0, 1, 2].map((r) => inv[3 * r] * q[0] + inv[3 * r + 1] * q[1] + inv[3 * r + 2] * q[2])
  return [...w, sphere[3] * move.scale]
}
// an op's flat argument values by name
function named(op, values) {
  let at = 0
  return Object.fromEntries(
    OPS[op].params.map(([name, type]) => {
      const v = values.slice(at, (at += FLOATS[type]))
      return [name, v.length === 1 ? v[0] : v]
    }),
  )
}

// a scene argument as the op stores it (opTransform's 16 floats as four columns)
const argument = (value, type) => (Array.isArray(value) ? value : [value ?? 0]).slice(0, FLOATS[type])
const argumentsOf = (op, args = {}) =>
  op === 'opTransform'
    ? args.transform
    : OPS[op].params.flatMap(([name, type]) => argument(args[name], type))

const out = new Float64Array(3)
// a rigid warp as rows of an affine map with its distance scale, read off the warp itself at the origin and axes
function affineOf(op, args) {
  const values = argumentsOf(op, args)
  const at = (x, y, z) => (warps[op](out, x, y, z, ...values), [out[0], out[1], out[2]])
  const o = at(0, 0, 0)
  const axes = [at(1, 0, 0), at(0, 1, 0), at(0, 0, 1)].map((a) => a.map((v, i) => v - o[i]))
  const m = [0, 1, 2].flatMap((r) => [axes[0][r], axes[1][r], axes[2][r], o[r]])
  return { m, scale: 1 / Math.hypot(...axes[0]) }
}

// b after a: rows of b times rows of a
function then(a, b) {
  const m = []
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      let v = c === 3 ? b.m[4 * r + 3] : 0
      for (let k = 0; k < 3; k++) v += b.m[4 * r + k] * a.m[4 * k + c]
      m.push(v)
    }
  }
  return { m, scale: a.scale * b.scale, folded: true }
}

/** scene: { op, args, material, modifiers, children, id } → { texels (Float32Array), length (texels of program),
 * structure (a string that changes only with the shader a program needs), ops (the set it uses) } */
export function compile(scene) {
  const program = []
  const materials = []
  const shapes = []
  const structure = []
  const ops = new Set()
  let points = 1
  let distances = 0
  const claim = (kind) => {
    const n = kind === 'point' ? points++ : distances++
    if (n >= REGISTERS) throw new Error(`a scene this deep needs more than ${REGISTERS} ${kind} registers`)
    return n
  }
  const emit = (op, a, b, c, values) => {
    const skip = { bound: BOUND, cut: CUT }[op]
    if (skip === undefined) ops.add(op)
    structure.push(`${op} ${a} ${b}`)
    program.push(skip ?? OPS[op].code, a, b, c, ...values)
    while (program.length % 4) program.push(0)
  }
  const place = (from, move) => {
    if (!move.folded) return from
    const to = claim('point')
    emit('opAffine', to, from, 0, move.m)
    return to
  }

  // a node's code; answers a world sphere its surface lies in, or null. Bounds hold in the world's space, where no
  // warp other than a fold into move has bent it (from is the world point 0)
  function node(n, from, move, into) {
    const savedPoints = points
    for (const m of n.modifiers ?? []) {
      if (RIGID.has(m.op)) move = then(move, affineOf(m.op, m.args))
      else if (OPS[m.op]?.kind === 'warp') {
        from = place(from, move)
        move = { ...IDENTITY, scale: move.scale }
        const to = claim('point')
        emit(m.op, to, from, 0, argumentsOf(m.op, m.args))
        from = to
      }
    }
    const kind = OPS[n.op]?.kind
    let bound = null
    if (kind === 'combine' && n.children?.length) {
      bound = node(n.children[0], from, move, into)
      const k = (n.args?.[OPS[n.op].params[0]?.[0]] ?? 0) * move.scale
      const slack = SLACK[n.op]
      const skips = slack?.beyond && from === 0
      // a bound before what follows, its skip and sphere filled in once that is emitted
      const bounded = (emitRest) => {
        if (!skips) return emitRest()
        const start = program.length
        emit(slack.cut ? 'cut' : 'bound', into, 0, slack.beyond(k), NO_BOUND)
        const sphere = emitRest()
        program[start + 2] = (program.length - start) / 4 - 2
        program.splice(start + 4, 4, ...(sphere ?? NO_BOUND))
        return sphere
      }
      const child = (c) =>
        bounded(() => {
          const other = claim('distance')
          const sphere = node(c, from, move, other)
          emit(n.op, into, other, k, [])
          distances--
          return sphere
        })
      // a run of children under a balanced tree of bounds, so a far run is skipped in one test
      const run = (list) => {
        if (list.length < 4 || slack?.cut) return list.map(child).reduce((a, b) => merge(a, b))
        const half = list.length >> 1
        return bounded(() => merge(run(list.slice(0, half)), run(list.slice(half))))
      }
      const rest = n.children.length > 1 ? run(n.children.slice(1)) : bound
      if (!FIRST_ONLY.has(n.op)) bound = merge(bound, rest)
      bound = bound && slack ? [...bound.slice(0, 3), bound[3] + slack.below(k)] : null
    } else if (kind === 'shape') {
      const { r = 1, g = 1, b = 1, a = 1 } = n.material ?? {}
      const values = argumentsOf(n.op, n.args)
      shapes.push({ address: materials.length / 4, id: n.id ?? shapes.length })
      materials.push(r, g, b, a, n.id ?? shapes.length - 1, 0, 0, 0)
      emit(n.op, into, place(from, move), shapes.length - 1, [...values, move.scale])
      bound = toWorld(BOUNDS[n.op]?.(named(n.op, values)) ?? null, move)
    } else throw new Error(`no shape or combination ${n.op}`)
    points = savedPoints
    return from === 0 ? bound : null
  }

  const top = claim('distance')
  const bound = node(scene, 0, IDENTITY, top)
  const length = program.length / 4
  program.push(-1, 0, 0, 0)
  // material addresses: past the program and its end
  for (let i = 0; i < 4 * length; i += 4) {
    const op = program[i]
    if (SHAPE_CODES.has(op)) program[i + 3] = length + 1 + 2 * program[i + 3]
    i += 4 * (SKIPS.has(op) ? 1 : texelsOf(NAMES[op]))
  }
  return { texels: Float32Array.from([...program, ...materials]), length, structure: structure.join(';'), ops, bound }
}

const NAMES = Object.fromEntries(Object.entries(OPS).map(([name, o]) => [o.code, name]))
const SHAPE_CODES = new Set(Object.values(OPS).filter((o) => o.kind === 'shape').map((o) => o.code))
export { NAMES }

/** a program's texels as a whole texture: { width, height, data } (RGBA32F) */
export function image({ texels }) {
  const height = Math.ceil(texels.length / 4 / WIDTH)
  const data = new Float32Array(4 * WIDTH * height)
  data.set(texels)
  return { width: WIDTH, height, data }
}
