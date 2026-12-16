// Every op on a wall, a cell each, held in a rounded box so infinite shapes stay in their cell. Each op is shown as it
// reads best: a shape at a size that fills its cell, a combination of a box and a sphere, a deform or modify on a
// subject that shows it, with a grey ghost of the subject where the op moves it. Each cell turns the same way, so an
// orthographic view straight at the wall sees them alike (scripts/shape-icons.mjs draws the Add menu's icons from it).
import { CATALOGUE, opsOf } from '../../sdf/catalogue.js'
import { FIT } from './library-fit.js'

export const LIBRARY = { columns: 10, pitch: 4, turn: [-25, 35] }
// colours by role: what the op gives orange, a second operand or a helper blue, a ghost grey, a container's cut dim
const ORANGE = { r: 1.0, g: 0.55, b: 0.15, a: 1.0 }
const BLUE = { r: 0.3, g: 0.62, b: 1.0, a: 1.0 }
const GREY = { r: 0.8, g: 0.8, b: 0.85, a: 1.0 }
const DIM = { r: 0.5, g: 0.5, b: 0.55, a: 1.0 }
const blue = (n, a = 1) => ({ ...n, material: { ...BLUE, a } })
const angle = (a) => [Math.sin(a), Math.cos(a)]

const node = (op, args = {}, modifiers = [], material = ORANGE) => ({ op, args, material, modifiers, children: CATALOGUE[op]?.kind === 'combine' ? [] : undefined })
const at = (n, t) => ({ ...n, modifiers: [{ op: 'opTranslate', args: { t } }, ...n.modifiers] })
const box = (b, t = [0, 0, 0], material) => at(node('sdBox', { b }, [], material), t)
const sphere = (r, t = [0, 0, 0], material) => at(node('sdSphere', { r }, [], material), t)
// a ghost: grey, its material's alpha how strongly the icons show it
const grey = (n, a = 0.35) => ({ ...n, material: { ...GREY, a } })
const BAR_UP = box([0.22, 0.8, 0.22])
const turned = (n, op, args) => ({ ...n, modifiers: [...n.modifiers, { op, args }] })
// motion as onion skins: the subject at its start and halfway, fading in toward where the op takes it
const trail = (n, op, at) => [grey(turned(n, op, at(0)), 0.2), grey(turned(n, op, at(0.5)), 0.45)]
const turn = (op, n, a, extra = {}) => ({ subject: n, args: { a, ...extra }, ghosts: trail(n, op, (f) => ({ a: a * f, ...extra })) })
// a quarter turn has no halfway of its own: the plain turn about its axis gives it
const quarter = (axis, n) => ({ subject: n, ghosts: trail(n, `opRotate${axis}`, (f) => ({ a: (f * Math.PI) / 2 })) })
const cube = (h, t) => box([h, h, h], t)
const RIBBON = box([0.45, 0.95, 0.07])
const RING = node('sdTorus', { R: 0.32, r: 0.1 }, [{ op: 'opRotateX', args: { a: -1.0 } }])
const capsule = (a, b, r) => node('sdCapsule', { a, b, r })
// a mirror: the subject solid on its own side, its image faint across the blue plane
const mirrored = (a, b, plane) => ({ subject: capsule(a, b, 0.18), fade: 0.4, over: [capsule(a, b, 0.186)], ghosts: [blue(box(plane), 0.35)] })
// an intersection shows what each side keeps: a cube's flat faces, a larger sphere's rounding of its corners
const INTERSECTED = [cube(0.6), blue(sphere(0.82))]
const BAR = box([0.8, 0.22, 0.22])

