// A scene tree compiled to a program of register instructions, packed in texels (4 floats each) for a texture.
// Each instruction is a header texel [op, a, b, c] and its arguments packed tight in the texels after it:
//   warp     [op, to point, from point, 0]    point[to] = warp(point[from], ...)
//   shape    [op, to distance, from point, material address]    distance[to] = shape(point[from], ...) * scale
//   combine  [op, into distance, other distance, k]    distance[into] = combine(distance[into], distance[other], k)
//   modify   [op, distance, 0, 0]    distance = modify(distance, ...)
//   bound    [-2, distance, texels to skip, margin] [x, y, z, radius] [index, lipschitz, so far, union]: skips what
//            follows (a union's child and its combination) when p is further from the sphere than distance + margin,
//            as that cannot change the result. The third texel numbers the bound and holds the Lipschitz constants of
//            what it skips and of the distance so far (LIPSCHITZ_UNKNOWN where none is proven), and the index of its
//            union's first (-1 for none), for src/sdf/prune
//   cut      [-3, ...] as bound, for a cutter: skips when p is further from the sphere than margin - distance
//   first    [-4, distance, texels to skip, margin] [x, y, z, radius] [index, lipschitz, 0, -1]: before a union's
//            first child, which no point skips; a cell may, where a later child is nearer than all before it by the
//            margin throughout, setting the distance to FAR so that the child's combination answers it alone
// The program ends at a header of op -1. A shape's material is two texels after it: its colour, then [id, metallic,
// roughness, slot], its slot an index into the program's slots: the materials' shared parts (src/sdf/material.js).
// Translations, rotations, scales and free transforms in a row fold into one affine warp (opAffine) computed here,
// so a value edit changes the numbers alone: `structure` changes only when a recompile of a specialised shader is due.
import { OPS } from './gen/table.js'
import * as rigid from './gen/warps.cpu.js'
import * as imported from './gen/imported.cpu.js'
import { BOUNDS, LIPSCHITZ, UNBOUNDED_DISTANCES, merge } from './bounds.js'
import { shapeValues, slotOf } from './material.js'

