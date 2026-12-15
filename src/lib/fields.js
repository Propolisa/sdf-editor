// How the properties panel shows each argument: a readable label and the input that suits its value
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
  sdRoundCone: { a: 'Start', b: 'End' },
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

/** { label, kind, show(value), store(shown) } for one argument; kind is number, vector, angle, blend, count or transform */
export function fieldOf(op, name, type = '') {
  const label = BY_OP[op]?.[name] ?? LABELS[name] ?? name
  const same = { show: (v) => v, store: (v) => v }
  if (type.startsWith('mat4')) return { label, kind: 'transform', ...same }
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
