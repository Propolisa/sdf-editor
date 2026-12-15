// Every op a scene can hold, for any UI: its kind, a readable title, its arguments as a scene stores them, their
// defaults, and whether it keeps a true distance (safe for collision: exact or a bound with a known Lipschitz constant).
import { OPS } from './gen/table.js'

const TITLES = {
  sdSphere: 'Sphere', sdBox: 'Box', sdRoundBox: 'Rounded box', sdCapsule: 'Capsule',
  sdRoundCone: 'Round cone', sdTaperedBox: 'Tapered box', sdCylinder: 'Cylinder', sdTorus: 'Torus', sdEllipsoid: 'Ellipsoid', sdPlane: 'Plane',
  opUnion: 'Union', opSubtract: 'Subtract', opIntersect: 'Intersect', opSmoothUnion: 'Smooth union',
  opSmoothSubtract: 'Smooth subtract', opSmoothIntersect: 'Smooth intersect', opTranslate: 'Move', opScale: 'Scale',
  opTransform: 'Transform', opRotateX: 'Rotate X', opRotateY: 'Rotate Y', opRotateZ: 'Rotate Z',
  opSymmetryX: 'Mirror X', opSymmetryY: 'Mirror Y', opSymmetryZ: 'Mirror Z',
}

// ops whose field stays a distance or a bound on one: what a collider may use
const DISTANCE_SAFE = new Set([
  'sdSphere', 'sdBox', 'sdRoundBox', 'sdCapsule', 'sdRoundCone', 'sdTaperedBox', 'sdCylinder', 'sdVerticalCapsule',
  'sdVerticalCylinder', 'sdRoundedCylinder', 'sdTorus', 'sdCappedTorus', 'sdPlane', 'sdOctahedronBound',
  'opUnion', 'opSubtract', 'opIntersect', 'opSmoothUnion', 'opSmoothSubtract', 'opSmoothIntersect',
  'opTranslate', 'op90RotateX', 'op90RotateY', 'op90RotateZ', 'opRotateX', 'opRotateY', 'opRotateZ', 'opRotateE',
  'opScale', 'opTransform', 'opSymmetryX', 'opSymmetryY', 'opSymmetryZ', 'opRound',
])

// defaults by argument name and type, in metres; an op's own where the general one would not suit it
const BY_NAME = { r: 0.1, R: 0.3, h: 0.5, k: 0.03, r1: 0.1, r2: 0.06, ra: 0.1, rb: 0.06, s: 1, e: 0.02, le: 0.2, re: 0.02 }
const BY_OP = {
  sdBox: { b: [0.1, 0.1, 0.1] }, sdRoundBox: { b: [0.1, 0.1, 0.1] }, sdEllipsoid: { r: [0.15, 0.1, 0.1] },
  sdPlane: { n: [0, 1, 0], h: 0 }, opRotateE: { e: [0, 1, 0] },
  sdCapsule: { a: [0, 0, 0], b: [0, 0.3, 0] },
  sdRoundCone: { a: [0, 0, 0], b: [0, 0.3, 0] }, sdTaperedBox: { b1: [0.15, 0.1], b2: [0.12, 0.08], o: [0, 0], h: 0.3, r: 0.02 }, sdCylinder: { a: [0, 0, 0], b: [0, 0.3, 0] },
}
const IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
const ZERO = { f32: 0, vec2: [0, 0], vec3: [0, 0, 0], vec4: [0, 0, 0, 0] }

const titleOf = (op) => TITLES[op] ?? op.replace(/^(sd|ud|op)(Sc|Lp)?/, '').replace(/([a-z])([A-Z0-9])/g, '$1 $2')

// a scene stores opTransform as one 16-float matrix, which a program packs as four columns
const argsOf = (op, params) => (op === 'opTransform' ? [['transform', 'mat4']] : params)

const defaultOf = (op, name, type) => structuredClone(BY_OP[op]?.[name] ?? (type === 'mat4' ? IDENTITY : type === 'f32' ? (BY_NAME[name] ?? 0) : ZERO[type]))

/** { op: { op, kind (shape, combine, warp or modify), title, args: [[name, type]], defaults, safe } } */
export const CATALOGUE = Object.fromEntries(Object.entries(OPS).map(([op, { kind, params }]) => {
  const args = argsOf(op, params)
  return [op, { op, kind, title: titleOf(op), args, defaults: Object.fromEntries(args.map(([n, t]) => [n, defaultOf(op, n, t)])), safe: DISTANCE_SAFE.has(op) }]
}))

/** the catalogue's ops of a kind, those safe for collision alone when asked, by title */
export const opsOf = (kind, { safe = false } = {}) =>
  Object.values(CATALOGUE).filter((o) => o.kind === kind && (!safe || o.safe)).sort((a, b) => a.title.localeCompare(b.title))