export const RIGID = new Set(['opTranslate', 'op90RotateX', 'op90RotateY', 'op90RotateZ', 'opRotateX', 'opRotateY', 'opRotateZ', 'opRotateE', 'opScale', 'opTransform'])
/** the ops a program of scenes using these ops holds: its rigid warps folded into opAffine */
export const programOps = (ops) => [...new Set([...ops].map((op) => (RIGID.has(op) ? 'opAffine' : op)))]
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
export const FIRST = -4
export const FAR = 3e38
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
const FIRST_ONLY = new Set(['opSubtract', 'opSmoothSubtract', 'opChamferSubtract'])
// combinations whose result is at least each child's (a smooth one adds its blend): bounded by the tightest child
const INTERSECTS = new Set(['opIntersect', 'opSmoothIntersect', 'opChamferIntersect'])
// a combination with nothing in it adds nothing; a scene of nothing is a point too far to see
// (a Babylon node, B_LIB's bjs ops, is no SDF)
const babylon = (n) => n.op?.startsWith('bjs')
const empty = (n) => babylon(n) || (OPS[n.op]?.kind === 'combine' && (n.children ?? []).every(empty))
const NOTHING = { op: 'sdSphere', args: { r: 0 }, modifiers: [{ op: 'opTranslate', args: { t: [0, 0, 1e9] } }] }
const tighter = (a, b) => (!a ? b : !b ? a : a[3] <= b[3] ? a : b)
const NO_BOUND = [0, 0, 0, 3e38]
export const BOUND_TEXELS = 3
export const LIPSCHITZ_UNKNOWN = 3e38
// a warp's Lipschitz constant over a ball [x, y, z, r] of the points it takes; none where its field can jump (a
// repetition's, at its cells' walls), which leaves the constant unknown
const ONE = () => 1
// turning by k per unit along an axis stretches by at most 1 + |k| times the way from it (axes i and j across it)
const turning = (k, ball, i, j) => (ball ? 1 + Math.abs(k) * (Math.hypot(ball[i], ball[j]) + ball[3]) : Infinity)
const WARP_LIPSCHITZ = {
  opSymmetryX: ONE,
  opSymmetryY: ONE,
  opSymmetryZ: ONE,
  opElongate: ONE,
  opScPolarFold: ONE,
  opTwist: ({ k }, ball) => turning(k, ball, 0, 2),
  opCheapBend: ({ k }, ball) => turning(k, ball, 0, 1),
  // a shear of slope a f
  opScWaveZ: ({ f, a }) => 1 + Math.abs(a * f),
}
// warps whose constant depends on where they are asked: a program holding one is compiled for its region
const REGIONAL = new Set(['opTwist', 'opCheapBend'])
// the pruner's cells fill the cube around its region's sphere: a ball holding that cube
const cubeAround = (region) => region && [...region.slice(0, 3), region[3] * Math.sqrt(3)]
// a combination's Lipschitz constant from its children's
const combined = (op, a, b) => (op === 'opDisplace' ? a + b : Math.max(a, b))
const known = (l) => (l < LIPSCHITZ_UNKNOWN ? l : LIPSCHITZ_UNKNOWN)
// how far a move's linear part can stretch a distance: its largest column when they are orthogonal, else a bound
function stretchOf({ m, scale }) {
  const columns = [0, 1, 2].map((c) => [m[c], m[4 + c], m[8 + c]])
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
  const norms = columns.map((c) => Math.sqrt(dot(c, c)))
  const cosines = [[0, 1], [1, 2], [0, 2]].map(([i, j]) => Math.abs(dot(columns[i], columns[j])) / (norms[i] * norms[j]))
  const orthogonal = Math.max(...cosines) < 1e-6
  return scale * (orthogonal ? Math.max(...norms) : Math.hypot(...norms))
}

const SKIPS = new Set([BOUND, CUT, FIRST])

// spheres holding a shape's surface where its field is no bound outside them, so they bound no skip
const SURFACES = { sdEllipsoid: ({ r }) => [0, 0, 0, Math.max(...r.map(Math.abs))] }
const mirrored = (sphere, axis) => merge(sphere, sphere.map((v, i) => (i === axis ? -v : v)))
const widened = (sphere, by) => [...sphere.slice(0, 3), sphere[3] + by]
// a sphere turned about its space's z axis, which lies along axis `along` before the warp
function spun([x, y, z, r], along) {
  const centre = [0, 0, 0]
  centre[along] = z
  return [...centre, Math.hypot(Math.hypot(x, y) + r, r)]
}
// a sphere holding every point a warp takes into a sphere, for the warps that have one. Each warp here moves each
// point by an isometry (a fold, turn or shift) from a set whose inverses take the sphere into its preimage, so a
// field that bounds the distance to a sphere outside it bounds the distance to the preimage outside that too
const PREIMAGES = {
  opSymmetryX: (sphere) => mirrored(sphere, 0),
  opSymmetryY: (sphere) => mirrored(sphere, 1),
  opSymmetryZ: (sphere) => mirrored(sphere, 2),
  opElongate: (sphere, { h }) => widened(sphere, Math.hypot(...h)),
  opLimArray: (sphere, { c, lim }) => widened(sphere, Math.abs(c) * Math.hypot(...lim)),
  opScWaveZ: (sphere, { a }) => widened(sphere, Math.abs(a)),
  opScPolarFold: (sphere) => spun(sphere, 2),
  opCheapBend: (sphere) => spun(sphere, 2),
  opTwist: (sphere) => spun(sphere, 1),
}

