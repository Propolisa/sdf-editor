// A sphere [x, y, z, radius] around each shape's surface in its own space, from its arguments by name; none for a
// shape without a bound (a plane, a gyroid, an infinite cylinder or cone, an op added without one here), and none for
// a shape whose field reads short of its true distance (the ellipsoid's), as its sphere would not bound its field.
// Outside the sphere a shape's distance is at least the distance to the sphere, which is what lets a program skip it.
const len = (v) => Math.hypot(...v)
const mid = (a, b) => a.map((x, i) => (x + b[i]) / 2)
const around = (points, pad = 0) => {
  const c = points.reduce((s, p) => s.map((x, i) => x + p[i] / points.length), [0, 0, 0])
  return [...c, Math.max(...points.map((p) => len(p.map((x, i) => x - c[i])))) + pad]
}

export const BOUNDS = {
  sdSphere: ({ r }) => [0, 0, 0, Math.abs(r)],

  sdBox: ({ b }) => [0, 0, 0, len(b)],
  sdRoundBox: ({ b, r }) => [0, 0, 0, len(b) + Math.abs(r)],
  sdBoxFrame: ({ b }) => [0, 0, 0, len(b)],
  sdTorus: ({ R, r }) => [0, 0, 0, Math.abs(R) + Math.abs(r)],
  sdCappedTorus: ({ R, r }) => [0, 0, 0, Math.abs(R) + Math.abs(r)],
  sdLink: ({ R, r, le }) => [0, 0, 0, Math.abs(R) + Math.abs(r) + Math.abs(le)],
  sdCapsule: ({ a, b, r }) => [...mid(a, b), len(a.map((x, i) => x - b[i])) / 2 + Math.abs(r)],
  sdVerticalCapsule: ({ h, r }) => [0, h / 2, 0, Math.abs(h) / 2 + Math.abs(r)],
  sdCylinder: ({ a, b, r }) => [...mid(a, b), len(a.map((x, i) => x - b[i])) / 2 + Math.abs(r)],
  sdVerticalCylinder: ({ h, r }) => [0, 0, 0, Math.hypot(h, r)],
  sdRoundedCylinder: ({ h, r, re }) => [0, 0, 0, Math.hypot(Math.abs(h) + Math.abs(re), 2 * Math.abs(r))],
  sdCappedVerticalCone: ({ h, r1, r2 }) => [0, 0, 0, Math.hypot(h, Math.max(Math.abs(r1), Math.abs(r2)))],
  sdCappedCone: ({ a, b, ra, rb }) => [...mid(a, b), len(a.map((x, i) => x - b[i])) / 2 + Math.max(Math.abs(ra), Math.abs(rb))],
  sdRoundVerticalCone: ({ h, r1, r2 }) => [0, h / 2, 0, Math.abs(h) / 2 + Math.max(Math.abs(r1), Math.abs(r2))],
  sdRoundCone: ({ a, b, r1, r2 }) => [...mid(a, b), len(a.map((x, i) => x - b[i])) / 2 + Math.max(Math.abs(r1), Math.abs(r2))],
  sdTaperedBox: ({ b1, b2, o, h, r }) => [o[0] / 2, h / 2, o[1] / 2, Math.hypot(Math.max(b1[0], b2[0]) + Math.abs(o[0]) / 2, h / 2, Math.max(b1[1], b2[1]) + Math.abs(o[1]) / 2) + Math.abs(r)],
  sdSolidAngle: ({ r }) => [0, 0, 0, Math.abs(r)],
  sdOctahedron: ({ s }) => [0, 0, 0, Math.abs(s)],
  sdPyramid: ({ h }) => [0, 0, 0, Math.hypot(Math.abs(h), 0.75)],
  sdHexPrism: ({ h }) => [0, 0, 0, Math.hypot(h[0] * 1.155, h[1])],
  sdTriPrism: ({ h }) => [0, 0, 0, Math.hypot(h[0], h[1])],
  sdBezier: ({ A, B, C }) => around([A, B, C]),
  udTriangle: ({ a, b, c }) => around([a, b, c]),
  sdBunny: () => [0, 0, 0, 1],
  sdLpBox: ({ b }) => [0, 0, 0, len(b)],
  sdLpCone: ({ r, h }) => [0, 0, 0, Math.hypot(r, h)],
}

// each shape's Lipschitz constant where its field is steeper than a distance's 1
export const LIPSCHITZ = {
  // |grad (sin p . cos p.zxy)| peaks at sqrt 3, at the origin
  sdGyroid: () => Math.sqrt(3),
  // a normal scaled past unit length steepens it
  sdPlane: ({ n }) => Math.max(1, len(n)),
}

// shapes without a bound whose fields are exact distances or bounds of them
export const UNBOUNDED_DISTANCES = new Set(['sdInfiniteCylinder', 'sdInfiniteCone', 'sdCone', 'sdConeBound', 'sdOctahedronBound'])

/** a sphere holding both */
export function merge(a, b) {
  if (!a || !b) return null
  const d = len([b[0] - a[0], b[1] - a[1], b[2] - a[2]])
  if (d + b[3] <= a[3]) return a
  if (d + a[3] <= b[3]) return b
  const r = (d + a[3] + b[3]) / 2
  const t = (r - a[3]) / d
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, r]
}
