// Generated from src/sdf/gradients/combine.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
export function opUnionWeights(out, d1, d2, k) {
  const s = ((d1 < d2) ? 1 : 0)
  const t0_x = s, t0_y = (1 - s)
  out[0] = t0_x
  out[1] = t0_y
  return out
}
export function opIntersectWeights(out, d1, d2, k) {
  const s = ((d1 > d2) ? 1 : 0)
  const t0_x = s, t0_y = (1 - s)
  out[0] = t0_x
  out[1] = t0_y
  return out
}
export function opSubtractWeights(out, d1, d2, k) {
  const t0_x = (d1 > -d2)
  const t1_x = (t0_x ? 1 : 0), t1_y = (t0_x ? 0 : -1)
  out[0] = t1_x
  out[1] = t1_y
  return out
}
export function opSmoothUnionWeights(out, d1, d2, k) {
  const s = clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0, 1)
  const t0_x = s, t0_y = (1 - s)
  out[0] = t0_x
  out[1] = t0_y
  return out
}
export function opSmoothIntersectWeights(out, d1, d2, k) {
  const s = clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0, 1)
  const t0_x = s, t0_y = (1 - s)
  out[0] = t0_x
  out[1] = t0_y
  return out
}
export function opSmoothSubtractWeights(out, d1, d2, k) {
  const u = (d1 + d2)
  const b = ((max((k - abs(u)), 0) * 0.5) / max(k, 1e-30))
  const t0_x = (u > 0)
  const t1_x = (1 - b), t1_y = -b
  const t2_x = b, t2_y = (b - 1)
  const t3_x = (t0_x ? t1_x : t2_x), t3_y = (t0_x ? t1_y : t2_y)
  out[0] = t3_x
  out[1] = t3_y
  return out
}