// a sphere from a move's local space to the world (the move maps world to local)
function toWorld(sphere, move) {
  if (!sphere) return null
  const [a, b, c, tx, d, e, f, ty, g, h, i, tz] = move.m
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)
  const x = sphere[0] - tx, y = sphere[1] - ty, z = sphere[2] - tz
  return [
    ((e * i - f * h) * x + (c * h - b * i) * y + (b * f - c * e) * z) / det,
    ((f * g - d * i) * x + (a * i - c * g) * y + (c * d - a * f) * z) / det,
    ((d * h - e * g) * x + (b * g - a * h) * y + (a * e - b * d) * z) / det,
    sphere[3] * move.scale,
  ]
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

// a free transform (16 floats, four columns) as rows of an affine map with its distance scale
const transformOf = (t) => ({ m: [t[0], t[4], t[8], t[12], t[1], t[5], t[9], t[13], t[2], t[6], t[10], t[14]], scale: 1 / Math.hypot(t[0], t[1], t[2]) })
const out = new Float64Array(3)
const WARPS = { ...rigid, ...imported }
// where a warp takes a point
const warpOf = (op, values, [x, y, z]) => (WARPS[op](out, x, y, z, ...values), [out[0], out[1], out[2]])
// where a move takes a point (the move maps world to local)
const movedPoint = ({ m }, [x, y, z]) => [0, 4, 8].map((r) => m[r] * x + m[r + 1] * y + m[r + 2] * z + m[r + 3])
// a rigid warp as rows of an affine map with its distance scale, read off the warp itself at the origin and axes
export function affineOf(op, args) {
  const values = argumentsOf(op, args)
  const at = (x, y, z) => warpOf(op, values, [x, y, z])
  const o = at(0, 0, 0)
  const axes = [at(1, 0, 0), at(0, 1, 0), at(0, 0, 1)].map((a) => a.map((v, i) => v - o[i]))
  const m = [0, 1, 2].flatMap((r) => [axes[0][r], axes[1][r], axes[2][r], o[r]])
  return { m, scale: 1 / Math.hypot(...axes[0]) }
}

// b after a: rows of b times rows of a
export function then(a, b) {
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
 * structure (a string that changes only with the shader a program needs), ops (the set it uses), bound (a sphere
 * holding its surface, or null), bounds (how many), nodes (shapes and combinations), lipschitz (its constant),
 * regional (whether that constant holds over its bound alone) }. region: the sphere its constant must hold over, by
 * default its bound where a warp's constant depends on where it is asked */
