// Generated from src/sdf/ops/warps.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
export function opTranslate(out, p_x, p_y, p_z, t_x, t_y, t_z) {
  const t0_x = (p_x - t_x), t0_y = (p_y - t_y), t0_z = (p_z - t_z)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function op90RotateX(out, p_x, p_y, p_z) {
  out[0] = p_x
  out[1] = p_z
  out[2] = -p_y
  return out
}
export function op90RotateY(out, p_x, p_y, p_z) {
  out[0] = -p_z
  out[1] = p_y
  out[2] = p_x
  return out
}
export function op90RotateZ(out, p_x, p_y, p_z) {
  out[0] = p_y
  out[1] = -p_x
  out[2] = p_z
  return out
}
export function opRotateX(out, p_x, p_y, p_z, a) {
  const s = sin(a)
  const c = cos(a)
  const t0_x = p_x, t0_y = ((c * p_y) + (s * p_z)), t0_z = ((-s * p_y) + (c * p_z))
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRotateY(out, p_x, p_y, p_z, a) {
  const s = sin(a)
  const c = cos(a)
  const t0_x = ((c * p_x) - (s * p_z)), t0_y = p_y, t0_z = ((s * p_x) + (c * p_z))
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRotateZ(out, p_x, p_y, p_z, a) {
  const s = sin(a)
  const c = cos(a)
  const t0_x = ((c * p_x) + (s * p_y)), t0_y = ((-s * p_x) + (c * p_y)), t0_z = p_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRotateE(out, p_x, p_y, p_z, e_x, e_y, e_z, a) {
  const c = cos(a)
  const t0_x = (e_x * ((e_x * p_x + e_y * p_y + e_z * p_z) * (1 - c))), t0_y = (e_y * ((e_x * p_x + e_y * p_y + e_z * p_z) * (1 - c))), t0_z = (e_z * ((e_x * p_x + e_y * p_y + e_z * p_z) * (1 - c)))
  const t1_x = e_y * p_z - e_z * p_y, t1_y = e_z * p_x - e_x * p_z, t1_z = e_x * p_y - e_y * p_x
  const t2_x = (t1_x * sin(a)), t2_y = (t1_y * sin(a)), t2_z = (t1_z * sin(a))
  const t3_x = (t0_x - t2_x), t3_y = (t0_y - t2_y), t3_z = (t0_z - t2_z)
  const t4_x = (p_x * c), t4_y = (p_y * c), t4_z = (p_z * c)
  const t5_x = (t3_x + t4_x), t5_y = (t3_y + t4_y), t5_z = (t3_z + t4_z)
  out[0] = t5_x
  out[1] = t5_y
  out[2] = t5_z
  return out
}
export function opScale(out, p_x, p_y, p_z, s) {
  const t0_x = (p_x / s), t0_y = (p_y / s), t0_z = (p_z / s)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opTransform(out, p_x, p_y, p_z, c0_x, c0_y, c0_z, c0_w, c1_x, c1_y, c1_z, c1_w, c2_x, c2_y, c2_z, c2_w, c3_x, c3_y, c3_z, c3_w) {
  const t0_x = (c0_x * p_x), t0_y = (c0_y * p_x), t0_z = (c0_z * p_x)
  const t1_x = (c1_x * p_y), t1_y = (c1_y * p_y), t1_z = (c1_z * p_y)
  const t2_x = (t0_x + t1_x), t2_y = (t0_y + t1_y), t2_z = (t0_z + t1_z)
  const t3_x = (c2_x * p_z), t3_y = (c2_y * p_z), t3_z = (c2_z * p_z)
  const t4_x = (t2_x + t3_x), t4_y = (t2_y + t3_y), t4_z = (t2_z + t3_z)
  const t5_x = (t4_x + c3_x), t5_y = (t4_y + c3_y), t5_z = (t4_z + c3_z)
  out[0] = t5_x
  out[1] = t5_y
  out[2] = t5_z
  return out
}
export function opSymmetryX(out, p_x, p_y, p_z) {
  const t0_x = abs(p_x), t0_y = p_y, t0_z = p_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opSymmetryY(out, p_x, p_y, p_z) {
  const t0_x = p_x, t0_y = abs(p_y), t0_z = p_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opSymmetryZ(out, p_x, p_y, p_z) {
  const t0_x = p_x, t0_y = p_y, t0_z = abs(p_z)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opInfArray(out, p_x, p_y, p_z, c_x, c_y, c_z) {
  const t0_x = (p_x / c_x), t0_y = (p_y / c_y), t0_z = (p_z / c_z)
  const t1_x = round(t0_x), t1_y = round(t0_y), t1_z = round(t0_z)
  const t2_x = (c_x * t1_x), t2_y = (c_y * t1_y), t2_z = (c_z * t1_z)
  const t3_x = (p_x - t2_x), t3_y = (p_y - t2_y), t3_z = (p_z - t2_z)
  out[0] = t3_x
  out[1] = t3_y
  out[2] = t3_z
  return out
}
export function opLimArray(out, p_x, p_y, p_z, c, lim_x, lim_y, lim_z) {
  const t0_x = (p_x / c), t0_y = (p_y / c), t0_z = (p_z / c)
  const t1_x = round(t0_x), t1_y = round(t0_y), t1_z = round(t0_z)
  const t2_x = clamp(t1_x, -lim_x, lim_x), t2_y = clamp(t1_y, -lim_y, lim_y), t2_z = clamp(t1_z, -lim_z, lim_z)
  const t3_x = (t2_x * c), t3_y = (t2_y * c), t3_z = (t2_z * c)
  const t4_x = (p_x - t3_x), t4_y = (p_y - t3_y), t4_z = (p_z - t3_z)
  out[0] = t4_x
  out[1] = t4_y
  out[2] = t4_z
  return out
}
export function opElongate(out, p_x, p_y, p_z, h_x, h_y, h_z) {
  const t0_x = clamp(p_x, -h_x, h_x), t0_y = clamp(p_y, -h_y, h_y), t0_z = clamp(p_z, -h_z, h_z)
  const t1_x = (p_x - t0_x), t1_y = (p_y - t0_y), t1_z = (p_z - t0_z)
  out[0] = t1_x
  out[1] = t1_y
  out[2] = t1_z
  return out
}
export function opTwist(out, p_x, p_y, p_z, k) {
  const s = sin((k * p_y))
  const c = cos((k * p_y))
  const t0_x = ((c * p_x) - (s * p_z)), t0_y = ((s * p_x) + (c * p_z)), t0_z = p_y
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opCheapBend(out, p_x, p_y, p_z, k) {
  const s = sin((k * p_x))
  const c = cos((k * p_x))
  const t0_x = ((c * p_x) - (s * p_y)), t0_y = ((s * p_x) + (c * p_y)), t0_z = p_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRound(d, r) {
  return (d - r)
}
export function opOnion(d, thickness) {
  return (abs(d) - thickness)
}
export function opAffine(out, p_x, p_y, p_z, r0_x, r0_y, r0_z, r0_w, r1_x, r1_y, r1_z, r1_w, r2_x, r2_y, r2_z, r2_w) {
  const t0_x = ((r0_x * p_x + r0_y * p_y + r0_z * p_z) + r0_w), t0_y = ((r1_x * p_x + r1_y * p_y + r1_z * p_z) + r1_w), t0_z = ((r2_x * p_x + r2_y * p_y + r2_z * p_z) + r2_w)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
