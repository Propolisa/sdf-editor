// Generated from src/sdf/gradients/warps.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
export function opTranslateAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, t_x, t_y, t_z) {
  out[0] = v_x
  out[1] = v_y
  out[2] = v_z
  return out
}
export function op90RotateXAlong(out, p_x, p_y, p_z, v_x, v_y, v_z) {
  out[0] = v_x
  out[1] = v_z
  out[2] = -v_y
  return out
}
export function op90RotateYAlong(out, p_x, p_y, p_z, v_x, v_y, v_z) {
  out[0] = -v_z
  out[1] = v_y
  out[2] = v_x
  return out
}
export function op90RotateZAlong(out, p_x, p_y, p_z, v_x, v_y, v_z) {
  out[0] = v_y
  out[1] = -v_x
  out[2] = v_z
  return out
}
export function opRotateXAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, a) {
  const s = sin(a)
  const c = cos(a)
  const t0_x = v_x, t0_y = ((c * v_y) + (s * v_z)), t0_z = ((-s * v_y) + (c * v_z))
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRotateYAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, a) {
  const s = sin(a)
  const c = cos(a)
  const t0_x = ((c * v_x) - (s * v_z)), t0_y = v_y, t0_z = ((s * v_x) + (c * v_z))
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRotateZAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, a) {
  const s = sin(a)
  const c = cos(a)
  const t0_x = ((c * v_x) + (s * v_y)), t0_y = ((-s * v_x) + (c * v_y)), t0_z = v_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRotateEAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, e_x, e_y, e_z, a) {
  const c = cos(a)
  const t0_x = (e_x * ((e_x * v_x + e_y * v_y + e_z * v_z) * (1 - c))), t0_y = (e_y * ((e_x * v_x + e_y * v_y + e_z * v_z) * (1 - c))), t0_z = (e_z * ((e_x * v_x + e_y * v_y + e_z * v_z) * (1 - c)))
  const t1_x = e_y * v_z - e_z * v_y, t1_y = e_z * v_x - e_x * v_z, t1_z = e_x * v_y - e_y * v_x
  const t2_x = (t1_x * sin(a)), t2_y = (t1_y * sin(a)), t2_z = (t1_z * sin(a))
  const t3_x = (t0_x - t2_x), t3_y = (t0_y - t2_y), t3_z = (t0_z - t2_z)
  const t4_x = (v_x * c), t4_y = (v_y * c), t4_z = (v_z * c)
  const t5_x = (t3_x + t4_x), t5_y = (t3_y + t4_y), t5_z = (t3_z + t4_z)
  out[0] = t5_x
  out[1] = t5_y
  out[2] = t5_z
  return out
}
export function opScaleAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, s) {
  const t0_x = (v_x / s), t0_y = (v_y / s), t0_z = (v_z / s)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opTransformAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, c0_x, c0_y, c0_z, c0_w, c1_x, c1_y, c1_z, c1_w, c2_x, c2_y, c2_z, c2_w, c3_x, c3_y, c3_z, c3_w) {
  const t0_x = (c0_x * v_x), t0_y = (c0_y * v_x), t0_z = (c0_z * v_x)
  const t1_x = (c1_x * v_y), t1_y = (c1_y * v_y), t1_z = (c1_z * v_y)
  const t2_x = (t0_x + t1_x), t2_y = (t0_y + t1_y), t2_z = (t0_z + t1_z)
  const t3_x = (c2_x * v_z), t3_y = (c2_y * v_z), t3_z = (c2_z * v_z)
  const t4_x = (t2_x + t3_x), t4_y = (t2_y + t3_y), t4_z = (t2_z + t3_z)
  out[0] = t4_x
  out[1] = t4_y
  out[2] = t4_z
  return out
}
export function opSymmetryXAlong(out, p_x, p_y, p_z, v_x, v_y, v_z) {
  const t0_x = ((p_x < 0) ? -v_x : v_x), t0_y = v_y, t0_z = v_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opSymmetryYAlong(out, p_x, p_y, p_z, v_x, v_y, v_z) {
  const t0_x = v_x, t0_y = ((p_y < 0) ? -v_y : v_y), t0_z = v_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opSymmetryZAlong(out, p_x, p_y, p_z, v_x, v_y, v_z) {
  const t0_x = v_x, t0_y = v_y, t0_z = ((p_z < 0) ? -v_z : v_z)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opAffineAlong(out, p_x, p_y, p_z, v_x, v_y, v_z, r0_x, r0_y, r0_z, r0_w, r1_x, r1_y, r1_z, r1_w, r2_x, r2_y, r2_z, r2_w) {
  const t0_x = (r0_x * v_x + r0_y * v_y + r0_z * v_z), t0_y = (r1_x * v_x + r1_y * v_y + r1_z * v_z), t0_z = (r2_x * v_x + r2_y * v_y + r2_z * v_z)
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function opRoundWeight(d, r) {
  return 1
}