export function compile(scene, region = null) {
  if (babylon(scene)) scene = { op: 'opUnion', args: {}, modifiers: [], children: [] }
  const program = []
  const materials = []
  const shapes = []
  const slots = []
  const slotIndex = (key) => (slots.includes(key) ? slots.indexOf(key) : slots.push(key) - 1)
  const structure = []
  const ops = new Set()
  let bounds = 0
  let nodes = 0
  let points = 1
  let distances = 0
  const claim = (kind) => {
    const n = kind === 'point' ? points++ : distances++
    if (n >= REGISTERS) throw new Error(`a scene this deep needs more than ${REGISTERS} ${kind} registers`)
    return n
  }
  const emit = (op, a, b, c, values) => {
    const skip = { bound: BOUND, cut: CUT, first: FIRST }[op]
    if (skip === undefined) ops.add(op)
    if (['shape', 'combine'].includes(OPS[op]?.kind)) nodes++
    structure.push(`${op} ${a} ${b}`)
    program.push(skip ?? OPS[op].code, a, b, c, ...values)
    while (program.length % 4) program.push(0)
  }
  // (where place last wrote an affine's numbers: -1 for none)
  let placed = -1
  const place = (from, move) => {
    placed = -1
    if (!move.folded) return from
    const to = claim('point')
    placed = program.length + 4
    emit('opAffine', to, from, 0, move.m)
    return to
  }
  // refilling: the texels each refill writes, and whether the scene's numbers alone can be refilled (no warp but
  // rigid moves: what a refill recomputes is the affines and bound spheres)
  let texels = null, refillable = true, pass = 0, regional = false
  const write = (at, values) => { for (let k = 0; k < values.length; k++) texels[at + k] = values[k] }
  // (a node's move recomputed from its moves' arguments as they are, once a pass: a free transform's read off its matrix,
  // the others' as compiled, their arguments fixed)
  const moved = (outer, m) => {
    let at = -1, value = null
    const fixed = m.op === 'opTransform' ? null : affineOf(m.op, m.args)
    return () => (at === pass ? value : ((at = pass), (value = then(outer(), fixed ?? transformOf(m.args.transform)))))
  }

  // a node's code; answers { sphere: a sphere its surface lies in and its field bounds the distance to outside, or
  // null; holds: a sphere its surface lies in; lipschitz }, both spheres in the space it was given (from; the world's
  // where from is the world point 0, where bounds can skip). stretch: how much the warps before move can stretch a
  // distance; ball: a ball in from's space holding the points asked, or null for anywhere
  // (moveOf: the move recomputed for a refill)
  function node(n, from, move, into, stretch = 1, moveOf = () => IDENTITY, ball = cubeAround(region)) {
    const savedPoints = points
    const warped = []
    for (const m of n.modifiers ?? []) {
      if (RIGID.has(m.op)) (move = then(move, affineOf(m.op, m.args))), (moveOf = moved(moveOf, m))
      else if (OPS[m.op]?.kind === 'warp') {
        refillable = false
        regional ||= REGIONAL.has(m.op)
        const values = argumentsOf(m.op, m.args)
        const reach = stretchOf(move) / move.scale
        const asked = ball && [...movedPoint(move, ball), ball[3] * reach]
        const lipschitz = WARP_LIPSCHITZ[m.op]?.(named(m.op, values), asked) ?? Infinity
        stretch *= reach * lipschitz
        // a Lipschitz warp takes a ball into one about its centre's image
        ball = asked && lipschitz < Infinity ? [...warpOf(m.op, values, asked), asked[3] * lipschitz] : null
        warped.push({ op: m.op, values, move })
        from = place(from, move)
        move = { ...IDENTITY, scale: move.scale }
        const to = claim('point')
        emit(m.op, to, from, 0, values)
        from = to
      }
    }
    const kind = OPS[n.op]?.kind
    let refill = null
    let bound = null
    let holds = null
    let lipschitz = Infinity
    const children = (n.children ?? []).filter((c) => !empty(c))
    if (kind === 'combine' && children.length) {
      const k = (n.args?.[OPS[n.op].params[0]?.[0]] ?? 0) * move.scale
      const slack = SLACK[n.op]
      const skips = slack?.beyond && from === 0
      // a bound before what follows, its skip, sphere and constants filled in once that is emitted
      const bounded = (emitRest, kind = slack?.cut ? 'cut' : 'bound') => {
        if (!skips) return emitRest()
        const start = program.length
        const soFar = lipschitz
        emit(kind, into, 0, slack.beyond(k), [...NO_BOUND, bounds++, 0, 0, kind === 'first' ? -1 : union])
        const rest = emitRest()
        program[start + 2] = (program.length - start) / 4 - BOUND_TEXELS
        program.splice(start + 4, 4, ...(rest.sphere ?? NO_BOUND))
        program[start + 9] = known(rest.lipschitz)
        if (kind !== 'first') program[start + 10] = known(soFar)
        return { ...rest, refill: () => { const r = rest.refill(); write(start + 4, r.sphere ?? NO_BOUND); return r } }
      }
      const union = skips && !slack.cut ? bounds : -1
      const firstChild = () => node(children[0], from, move, into, stretch, moveOf, ball)
      const first = skips && !slack.cut ? bounded(firstChild, 'first') : firstChild()
      ;({ sphere: bound, holds, lipschitz } = first)
      const child = (c) =>
        bounded(() => {
          const other = claim('distance')
          const made = node(c, from, move, other, stretch, moveOf, ball)
          emit(n.op, into, other, k, [])
          distances--
          lipschitz = combined(n.op, lipschitz, made.lipschitz)
          return made
        })
      const join = INTERSECTS.has(n.op) ? tighter : merge
      const joined = (a, b) => ({ sphere: join(a.sphere, b.sphere), holds: join(a.holds, b.holds) })
      const both = (a, b) => ({ ...joined(a, b), lipschitz: combined(n.op, a.lipschitz, b.lipschitz), refill: () => joined(a.refill(), b.refill()) })
      // a run of children under a balanced tree of bounds, so a far run is skipped in one test
      const run = (list) => {
        if (list.length < 4 || slack?.cut) return list.map(child).reduce(both)
        const half = list.length >> 1
        return bounded(() => both(run(list.slice(0, half)), run(list.slice(half))))
      }
      const rest = children.length > 1 ? run(children.slice(1)) : { sphere: bound, holds, refill: null }
      const grown = (sphere, other) => {
        const both = FIRST_ONLY.has(n.op) ? sphere : join(sphere, other)
        return both && slack ? [...both.slice(0, 3), both[3] + slack.below(k)] : null
      }
      bound = grown(bound, rest.sphere)
      holds = grown(holds, rest.holds)
      refill = () => {
        const f = first.refill(), r = rest.refill?.() ?? f
        return { sphere: grown(f.sphere, r.sphere), holds: grown(f.holds, r.holds) }
      }
    } else if (kind === 'shape') {
      const [r, g, b, a, metallic, roughness] = shapeValues(n.material)
      const values = argumentsOf(n.op, n.args)
      shapes.push({ address: materials.length / 4, id: n.id ?? shapes.length })
      const slot = slotIndex(slotOf(n.material)), aligned = materials.length + 7
      materials.push(r, g, b, a, n.id ?? shapes.length - 1, metallic, roughness, slotWithAxis(slot, axisOf(move)))
      emit(n.op, into, place(from, move), shapes.length - 1, [...values, move.scale])
      const local = BOUNDS[n.op]?.(named(n.op, values)) ?? null, surface = local ? null : SURFACES[n.op]?.(named(n.op, values)) ?? null
      const spheres = (move) => {
        const sphere = toWorld(local, move)
        return { sphere, holds: sphere ?? toWorld(surface, move) }
      }
      ;({ sphere: bound, holds } = spheres(move))
      const affine = placed
      // where its own space's affine lies in the texels, or -1 where it has none: what draws in that space reads it
      shapes.at(-1).affine = affine
      refill = () => {
        const move = moveOf()
        if (affine >= 0) write(affine, move.m)
        texels[program.length + aligned] = slotWithAxis(slot, axisOf(move))
        return spheres(move)
      }
      const own = LIPSCHITZ[n.op]?.(named(n.op, values)) ?? (BOUNDS[n.op] || UNBOUNDED_DISTANCES.has(n.op) ? 1 : Infinity)
      lipschitz = stretch * stretchOf(move) * own
    } else throw new Error(`no shape or combination ${n.op}`)
    // modifiers of the node's distance, their widths in its scaled units; the surface moves out by at most that width
    for (const m of (n.modifiers ?? []).filter((m) => OPS[m.op]?.kind === 'modify')) {
      refillable = false
      const values = argumentsOf(m.op, m.args).map((v) => v * move.scale)
      emit(m.op, into, 0, 0, values)
      const grow = (s) => s && [...s.slice(0, 3), s[3] + Math.abs(values[0])]
      ;[bound, holds] = [grow(bound), grow(holds)]
    }
    points = savedPoints
    // back through the warps to the space this node was given
    for (const { op, values, move } of warped.reverse()) {
      const back = (s) => (s && PREIMAGES[op] ? toWorld(PREIMAGES[op]([...s.slice(0, 3), s[3] / move.scale], named(op, values)), move) : null)
      ;[bound, holds] = [back(bound), back(holds)]
    }
    return { sphere: bound, holds, lipschitz, refill }
  }

  const top = claim('distance')
  const root = node(empty(scene) ? NOTHING : scene, 0, IDENTITY, top)
  const { lipschitz } = root
  const bound = empty(scene) ? null : root.holds
  const length = program.length / 4
  program.push(-1, 0, 0, 0)
  // material addresses: past the program and its end; and its slack, the most the blend widths (each bound's margin)
  // around any bound sum to
  let slack = 0
  const around = []
  for (let i = 0; i < 4 * length; i += 4) {
    const op = program[i]
    while (around.length && around.at(-1)[0] <= i) around.pop()
    if (SHAPE_CODES.has(op)) program[i + 3] = length + 1 + 2 * program[i + 3]
    if (SKIPS.has(op)) {
      const sum = (around.at(-1)?.[1] ?? 0) + program[i + 3]
      around.push([i + 4 * (BOUND_TEXELS + program[i + 2]), sum])
      slack = Math.max(slack, sum)
    }
    i += 4 * (SKIPS.has(op) ? BOUND_TEXELS - 1 : texelsOf(NAMES[op]))
  }
  texels = Float32Array.from([...program, ...materials])
  if (regional && !region && bound) return compile(scene, bound)
  const compiled = { texels, length, structure: structure.join(';'), ops, bound, bounds, nodes, shapes, slots: slots.map((k) => JSON.parse(k)), lipschitz: known(lipschitz), slack, regional }
  // its affines and bound spheres recomputed from its scene's rigid moves as they are now, in place (with any other
  // warp, compiled afresh): the numbers a moved bone changes, with no code made
  compiled.refill = () => {
    if (!refillable) return Object.assign(compiled, compile(scene))
    pass++
    compiled.bound = root.refill().holds
    return compiled
  }
  return compiled
}