// how each op reads best, where its defaults do not: args, a subject, ghosts beside it, its own container
const SHOW = {
  sdSphere: { args: { r: 0.9 } },
  sdEllipsoid: { args: { r: [1, 0.55, 0.7] } },
  sdBox: { args: { b: [0.75, 0.75, 0.75] } },
  sdRoundBox: { args: { b: [0.75, 0.75, 0.75], r: 0.2 } },
  sdBoxFrame: { args: { b: [0.8, 0.8, 0.8], e: 0.06 } },
  // a thick sheet filling its box, about a period across
  sdGyroid: { args: { h: 0.4 }, modifiers: [{ op: 'opScale', args: { s: 0.5 } }] },
  sdTorus: { args: { R: 0.7, r: 0.25 }, modifiers: [{ op: 'opRotateX', args: { a: -1.0 } }] },
  sdCappedTorus: { args: { R: 0.7, r: 0.2, sincos: angle(2.2) }, modifiers: [{ op: 'opRotateX', args: { a: 0.5 } }] },
  sdLink: { args: { R: 0.4, r: 0.15, le: 0.45 } },
  sdCapsule: { args: { a: [-0.55, -0.55, 0], b: [0.55, 0.55, 0], r: 0.3 } },
  sdVerticalCapsule: { args: { h: 1.1, r: 0.4 }, at: [0, -0.55, 0] },
  sdCylinder: { args: { a: [0, -0.7, 0], b: [0, 0.7, 0], r: 0.6 } },
  sdVerticalCylinder: { args: { h: 0.75, r: 0.6 } },
  sdRoundedCylinder: { args: { h: 0.6, r: 0.45, re: 0.15 } },
  sdInfiniteCylinder: { args: { c: [0, 0, 0.5] } },
  sdCone: { args: { h: 1.4, sincos: angle(0.45) }, at: [0, 0.7, 0] },
  sdConeBound: { args: { h: 1.4, sincos: angle(0.45) }, at: [0, 0.7, 0] },
  sdInfiniteCone: { args: { sincos: angle(0.4) }, at: [0, 0.8, 0] },
  sdCappedVerticalCone: { args: { h: 0.7, r1: 0.7, r2: 0.3 } },
  sdCappedCone: { args: { a: [0, -0.7, 0], b: [0, 0.7, 0], ra: 0.7, rb: 0.3 } },
  sdRoundVerticalCone: { args: { h: 1.1, r1: 0.55, r2: 0.25 }, at: [0, -0.5, 0] },
  sdRoundCone: { args: { a: [0, -0.5, 0], b: [0, 0.6, 0], r1: 0.5, r2: 0.25 } },
  sdSolidAngle: { args: { sincos: angle(0.6), r: 1.1 }, at: [0, -0.5, 0] },
  // a plane is a thin tile of itself
  sdPlane: { container: [1, 0.06, 1] },
  sdOctahedron: { args: { s: 1 } },
  sdOctahedronBound: { args: { s: 1 } },
  sdPyramid: { args: { h: 1.2 }, at: [0, -0.6, 0], modifiers: [{ op: 'opScale', args: { s: 1.3 } }] },
  sdHexPrism: { args: { h: [0.7, 0.5] } },
  sdTriPrism: { args: { h: [0.8, 0.5] } },
  sdBezier: { args: { A: [-0.7, -0.5, 0], B: [0, 1.1, 0], C: [0.7, -0.5, 0] }, modifiers: [{ op: 'opRound', args: { r: 0.15 } }] },
  udTriangle: { args: { a: [-0.8, -0.6, 0], b: [0.8, -0.6, 0], c: [0, 0.8, 0] }, modifiers: [{ op: 'opOnion', args: { thickness: 0.05 } }] },
  sdBunny: { modifiers: [{ op: 'opScale', args: { s: 2 } }] },
  sdTaperedBox: { args: { b1: [0.6, 0.45], b2: [0.35, 0.25], o: [0.1, 0], h: 1.2, r: 0.06 }, at: [0, -0.6, 0] },
  sdLpBox: { args: { b: [0.7, 0.6, 0.7], r: [0.25, 0.25, 0.25, 0.25], e: [0.12, 0.12] } },
  sdLpCone: { args: { r: 0.55, h: 0.6 } },
  sdScWave: { args: { r: 0.45, a: 0.12, f: 9, ph: 0 } },
  sdScWaveShell: { args: { r: 0.55, a: 0.1, f: 9, ph: 0, t: 0.05 } },
  sdScCylinders: { args: { a: [0, 0, 0], axis: [0, 1, 0], l: 0.7, ri: 0.3, re: 0.65, e: 0.15 } },
  sdScTubular: { args: { a: [0, -0.6, 0], axis: [0, 1, 0], mr: 0.55, ht: 0.08, l: 1.2 } },
  sdScTriangleExtrusion: { args: { a: [-0.7, -0.6], b: [0.7, -0.6], c: [0, 0.7], z0: -0.3, h: 0.6, g: 0 } },
  sdScHub: { args: { z0: -0.15, h: 0.3, R: 0.55, c: [0.6, 0], r: 0.22, k: 0.1 } },

  opChamferUnion: { args: { r: 0.25 } },
  opChamferSubtract: { args: { r: 0.25 } },
  opChamferIntersect: { args: { r: 0.25 } },
  opSmoothUnion: { args: { k: 0.35 } },
  opSmoothSubtract: { args: { k: 0.35 } },
  opSmoothIntersect: { args: { k: 0.35 } },
  opDisplace: { children: [sphere(0.8), blue(node('sdGyroid', { h: 0.0001 }, [{ op: 'opScale', args: { s: 0.12 } }]))] },

  opAffine: { subject: cube(0.5), args: { r0: [1, 0.6, 0, 0], r1: [0, 1, 0, 0], r2: [0, 0, 1, 0] }, ghosts: [grey(cube(0.5), 0.25)] },
  opScWaveZ: { subject: box([0.75, 0.9, 0.05]), args: { o: 0, f: 4, a: 0.2 } },
  opTwist: { subject: RIBBON, args: { k: 2.4 }, ghosts: [grey(RIBBON, 0.25)] },
  opCheapBend: { subject: box([0.95, 0.22, 0.3]), args: { k: 0.7 } },
  opTranslate: { subject: cube(0.28, [-0.55, -0.55, 0]), args: { t: [1.1, 1.1, 0] }, ghosts: [grey(cube(0.28, [-0.55, -0.55, 0]), 0.2), grey(cube(0.28, [0, 0, 0]), 0.45)] },
  op90RotateX: quarter('X', BAR_UP),
  op90RotateY: quarter('Y', BAR),
  op90RotateZ: quarter('Z', BAR),
  opRotateX: turn('opRotateX', BAR_UP, 0.9),
  opRotateY: turn('opRotateY', BAR, 0.9),
  opRotateZ: turn('opRotateZ', BAR, 0.9),
  opRotateE: turn('opRotateE', BAR, 1.2, { e: [0.58, 0.58, 0.58] }),
  opScale: { subject: cube(0.2, [0.25, 0.25, 0]), args: { s: 2.4 }, ghosts: [grey(cube(0.2, [-0.6, -0.6, 0]), 0.2), grey(cube(0.33, [-0.25, -0.25, 0]), 0.45)] },
  opTransform: { subject: BAR, args: { transform: [0.88, 0.48, 0, 0, -0.48, 0.88, 0, 0, 0, 0, 1, 0, 0.1, 0.25, 0, 1] }, ghosts: [grey(BAR, 0.25)] },
  // a mirror: what is on one side of its plane, on both
  opSymmetryX: mirrored([0.15, -0.5, 0], [0.65, 0.45, 0], [0.02, 0.9, 0.9]),
  opSymmetryY: mirrored([-0.5, 0.15, 0], [0.45, 0.65, 0], [0.9, 0.02, 0.9]),
  opSymmetryZ: mirrored([-0.3, -0.4, 0.15], [0.3, 0.4, 0.65], [0.9, 0.9, 0.02]),
  opInfArray: { subject: cube(0.17), args: { c: [0.55, 0.55, 0.55] } },
  opLimArray: { subject: cube(0.17), args: { c: 0.55, lim: [1, 0, 1] } },
  opElongate: { subject: RING, args: { h: [0.4, 0, 0] }, ghosts: [grey(RING, 0.3)] },
  opRound: { subject: box([0.5, 0.5, 0.5]), args: { r: 0.3 } },
  // a shell, cut open
  opOnion: { subject: sphere(0.85), args: { thickness: 0.08 }, container: [1, 1, 1], cut: [0, 0, 0.8] },
}

