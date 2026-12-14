// Generated from src/sdf/ops/combine.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a + (b - a) * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
export function opUnion(d1, d2) {
  return min(d1, d2)
}
export function opSubtract(d1, d2) {
  return max(d1, -d2)
}
export function opIntersect(d1, d2) {
  return max(d1, d2)
}
export function opChamferUnion(d1, d2, r) {
  return min(min(d1, d2), (((d1 - r) + d2) * 0.5))
}
export function opChamferSubtract(d1, d2, r) {
  return max(max(d1, -d2), (((d1 + r) - d2) * 0.5))
}
export function opChamferIntersect(d1, d2, r) {
  return max(max(d1, d2), (((d1 + r) + d2) * 0.5))
}
export function opSmoothUnion(d1, d2, k) {
  const h = clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0, 1)
  return (mix(d2, d1, h) - ((k * h) * (1 - h)))
}
export function opSmoothSubtract(d1, d2, k) {
  const h = clamp((0.5 - ((0.5 * (d1 + d2)) / k)), 0, 1)
  return (mix(d1, -d2, h) + ((k * h) * (1 - h)))
}
export function opSmoothIntersect(d1, d2, k) {
  const h = clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0, 1)
  return (mix(d2, d1, h) + ((k * h) * (1 - h)))
}
export function opDisplace(d1, d2) {
  return (d1 + d2)
}
export function opUnionShare(d1, d2, k) {
  return ((d1 < d2) ? 1 : 0)
}
export function opSubtractShare(d1, d2, k) {
  return 1
}
export function opIntersectShare(d1, d2, k) {
  return ((d1 > d2) ? 1 : 0)
}
export function opSmoothUnionShare(d1, d2, k) {
  return clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0, 1)
}
export function opSmoothSubtractShare(d1, d2, k) {
  return 1
}
export function opSmoothIntersectShare(d1, d2, k) {
  return clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0, 1)
}
export function opChamferUnionShare(d1, d2, k) {
  return ((d1 < d2) ? 1 : 0)
}
export function opChamferSubtractShare(d1, d2, k) {
  return 1
}
export function opChamferIntersectShare(d1, d2, k) {
  return ((d1 > d2) ? 1 : 0)
}
export function opDisplaceShare(d1, d2, k) {
  return 1
}