// a shape's material slot with its own up axis (where its rigid moves turn (0, 1, 0)) in one exact float: the slot in
// the low 6 bits, the axis octahedral in 9 + 9 bits, so its surface's tangents turn with it
const axisOf = (move) => (move.folded ? [move.m[4], move.m[5], move.m[6]] : [0, 1, 0])
// whether sphere a holds sphere b, each [x, y, z, r]
const holdsSphere = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) + b[3] <= a[3]
// how much a bound an edit outgrows is widened, so the next edits of a drag fit it
const LOOSE = 1.25

/** a program compiled after an edit that kept its structure, its bounds made to change as little as they may: each
 * sphere (the region too) stays as it was while it still holds what it bounds, and one outgrown is widened, so pruned
 * cells change only where the edit reaches (src/sdf/prune). A wider sphere bounds as truly and prunes a little less */
export function keptBounds(program, previous) {
  if (previous?.structure !== program.structure) return program
  const kept = (was, now) => (holdsSphere(was, now) ? was : [...now.slice(0, 3), now[3] * LOOSE])
  const { texels } = program
  for (let i = 0; i < 4 * program.length; i += 4) {
    const op = texels[i]
    if (SKIPS.has(op)) {
      const was = previous.texels.subarray(i + 4, i + 8), now = texels.subarray(i + 4, i + 8)
      if (now[3] < FAR) now.set(kept(was, now))
    }
    i += 4 * (SKIPS.has(op) ? BOUND_TEXELS - 1 : texelsOf(NAMES[op]))
  }
  // (a regional program's constants hold over its own region alone)
  if (program.bound && previous.bound && !program.regional) program.bound = kept(previous.bound, program.bound)
  return program
}

export function slotWithAxis(slot, [x, y, z]) {
  const l = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1
  let u = x / l, v = z / l
  if (y < 0) [u, v] = [(1 - Math.abs(v)) * Math.sign(u || 1), (1 - Math.abs(u)) * Math.sign(v || 1)]
  const q = (c) => Math.round((c * 0.5 + 0.5) * 511)
  return slot + 64 * (q(u) + 512 * q(v))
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