// a ghost is grey unless it is already

function content(op, kind, show) {
  const args = { ...CATALOGUE[op].defaults, ...show.args }
  if (kind === 'shape') return at(node(op, args, show.modifiers ?? []), show.at ?? [0, 0, 0])
  if (kind === 'combine') return { ...node(op, args), children: show.children ?? (/Intersect/.test(op) ? INTERSECTED : null) ?? [box([0.55, 0.55, 0.55], [-0.25, 0, 0]), blue(sphere(0.65, [0.3, 0, 0]))] }
  const subject = show.subject ?? box([0.6, 0.6, 0.6])
  const done = { ...subject, modifiers: [...subject.modifiers, { op, args }], ...(show.fade && { material: { ...subject.material, a: show.fade } }) }
  return show.ghosts ? { ...node('opUnion'), children: [...show.ghosts, done, ...(show.over ?? [])] } : done
}

// every op the engine runs, by kind, each with its cell's centre on the wall
// each class's ops in families, the first family a pattern matches
const FAMILIES = {
  shape: [/Sphere|Ellipsoid/, /Box/, /Cylinder|Capsule|Tubular|Hub/, /Cone|SolidAngle/, /Torus|Link/, /Pyramid|Octahedron|Prism|Triangle|Plane/],
  combine: [/Union/, /Subtract/, /Intersect/],
  warp: [/Translate/, /Rotate/, /Scale|Transform|Affine/, /Symmetry|Fold/, /Array/],
  modify: [],
}
const family = (kind, op) => {
  const i = FAMILIES[kind].findIndex((f) => f.test(op))
  return i < 0 ? FAMILIES[kind].length : i
}

