// Generated from src/sdf/ops/imported.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
const _s0 = new Float64Array(2)
const _s1 = new Float64Array(2)
export function sdLpBox(p_x, p_y, p_z, b_x, b_y, b_z, r_x, r_y, r_z, r_w, e_x, e_y) {
  const t0_x = (p_x > 0)
  const t1_x = (t0_x ? r_x : r_z), t1_y = (t0_x ? r_y : r_w)
  const rx_x = t1_x, rx_y = t1_y
  const k = ((p_z > 0) ? rx_x : rx_y)
  const t2_x = abs(p_x), t2_y = abs(p_z)
  const t3_x = (t2_x - b_x), t3_y = (t2_y - b_z)
  const t4_x = (t3_x + k), t4_y = (t3_y + k)
  const q_x = t4_x, q_y = t4_y
  const t5_x = max(q_x, 0), t5_y = max(q_y, 0)
  const d = ((min(max(q_x, q_y), 0) + sqrt(t5_x * t5_x + t5_y * t5_y)) - k)
  const er = ((p_y > 0) ? e_x : e_y)
  const t6_x = (d + er), t6_y = (abs(p_y) - (b_y - er))
  const w_x = t6_x, w_y = t6_y
  const t7_x = max(w_x, 0), t7_y = max(w_y, 0)
  return ((min(max(w_x, w_y), 0) + sqrt(t7_x * t7_x + t7_y * t7_y)) - er)
}
export function sdLpCone(p_x, p_y, p_z, r, h) {
  const t0_x = (sqrt(p_x * p_x + p_z * p_z) - r), t0_y = (p_y + h)
  const w_x = t0_x, w_y = t0_y
  const t1_x = -r, t1_y = (2 * h)
  const e_x = t1_x, e_y = t1_y
  const t2_x = (e_x * clamp(((w_x * e_x + w_y * e_y) / (e_x * e_x + e_y * e_y)), 0, 1)), t2_y = (e_y * clamp(((w_x * e_x + w_y * e_y) / (e_x * e_x + e_y * e_y)), 0, 1))
  const t3_x = (w_x - t2_x), t3_y = (w_y - t2_y)
  const q_x = t3_x, q_y = t3_y
  const d = sqrt(q_x * q_x + q_y * q_y)
  if ((max(q_x, q_y) > 0)) {
    return d
  }
  return -(min(d, w_y))
}
export function opScSmoothUnion(d1, d2, k) {
  const h = (max((k - abs((d1 - d2))), 0) / k)
  return ((min(d1, d2) - ((((h * h) * h) * k) * (1 / 6))) / max(1, k))
}
export function opScSmoothIntersect(d1, d2, k) {
  return -(opScSmoothUnion(-d1, -d2, k))
}
export function opScSmoothSubtract(d1, d2, k) {
  return -(opScSmoothUnion(-d1, d2, k))
}
export function opScSmoothUnionShare(d1, d2, k) {
  return clamp((0.5 + ((0.5 * (d2 - d1)) / k)), 0, 1)
}
export function opScSmoothIntersectShare(d1, d2, k) {
  return clamp((0.5 - ((0.5 * (d2 - d1)) / k)), 0, 1)
}
export function opScSmoothSubtractShare(d1, d2, k) {
  return 1
}
export function polarAngle(x, y, r) {
  const a = ((r > 0) ? acos(clamp((x / r), -1, 1)) : 0)
  return ((y < 0) ? ((2 * 3.14159) - a) : a)
}
export function polarFold(out, q_x, q_y) {
  const r = sqrt(q_x * q_x + q_y * q_y)
  const a = polarAngle(q_x, q_y, r)
  const m = (a - (1.0472 * floor((a / 1.0472))))
  const f = ((m > (0.5 * 1.0472)) ? (1.0472 - m) : m)
  const t0_x = (r * cos(f)), t0_y = (r * sin(f))
  out[0] = t0_x
  out[1] = t0_y
  return out
}
export function opScPolarFold(out, p_x, p_y, p_z) {
  polarFold(_s0, p_x, p_y)
  const t0_x = _s0[0], t0_y = _s0[1]
  out[0] = t0_x
  out[1] = t0_y
  out[2] = p_z
  return out
}
export function opScWaveZ(out, p_x, p_y, p_z, o, f, a) {
  const t0_x = p_x, t0_y = p_y, t0_z = (p_z - (sin(((p_y + o) * f)) * a))
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  return out
}
export function sdScWave(p_x, p_y, p_z, r, a, f, ph) {
  return ((sqrt(p_x * p_x + p_z * p_z) - r) - (sin(((p_y * f) + ph)) * a))
}
export function sdScWaveShell(p_x, p_y, p_z, r, a, f, ph, t) {
  return (abs(sdScWave(p_x, p_y, p_z, r, a, f, ph)) - t)
}
export function box2(q_x, q_y, c_x, c_y, d_x, d_y) {
  const t0_x = (q_x - c_x), t0_y = (q_y - c_y)
  const t1_x = abs(t0_x), t1_y = abs(t0_y)
  const t2_x = (t1_x - d_x), t2_y = (t1_y - d_y)
  const w_x = t2_x, w_y = t2_y
  const t3_x = max(w_x, 0), t3_y = max(w_y, 0)
  return (sqrt(t3_x * t3_x + t3_y * t3_y) + min(max(w_x, w_y), 0))
}
export function sdScCylinders(p_x, p_y, p_z, a_x, a_y, a_z, axis_x, axis_y, axis_z, l, ri, re, e) {
  const t0_x = (p_x - a_x), t0_y = (p_y - a_y), t0_z = (p_z - a_z)
  const n_x = t0_x, n_y = t0_y, n_z = t0_z
  const y = abs((axis_x * n_x + axis_y * n_y + axis_z * n_z))
  const x = sqrt(((n_x * n_x + n_y * n_y + n_z * n_z) - (y * y)))
  const q_x = x, q_y = y
  const t1_x = 0, t1_y = (l - (e / 2))
  const t2_x = re, t2_y = (e / 2)
  return min(box2(q_x, q_y, 0, 0, ri, l), box2(q_x, q_y, t1_x, t1_y, t2_x, t2_y))
}
export function sdScTubular(p_x, p_y, p_z, a_x, a_y, a_z, axis_x, axis_y, axis_z, mr, ht, l) {
  const t0_x = (p_x - a_x), t0_y = (p_y - a_y), t0_z = (p_z - a_z)
  const q_x = t0_x, q_y = t0_y, q_z = t0_z
  const t = (q_x * axis_x + q_y * axis_y + q_z * axis_z)
  const s = ((t > (l / 2)) ? (t - l) : -t)
  const t1_x = (axis_x * t), t1_y = (axis_y * t), t1_z = (axis_z * t)
  const t2_x = (q_x - t1_x), t2_y = (q_y - t1_y), t2_z = (q_z - t1_z)
  const y = (abs((sqrt(t2_x * t2_x + t2_y * t2_y + t2_z * t2_z) - mr)) - ht)
  if ((s > 0)) {
    return sqrt(((s * s) + (max(y, 0) * max(y, 0))))
  }
  return max(y, s)
}
export function extrudeZ(d, z, z0, h) {
  const s = (z - z0)
  if ((s <= 0)) {
    const t0_x = s, t0_y = max(d, 0)
    return sqrt(t0_x * t0_x + t0_y * t0_y)
  }
  if ((s >= h)) {
    const t1_x = (s - h), t1_y = max(d, 0)
    return sqrt(t1_x * t1_x + t1_y * t1_y)
  }
  return max(d, max(-s, (s - h)))
}
export function sdScHub(p_x, p_y, p_z, z0, h, R, c_x, c_y, r, k) {
  const q_x = p_x, q_y = p_y
  polarFold(_s1, q_x, q_y)
  const t0_x = _s1[0], t0_y = _s1[1]
  const t1_x = (t0_x - c_x), t1_y = (t0_y - c_y)
  const d = opScSmoothUnion((sqrt(q_x * q_x + q_y * q_y) - R), (sqrt(t1_x * t1_x + t1_y * t1_y) - r), k)
  return extrudeZ(d, p_z, z0, h)
}
export function triangle2(q_x, q_y, a_x, a_y, b_x, b_y, c_x, c_y) {
  const t0_x = (b_x - a_x), t0_y = (b_y - a_y)
  const ab_x = t0_x, ab_y = t0_y
  const t1_x = (q_x - a_x), t1_y = (q_y - a_y)
  const ap_x = t1_x, ap_y = t1_y
  const t2_x = (c_x - b_x), t2_y = (c_y - b_y)
  const bc_x = t2_x, bc_y = t2_y
  const t3_x = (q_x - b_x), t3_y = (q_y - b_y)
  const bp_x = t3_x, bp_y = t3_y
  const t4_x = (a_x - c_x), t4_y = (a_y - c_y)
  const ca_x = t4_x, ca_y = t4_y
  const t5_x = (q_x - c_x), t5_y = (q_y - c_y)
  const cp_x = t5_x, cp_y = t5_y
  const nab = (ab_y * ap_x + -ab_x * ap_y)
  const nbc = (bc_y * bp_x + -bc_x * bp_y)
  const nca = (ca_y * cp_x + -ca_x * cp_y)
  if ((((nab > 0) || (nbc > 0)) || (nca > 0))) {
    const t6_x = (ab_x * clamp(((ab_x * ap_x + ab_y * ap_y) / (ab_x * ab_x + ab_y * ab_y)), 0, 1)), t6_y = (ab_y * clamp(((ab_x * ap_x + ab_y * ap_y) / (ab_x * ab_x + ab_y * ab_y)), 0, 1))
    const dab = sqrt((t6_x - ap_x) * (t6_x - ap_x) + (t6_y - ap_y) * (t6_y - ap_y))
    const t7_x = (bc_x * clamp(((bc_x * bp_x + bc_y * bp_y) / (bc_x * bc_x + bc_y * bc_y)), 0, 1)), t7_y = (bc_y * clamp(((bc_x * bp_x + bc_y * bp_y) / (bc_x * bc_x + bc_y * bc_y)), 0, 1))
    const dbc = sqrt((t7_x - bp_x) * (t7_x - bp_x) + (t7_y - bp_y) * (t7_y - bp_y))
    const t8_x = (ca_x * clamp(((ca_x * cp_x + ca_y * cp_y) / (ca_x * ca_x + ca_y * ca_y)), 0, 1)), t8_y = (ca_y * clamp(((ca_x * cp_x + ca_y * cp_y) / (ca_x * ca_x + ca_y * ca_y)), 0, 1))
    const dca = sqrt((t8_x - cp_x) * (t8_x - cp_x) + (t8_y - cp_y) * (t8_y - cp_y))
    return min(min(dab, dbc), dca)
  }
  return max(max((nab / sqrt(ab_x * ab_x + ab_y * ab_y)), (nbc / sqrt(bc_x * bc_x + bc_y * bc_y))), (nca / sqrt(ca_x * ca_x + ca_y * ca_y)))
}
export function sdScTriangleExtrusion(p_x, p_y, p_z, a_x, a_y, b_x, b_y, c_x, c_y, z0, h, g) {
  return (extrudeZ(triangle2(p_x, p_y, a_x, a_y, b_x, b_y, c_x, c_y), p_z, z0, h) - g)
}
