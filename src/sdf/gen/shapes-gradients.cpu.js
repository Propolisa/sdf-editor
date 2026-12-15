// Generated from src/sdf/gradients/shapes.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
const _s0 = new Float64Array(3)
const _s1 = new Float64Array(3)
const _s2 = new Float64Array(4)
const _s3 = new Float64Array(3)
const _s4 = new Float64Array(3)
const _s5 = new Float64Array(3)
const _s6 = new Float64Array(3)
const _s7 = new Float64Array(3)
const _s8 = new Float64Array(3)
export function along(out, v_x, v_y, v_z) {
  const l = sqrt(v_x * v_x + v_y * v_y + v_z * v_z)
  const t0_x = (l > 0)
  const t1_x = (v_x / l), t1_y = (v_y / l), t1_z = (v_z / l)
  const t2_x = (t0_x ? t1_x : 0), t2_y = (t0_x ? t1_y : 1), t2_z = (t0_x ? t1_z : 0)
  out[0] = t2_x
  out[1] = t2_y
  out[2] = t2_z
  return out
}
export function sdSphereGradient(out, p_x, p_y, p_z, r) {
  along(_s0, p_x, p_y, p_z)
  const t0_x = _s0[0], t0_y = _s0[1], t0_z = _s0[2]
  const t1_x = (sqrt(p_x * p_x + p_y * p_y + p_z * p_z) - r), t1_y = t0_x, t1_z = t0_y, t1_w = t0_z
  out[0] = t1_x
  out[1] = t1_y
  out[2] = t1_z
  out[3] = t1_w
  return out
}
export function sdBoxGradient(out, p_x, p_y, p_z, b_x, b_y, b_z) {
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  const t1_x = (t0_x - b_x), t1_y = (t0_y - b_y), t1_z = (t0_z - b_z)
  const q_x = t1_x, q_y = t1_y, q_z = t1_z
  const t2_x = ((p_x < 0) ? -1 : 1), t2_y = ((p_y < 0) ? -1 : 1), t2_z = ((p_z < 0) ? -1 : 1)
  const s_x = t2_x, s_y = t2_y, s_z = t2_z
  const m = max(q_x, max(q_y, q_z))
  if ((m > 0)) {
    const t3_x = max(q_x, 0), t3_y = max(q_y, 0), t3_z = max(q_z, 0)
    const w_x = t3_x, w_y = t3_y, w_z = t3_z
    const t4_x = (w_x * s_x), t4_y = (w_y * s_y), t4_z = (w_z * s_z)
    along(_s1, t4_x, t4_y, t4_z)
    const t5_x = _s1[0], t5_y = _s1[1], t5_z = _s1[2]
    const t6_x = sqrt(w_x * w_x + w_y * w_y + w_z * w_z), t6_y = t5_x, t6_z = t5_y, t6_w = t5_z
    out[0] = t6_x
    out[1] = t6_y
    out[2] = t6_z
    out[3] = t6_w
    return out
  }
  const t7_x = (q_x >= m)
  const t8_x = (q_y >= m)
  const t9_x = (t8_x ? 0 : 0), t9_y = (t8_x ? s_y : 0), t9_z = (t8_x ? 0 : s_z)
  const t10_x = (t7_x ? s_x : t9_x), t10_y = (t7_x ? 0 : t9_y), t10_z = (t7_x ? 0 : t9_z)
  const face_x = t10_x, face_y = t10_y, face_z = t10_z
  out[0] = m
  out[1] = face_x
  out[2] = face_y
  out[3] = face_z
  return out
}
export function sdRoundBoxGradient(out, p_x, p_y, p_z, b_x, b_y, b_z, r) {
  sdBoxGradient(_s2, p_x, p_y, p_z, b_x, b_y, b_z)
  const t0_x = _s2[0], t0_y = _s2[1], t0_z = _s2[2], t0_w = _s2[3]
  const g_x = t0_x, g_y = t0_y, g_z = t0_z, g_w = t0_w
  const t1_x = (g_x - r), t1_y = g_y, t1_z = g_z, t1_w = g_w
  out[0] = t1_x
  out[1] = t1_y
  out[2] = t1_z
  out[3] = t1_w
  return out
}
export function sdCapsuleGradient(out, p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, r) {
  const t0_x = (p_x - a_x), t0_y = (p_y - a_y), t0_z = (p_z - a_z)
  const pa_x = t0_x, pa_y = t0_y, pa_z = t0_z
  const t1_x = (b_x - a_x), t1_y = (b_y - a_y), t1_z = (b_z - a_z)
  const ba_x = t1_x, ba_y = t1_y, ba_z = t1_z
  const h = clamp(((pa_x * ba_x + pa_y * ba_y + pa_z * ba_z) / (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)), 0, 1)
  const t2_x = (ba_x * h), t2_y = (ba_y * h), t2_z = (ba_z * h)
  const t3_x = (pa_x - t2_x), t3_y = (pa_y - t2_y), t3_z = (pa_z - t2_z)
  const v_x = t3_x, v_y = t3_y, v_z = t3_z
  along(_s3, v_x, v_y, v_z)
  const t4_x = _s3[0], t4_y = _s3[1], t4_z = _s3[2]
  const t5_x = (sqrt(v_x * v_x + v_y * v_y + v_z * v_z) - r), t5_y = t4_x, t5_z = t4_y, t5_w = t4_z
  out[0] = t5_x
  out[1] = t5_y
  out[2] = t5_z
  out[3] = t5_w
  return out
}
export function sdVerticalCapsuleGradient(out, p_x, p_y, p_z, h, r) {
  const t0_x = p_x, t0_y = (p_y - clamp(p_y, 0, h)), t0_z = p_z
  const v_x = t0_x, v_y = t0_y, v_z = t0_z
  along(_s4, v_x, v_y, v_z)
  const t1_x = _s4[0], t1_y = _s4[1], t1_z = _s4[2]
  const t2_x = (sqrt(v_x * v_x + v_y * v_y + v_z * v_z) - r), t2_y = t1_x, t2_z = t1_y, t2_w = t1_z
  out[0] = t2_x
  out[1] = t2_y
  out[2] = t2_z
  out[3] = t2_w
  return out
}
export function sdRoundConeGradient(out, p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, r1, r2) {
  const t0_x = (b_x - a_x), t0_y = (b_y - a_y), t0_z = (b_z - a_z)
  const ba_x = t0_x, ba_y = t0_y, ba_z = t0_z
  const l2 = (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)
  const rr = (r1 - r2)
  const a2 = (l2 - (rr * rr))
  const il2 = (1 / l2)
  const t1_x = (p_x - a_x), t1_y = (p_y - a_y), t1_z = (p_z - a_z)
  const pa_x = t1_x, pa_y = t1_y, pa_z = t1_z
  const y = (pa_x * ba_x + pa_y * ba_y + pa_z * ba_z)
  const z = (y - l2)
  const t2_x = (pa_x * l2), t2_y = (pa_y * l2), t2_z = (pa_z * l2)
  const t3_x = (ba_x * y), t3_y = (ba_y * y), t3_z = (ba_z * y)
  const t4_x = (t2_x - t3_x), t4_y = (t2_y - t3_y), t4_z = (t2_z - t3_z)
  const w_x = t4_x, w_y = t4_y, w_z = t4_z
  const x2 = (w_x * w_x + w_y * w_y + w_z * w_z)
  const y2 = ((y * y) * l2)
  const z2 = ((z * z) * l2)
  const k = (((sign(rr) * rr) * rr) * x2)
  if ((((sign(z) * a2) * z2) > k)) {
    const t5_x = (p_x - b_x), t5_y = (p_y - b_y), t5_z = (p_z - b_z)
    along(_s5, t5_x, t5_y, t5_z)
    const t6_x = _s5[0], t6_y = _s5[1], t6_z = _s5[2]
    const t7_x = ((sqrt((x2 + z2)) * il2) - r2), t7_y = t6_x, t7_z = t6_y, t7_w = t6_z
    out[0] = t7_x
    out[1] = t7_y
    out[2] = t7_z
    out[3] = t7_w
    return out
  }
  if ((((sign(y) * a2) * y2) < k)) {
    along(_s6, pa_x, pa_y, pa_z)
    const t8_x = _s6[0], t8_y = _s6[1], t8_z = _s6[2]
    const t9_x = ((sqrt((x2 + y2)) * il2) - r1), t9_y = t8_x, t9_z = t8_y, t9_w = t8_z
    out[0] = t9_x
    out[1] = t9_y
    out[2] = t9_z
    out[3] = t9_w
    return out
  }
  const l = sqrt(l2)
  along(_s7, w_x, w_y, w_z)
  const t10_x = _s7[0], t10_y = _s7[1], t10_z = _s7[2]
  const t11_x = (t10_x * (sqrt(a2) / l)), t11_y = (t10_y * (sqrt(a2) / l)), t11_z = (t10_z * (sqrt(a2) / l))
  const t12_x = (ba_x * (rr * il2)), t12_y = (ba_y * (rr * il2)), t12_z = (ba_z * (rr * il2))
  const t13_x = (t11_x + t12_x), t13_y = (t11_y + t12_y), t13_z = (t11_z + t12_z)
  const t14_x = (((sqrt(((x2 * a2) * il2)) + (y * rr)) * il2) - r1), t14_y = t13_x, t14_z = t13_y, t14_w = t13_z
  out[0] = t14_x
  out[1] = t14_y
  out[2] = t14_z
  out[3] = t14_w
  return out
}
export function sdPlaneGradient(out, p_x, p_y, p_z, n_x, n_y, n_z, h) {
  const t0_x = ((p_x * n_x + p_y * n_y + p_z * n_z) + h), t0_y = n_x, t0_z = n_y, t0_w = n_z
  out[0] = t0_x
  out[1] = t0_y
  out[2] = t0_z
  out[3] = t0_w
  return out
}
export function sdTaperedBoxGradient(out, p_x, p_y, p_z, b1_x, b1_y, b2_x, b2_y, o_x, o_y, h, r) {
  const b_x = b1_x, b_y = b1_x, b_z = b1_y, b_w = b1_y
  const t0_x = (b2_x + -o_x), t0_y = (b2_x + o_x), t0_z = (b2_y + -o_y), t0_w = (b2_y + o_y)
  const t1_x = (t0_x - b_x), t1_y = (t0_y - b_y), t1_z = (t0_z - b_z), t1_w = (t0_w - b_w)
  const t2_x = (t1_x / h), t2_y = (t1_y / h), t2_z = (t1_z / h), t2_w = (t1_w / h)
  const k_x = t2_x, k_y = t2_y, k_z = t2_z, k_w = t2_w
  const t3_x = (k_x * k_x), t3_y = (k_y * k_y), t3_z = (k_z * k_z), t3_w = (k_w * k_w)
  const k2_x = t3_x, k2_y = t3_y, k2_z = t3_z, k2_w = t3_w
  const t4_x = (1 + k2_x), t4_y = (1 + k2_y), t4_z = (1 + k2_z), t4_w = (1 + k2_w)
  const t5_x = sqrt(t4_x), t5_y = sqrt(t4_y), t5_z = sqrt(t4_z), t5_w = sqrt(t4_w)
  const t6_x = (1 / t5_x), t6_y = (1 / t5_y), t6_z = (1 / t5_z), t6_w = (1 / t5_w)
  const n_x = t6_x, n_y = t6_y, n_z = t6_z, n_w = t6_w
  const t7_x = (1 + k2_x), t7_y = (1 + k2_x), t7_z = (1 + k2_y), t7_w = (1 + k2_y)
  const t8_x = (t7_x + k2_z), t8_y = (t7_y + k2_w), t8_z = (t7_z + k2_z), t8_w = (t7_w + k2_w)
  const t9_x = (1 / t8_x), t9_y = (1 / t8_y), t9_z = (1 / t8_z), t9_w = (1 / t8_w)
  const e_x = t9_x, e_y = t9_y, e_z = t9_z, e_w = t9_w
  const t10_x = (-p_x - b_x), t10_y = (p_x - b_y), t10_z = (-p_z - b_z), t10_w = (p_z - b_w)
  const q0_x = t10_x, q0_y = t10_y, q0_z = t10_z, q0_w = t10_w
  const t11_x = (k_x * p_y), t11_y = (k_y * p_y), t11_z = (k_z * p_y), t11_w = (k_w * p_y)
  const t12_x = (q0_x - t11_x), t12_y = (q0_y - t11_y), t12_z = (q0_z - t11_z), t12_w = (q0_w - t11_w)
  const q_x = t12_x, q_y = t12_y, q_z = t12_z, q_w = t12_w
  const t13_x = (q_x * n_x), t13_y = (q_y * n_y), t13_z = (q_z * n_z), t13_w = (q_w * n_w)
  const v_x = t13_x, v_y = t13_y, v_z = t13_z, v_w = t13_w
  const x = max(v_x, v_y)
  const y = max(v_z, v_w)
  const side = max(x, y)
  const cap = max(-p_y, (p_y - h))
  const d = max(side, cap)
  const t14_x = (-1 * n_x), t14_y = (-k_x * n_x), t14_z = (0 * n_x)
  const g0_x = t14_x, g0_y = t14_y, g0_z = t14_z
  const t15_x = (1 * n_y), t15_y = (-k_y * n_y), t15_z = (0 * n_y)
  const g1_x = t15_x, g1_y = t15_y, g1_z = t15_z
  const t16_x = (0 * n_z), t16_y = (-k_z * n_z), t16_z = (-1 * n_z)
  const g2_x = t16_x, g2_y = t16_y, g2_z = t16_z
  const t17_x = (0 * n_w), t17_y = (-k_w * n_w), t17_z = (1 * n_w)
  const g3_x = t17_x, g3_y = t17_y, g3_z = t17_z
  const t18_x = (v_x >= v_y)
  const t19_x = (t18_x ? g0_x : g1_x), t19_y = (t18_x ? g0_y : g1_y), t19_z = (t18_x ? g0_z : g1_z)
  const gx_x = t19_x, gx_y = t19_y, gx_z = t19_z
  const t20_x = (v_z >= v_w)
  const t21_x = (t20_x ? g2_x : g3_x), t21_y = (t20_x ? g2_y : g3_y), t21_z = (t20_x ? g2_z : g3_z)
  const gz_x = t21_x, gz_y = t21_y, gz_z = t21_z
  const t22_x = (x >= y)
  const t23_x = (t22_x ? gx_x : gz_x), t23_y = (t22_x ? gx_y : gz_y), t23_z = (t22_x ? gx_z : gz_z)
  const gSide_x = t23_x, gSide_y = t23_y, gSide_z = t23_z
  const t24_x = (-p_y >= (p_y - h))
  const t25_x = (t24_x ? 0 : 0), t25_y = (t24_x ? -1 : 1), t25_z = (t24_x ? 0 : 0)
  const gCap_x = t25_x, gCap_y = t25_y, gCap_z = t25_z
  const t26_x = (side >= cap)
  const t27_x = (t26_x ? gSide_x : gCap_x), t27_y = (t26_x ? gSide_y : gCap_y), t27_z = (t26_x ? gSide_z : gCap_z)
  const gPlane_x = t27_x, gPlane_y = t27_y, gPlane_z = t27_z
  if ((d <= 0)) {
    const t28_x = (d - r), t28_y = gPlane_x, t28_z = gPlane_y, t28_w = gPlane_z
    out[0] = t28_x
    out[1] = t28_y
    out[2] = t28_z
    out[3] = t28_w
    return out
  }
  if ((side >= cap)) {
    const axisX = (x >= y)
    const t29_x = axisX
    const t30_x = (t29_x ? v_x : v_z), t30_y = (t29_x ? v_y : v_w)
    const vv_x = t30_x, vv_y = t30_y
    const t31_x = axisX
    const t32_x = (t31_x ? k_x : k_z), t32_y = (t31_x ? k_y : k_w)
    const kk_x = t32_x, kk_y = t32_y
    const t33_x = axisX
    const t34_x = (t33_x ? n_x : n_z), t34_y = (t33_x ? n_y : n_w)
    const nn_x = t34_x, nn_y = t34_y
    const dz = (side * ((vv_x >= vv_y) ? (kk_x * nn_x) : (kk_y * nn_y)))
    const z = (p_y + dz)
    const t35_x = axisX
    const t36_x = (t35_x ? q_z : q_x), t36_y = (t35_x ? q_w : q_y)
    const t37_x = axisX
    const t38_x = (t37_x ? k_z : k_x), t38_y = (t37_x ? k_w : k_y)
    const t39_x = (t38_x * dz), t39_y = (t38_y * dz)
    const t40_x = (t36_x - t39_x), t40_y = (t36_y - t39_y)
    const other_x = t40_x, other_y = t40_y
    if ((((z >= 0) && (z <= h)) && (max(other_x, other_y) <= 0))) {
      const t41_x = (d - r), t41_y = gPlane_x, t41_z = gPlane_y, t41_w = gPlane_z
      out[0] = t41_x
      out[1] = t41_y
      out[2] = t41_z
      out[3] = t41_w
      return out
    }
  } else {
    const z = ((p_y < 0) ? 0 : h)
    const t42_x = (k_x * z), t42_y = (k_y * z), t42_z = (k_z * z), t42_w = (k_w * z)
    const t43_x = (q0_x - t42_x), t43_y = (q0_y - t42_y), t43_z = (q0_z - t42_z), t43_w = (q0_w - t42_w)
    const c_x = t43_x, c_y = t43_y, c_z = t43_z, c_w = t43_w
    if ((max(max(c_x, c_y), max(c_z, c_w)) <= 0)) {
      const t44_x = (d - r), t44_y = gPlane_x, t44_z = gPlane_y, t44_w = gPlane_z
      out[0] = t44_x
      out[1] = t44_y
      out[2] = t44_z
      out[3] = t44_w
      return out
    }
  }
  const t45_x = (k_x * h), t45_y = (k_y * h), t45_z = (k_z * h), t45_w = (k_w * h)
  const t46_x = (q0_x - t45_x), t46_y = (q0_y - t45_y), t46_z = (q0_z - t45_z), t46_w = (q0_w - t45_w)
  const q1_x = t46_x, q1_y = t46_y, q1_z = t46_z, q1_w = t46_w
  const t47_x = max(q0_x, q0_y), t47_y = max(q0_z, q0_w)
  const t48_x = max(t47_x, 0), t48_y = max(t47_y, 0)
  const c0_x = t48_x, c0_y = t48_y
  const t49_x = max(q1_x, q1_y), t49_y = max(q1_z, q1_w)
  const t50_x = max(t49_x, 0), t50_y = max(t49_y, 0)
  const c1_x = t50_x, c1_y = t50_y
  const z1 = (p_y - h)
  const t51_x = ((q0_y >= q0_x) ? c0_x : -c0_x), t51_y = p_y, t51_z = ((q0_w >= q0_z) ? c0_y : -c0_y)
  const o0_x = t51_x, o0_y = t51_y, o0_z = t51_z
  const t52_x = ((q1_y >= q1_x) ? c1_x : -c1_x), t52_y = z1, t52_z = ((q1_w >= q1_z) ? c1_y : -c1_y)
  const o1_x = t52_x, o1_y = t52_y, o1_z = t52_z
  const u_x = k_x, u_y = k_x, u_z = k_y, u_w = k_y
  const w_x = k_z, w_y = k_w, w_z = k_z, w_w = k_w
  const a0_x = q0_x, a0_y = q0_x, a0_z = q0_y, a0_w = q0_y
  const b0_x = q0_z, b0_y = q0_w, b0_z = q0_z, b0_w = q0_w
  const t53_x = (a0_x * u_x), t53_y = (a0_y * u_y), t53_z = (a0_z * u_z), t53_w = (a0_w * u_w)
  const t54_x = (b0_x * w_x), t54_y = (b0_y * w_y), t54_z = (b0_z * w_z), t54_w = (b0_w * w_w)
  const t55_x = (t53_x + t54_x), t55_y = (t53_y + t54_y), t55_z = (t53_z + t54_z), t55_w = (t53_w + t54_w)
  const t56_x = (t55_x + p_y), t56_y = (t55_y + p_y), t56_z = (t55_z + p_y), t56_w = (t55_w + p_y)
  const t57_x = (t56_x * e_x), t57_y = (t56_y * e_y), t57_z = (t56_z * e_z), t57_w = (t56_w * e_w)
  const t58_x = clamp(t57_x, 0, h), t58_y = clamp(t57_y, 0, h), t58_z = clamp(t57_z, 0, h), t58_w = clamp(t57_w, 0, h)
  const t_x = t58_x, t_y = t58_y, t_z = t58_z, t_w = t58_w
  const t59_x = (u_x * t_x), t59_y = (u_y * t_y), t59_z = (u_z * t_z), t59_w = (u_w * t_w)
  const t60_x = (a0_x - t59_x), t60_y = (a0_y - t59_y), t60_z = (a0_z - t59_z), t60_w = (a0_w - t59_w)
  const ea_x = t60_x, ea_y = t60_y, ea_z = t60_z, ea_w = t60_w
  const t61_x = (w_x * t_x), t61_y = (w_y * t_y), t61_z = (w_z * t_z), t61_w = (w_w * t_w)
  const t62_x = (b0_x - t61_x), t62_y = (b0_y - t61_y), t62_z = (b0_z - t61_z), t62_w = (b0_w - t61_w)
  const eb_x = t62_x, eb_y = t62_y, eb_z = t62_z, eb_w = t62_w
  const t63_x = (t_x - p_y), t63_y = (t_y - p_y), t63_z = (t_z - p_y), t63_w = (t_w - p_y)
  const et_x = t63_x, et_y = t63_y, et_z = t63_z, et_w = t63_w
  const t64_x = (ea_x * ea_x), t64_y = (ea_y * ea_y), t64_z = (ea_z * ea_z), t64_w = (ea_w * ea_w)
  const t65_x = (eb_x * eb_x), t65_y = (eb_y * eb_y), t65_z = (eb_z * eb_z), t65_w = (eb_w * eb_w)
  const t66_x = (t64_x + t65_x), t66_y = (t64_y + t65_y), t66_z = (t64_z + t65_z), t66_w = (t64_w + t65_w)
  const t67_x = (et_x * et_x), t67_y = (et_y * et_y), t67_z = (et_z * et_z), t67_w = (et_w * et_w)
  const t68_x = (t66_x + t67_x), t68_y = (t66_y + t67_y), t68_z = (t66_z + t67_z), t68_w = (t66_w + t67_w)
  const l_x = t68_x, l_y = t68_y, l_z = t68_z, l_w = t68_w
  const e0_x = -ea_x, e0_y = -et_x, e0_z = -eb_x
  const e1_x = -ea_y, e1_y = -et_y, e1_z = eb_y
  const e2_x = ea_z, e2_y = -et_z, e2_z = -eb_z
  const e3_x = ea_w, e3_y = -et_w, e3_z = eb_w
  const lo = min(min(l_x, l_y), min(l_z, l_w))
  const t69_x = (l_x <= lo)
  const t70_x = (l_y <= lo)
  const t71_x = (l_z <= lo)
  const t72_x = (t71_x ? e2_x : e3_x), t72_y = (t71_x ? e2_y : e3_y), t72_z = (t71_x ? e2_z : e3_z)
  const t73_x = (t70_x ? e1_x : t72_x), t73_y = (t70_x ? e1_y : t72_y), t73_z = (t70_x ? e1_z : t72_z)
  const t74_x = (t69_x ? e0_x : t73_x), t74_y = (t69_x ? e0_y : t73_y), t74_z = (t69_x ? e0_z : t73_z)
  const edge_x = t74_x, edge_y = t74_y, edge_z = t74_z
  const d0 = (o0_x * o0_x + o0_y * o0_y + o0_z * o0_z)
  const d1 = (o1_x * o1_x + o1_y * o1_y + o1_z * o1_z)
  const cap2 = min(d0, d1)
  const best = min(cap2, lo)
  const t75_x = (lo <= cap2)
  const t76_x = (d0 <= d1)
  const t77_x = (t76_x ? o0_x : o1_x), t77_y = (t76_x ? o0_y : o1_y), t77_z = (t76_x ? o0_z : o1_z)
  const t78_x = (t75_x ? edge_x : t77_x), t78_y = (t75_x ? edge_y : t77_y), t78_z = (t75_x ? edge_z : t77_z)
  const off_x = t78_x, off_y = t78_y, off_z = t78_z
  along(_s8, off_x, off_y, off_z)
  const t79_x = _s8[0], t79_y = _s8[1], t79_z = _s8[2]
  const t80_x = (sqrt(best) - r), t80_y = t79_x, t80_z = t79_y, t80_w = t79_z
  out[0] = t80_x
  out[1] = t80_y
  out[2] = t80_z
  out[3] = t80_w
  return out
}
