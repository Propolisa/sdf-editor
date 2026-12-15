// How a UI shows each argument: a readable label and the input that suits its value, with its conversion to and from
// what the scene stores. A transform is stored as an inverse world matrix and shown as position, rotation and scale.
const DEGREES = 180 / Math.PI

const LABELS = {
  r: 'Radius', R: 'Ring radius', h: 'Height', b: 'Half size', k: 'Blend', s: 'Scale', t: 'Offset',
  a: 'Angle', e: 'Thickness', n: 'Normal', c: 'Spacing', d: 'Thickness', sincos: 'Angle',
  r1: 'Bottom radius', r2: 'Top radius', ra: 'Bottom radius', rb: 'Top radius',
  le: 'Length', re: 'Edge radius', lim: 'Count', thickness: 'Thickness', z: 'Depth', o: 'Offset',
  A: 'Point A', B: 'Point B', C: 'Point C', transform: 'Transform',
}

const BY_OP = {
  sdEllipsoid: { r: 'Radii' },
  sdTorus: { r: 'Tube radius' },
  sdCappedTorus: { r: 'Tube radius' },
  sdLink: { r: 'Tube radius' },
  sdCapsule: { a: 'Start', b: 'End' },
  sdCylinder: { a: 'Start', b: 'End' },
  sdCappedCone: { a: 'Start', b: 'End' },
  sdRoundCone: { a: 'Start', b: 'End', r1: 'Start radius', r2: 'End radius' },
  sdHexPrism: { h: 'Size' },
  sdTriPrism: { h: 'Size' },
  sdInfiniteCylinder: { c: 'Centre and radius' },
  sdBoxFrame: { e: 'Frame thickness' },
  opRotateE: { e: 'Axis' },
  opElongate: { h: 'Stretch' },
  opElongateCorrect: { h: 'Stretch' },
  udTriangle: { a: 'Point A', b: 'Point B', c: 'Point C' },
}

const ANGLE_OPS = new Set(['opRotateX', 'opRotateY', 'opRotateZ', 'opRotateE', 'opTwist'])
const same = { show: (v) => v, store: (v) => v }

/** { label, kind, show(value), store(shown) } for one argument; kind is number, vector, angle, blend, count or
 * transform (shown as { position, rotation (degrees), scale }) */
export function fieldOf(op, name, type = '') {
  const label = BY_OP[op]?.[name] ?? LABELS[name] ?? name
  if (type.startsWith('mat4')) return { label, kind: 'transform', show: decompose, store: compose }
  if (name === 'sincos') {
    return {
      label, kind: 'angle',
      show: ([sin, cos]) => Math.round(Math.atan2(sin, cos) * DEGREES * 100) / 100,
      store: (deg) => [Math.sin(deg / DEGREES), Math.cos(deg / DEGREES)],
    }
  }
  if (name === 'a' && ANGLE_OPS.has(op)) {
    return { label, kind: 'angle', show: (v) => Math.round(v * DEGREES * 100) / 100, store: (deg) => deg / DEGREES }
  }
  if (name === 'k') return { label, kind: 'blend', ...same }
  if (name === 'lim') return { label, kind: 'count', ...same }
  return { label, kind: type.startsWith('vec') ? 'vector' : 'number', ...same }
}

// ---- transforms: 4x4 column-major, rotation as XYZ Euler angles in degrees, as Babylon's Matrix.Compose builds them

// rotation matrix (column-major 3x3 in a 4x4) from Euler angles applied as Babylon's FromEulerAngles: yaw (y), pitch (x), roll (z)
function rotation([x, y, z]) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)]
  // R = Ry · Rx · Rz, written row-major then laid out by columns
  const m = [
    cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx,
    cx * sz, cx * cz, -sx,
    -sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx,
  ]
  return [m[0], m[3], m[6], 0, m[1], m[4], m[7], 0, m[2], m[5], m[8], 0, 0, 0, 0, 1]
}

/** the world matrix's inverse stored for position, rotation (degrees) and scale */
export function compose({ position, rotation: degrees, scale }) {
  const r = rotation(degrees.map((d) => d / DEGREES))
  const world = r.map((v, i) => (i < 12 && i % 4 < 3 ? v * scale[Math.floor(i / 4)] : v))
  world[12] = position[0]
  world[13] = position[1]
  world[14] = position[2]
  return invert(world)
}

/** a stored inverse world matrix as { position, rotation (degrees), scale } */
export function decompose(stored) {
  const w = invert(stored)
  const scale = [0, 1, 2].map((c) => Math.hypot(w[4 * c], w[4 * c + 1], w[4 * c + 2]))
  const r = [0, 1, 2].map((c) => [0, 1, 2].map((k) => w[4 * c + k] / (scale[c] || 1)))
  // R = Ry · Rx · Rz: row 1 col 2 is -sin(x); the rest follow
  const x = Math.asin(Math.max(-1, Math.min(1, -r[2][1])))
  const y = Math.atan2(r[2][0], r[2][2])
  const z = Math.atan2(r[0][1], r[1][1])
  const round = (v) => Math.round(v * 1000) / 1000
  return { position: [w[12], w[13], w[14]].map(round), rotation: [x, y, z].map((v) => round(v * DEGREES)), scale: scale.map(round) }
}

/** a 4x4 column-major matrix's inverse */
export function invert(m) {
  const inv = new Array(16)
  inv[0] = m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] + m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10]
  inv[4] = -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] - m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10]
  inv[8] = m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] + m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9]
  inv[12] = -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] - m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9]
  inv[1] = -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] - m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10]
  inv[5] = m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] + m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10]
  inv[9] = -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] - m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9]
  inv[13] = m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] + m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9]
  inv[2] = m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] + m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6]
  inv[6] = -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] - m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6]
  inv[10] = m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] + m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5]
  inv[14] = -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] - m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5]
  inv[3] = -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] - m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6]
  inv[7] = m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] + m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6]
  inv[11] = -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] - m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5]
  inv[15] = m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] + m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5]
  const det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12]
  return inv.map((v) => v / det)
}