// every op the engine runs, a class to a band of rows, in families, each with its cell's centre on the wall
export const libraryCells = () => {
  let row = 0
  return Object.keys(FAMILIES).flatMap((kind) => {
    const ops = opsOf(kind).sort((a, b) => family(kind, a.op) - family(kind, b.op))
    const cells = ops.map((o, i) => ({ op: o.op, kind, at: [(i % LIBRARY.columns) * LIBRARY.pitch, -(row + Math.floor(i / LIBRARY.columns)) * LIBRARY.pitch, 0] }))
    row += Math.ceil(ops.length / LIBRARY.columns)
    return cells
  })
}

export const library = () => ({
  ...node('opUnion', {}, [], {}),
  children: libraryCells().map(({ op, at: centre }) => {
    const show = SHOW[op] ?? {}
    const container = at(node('sdRoundBox', { b: show.container ?? [1, 1, 1], r: show.container ? 0.03 : 0.2 }, [], show.container ? ORANGE : DIM), show.cut ?? [0, 0, 0])
    return {
      ...node('opIntersect', {}, [
        { op: 'opTranslate', args: { t: centre } },
        { op: 'opRotateX', args: { a: (LIBRARY.turn[0] * Math.PI) / 180 } },
        { op: 'opRotateY', args: { a: (LIBRARY.turn[1] * Math.PI) / 180 } },
        { op: 'opScale', args: { s: FIT[op] ?? 1 } },
      ], {}),
      children: [content(op, CATALOGUE[op].kind, show), container],
    }
  }),
})
