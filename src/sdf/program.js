// A scene tree compiled to a program of register instructions, packed in texels (4 floats each) for a texture.
// Each instruction is a header texel [op, a, b, c] and its arguments packed tight in the texels after it:
//   warp     [op, to point, from point, 0]    point[to] = warp(point[from], ...)
//   shape    [op, to distance, from point, material address]    distance[to] = shape(point[from], ...) * scale
//   combine  [op, into distance, other distance, k]    distance[into] = combine(distance[into], distance[other], k)
//   modify   [op, distance, 0, 0]    distance = modify(distance, ...)
// The program ends at a header of op -1. A shape's material is two texels after it: its colour, then [id, 0, 0, 0].
// Translations, rotations, scales and free transforms in a row fold into one affine warp (opAffine) computed here,
// so a value edit changes the numbers alone: `structure` changes only when a recompile of a specialised shader is due.
import { OPS } from './gen/table.js'
import * as warps from './gen/warps.cpu.js'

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
    ops.add(op)
    structure.push(`${op} ${a} ${b}`)
    program.push(OPS[op].code, a, b, c, ...values)
    while (program.length % 4) program.push(0)
  }
  const place = (from, move) => {
    if (!move.folded) return from
    const to = claim('point')
    emit('opAffine', to, from, 0, move.m)
    return to
  }

  function node(n, from, move, into) {
    const savedPoints = points
    for (const m of n.modifiers ?? []) {
      if (RIGID.has(m.op)) move = then(move, affineOf(m.op, m.args))
      else if (OPS[m.op]?.kind === 'warp') {
        from = place(from, move)
        move = IDENTITY
        const to = claim('point')
        emit(m.op, to, from, 0, argumentsOf(m.op, m.args))
        from = to
      }
    }
    const kind = OPS[n.op]?.kind
    if (kind === 'combine' && n.children?.length) {
      node(n.children[0], from, move, into)
      const k = (n.args?.[OPS[n.op].params[0]?.[0]] ?? 0) * move.scale
      for (const child of n.children.slice(1)) {
        const other = claim('distance')
        node(child, from, move, other)
        emit(n.op, into, other, k, [])
        distances--
      }
    } else if (kind === 'shape') {
      const { r = 1, g = 1, b = 1, a = 1 } = n.material ?? {}
      shapes.push({ address: materials.length / 4, id: n.id ?? shapes.length })
      materials.push(r, g, b, a, n.id ?? shapes.length - 1, 0, 0, 0)
      emit(n.op, into, place(from, move), shapes.length - 1, [...argumentsOf(n.op, n.args), move.scale])
    } else throw new Error(`no shape or combination ${n.op}`)
    points = savedPoints
  }

  const top = claim('distance')
  node(scene, 0, IDENTITY, top)
  const length = program.length / 4
  program.push(-1, 0, 0, 0)
  // material addresses: past the program and its end
  for (let i = 0; i < 4 * length; i += 4) {
    const op = program[i]
    if (SHAPE_CODES.has(op)) program[i + 3] = length + 1 + 2 * program[i + 3]
    i += 4 * texelsOf(NAMES[op])
  }
  return { texels: Float32Array.from([...program, ...materials]), length, structure: structure.join(';'), ops }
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
