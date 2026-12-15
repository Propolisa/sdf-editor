// Generated from src/sdf/ops/shapes.js by scripts/build-sdf.mjs: do not edit.
const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math
export function sdSphere(p_x, p_y, p_z, r) {
  return (sqrt(p_x * p_x + p_y * p_y + p_z * p_z) - r)
}
export function sdEllipsoid(p_x, p_y, p_z, r_x, r_y, r_z) {
  const t0_x = (p_x / r_x), t0_y = (p_y / r_y), t0_z = (p_z / r_z)
  const k0 = sqrt(t0_x * t0_x + t0_y * t0_y + t0_z * t0_z)
  const t1_x = (r_x * r_x), t1_y = (r_y * r_y), t1_z = (r_z * r_z)
  const t2_x = (p_x / t1_x), t2_y = (p_y / t1_y), t2_z = (p_z / t1_z)
  const k1 = sqrt(t2_x * t2_x + t2_y * t2_y + t2_z * t2_z)
  return ((k0 * (k0 - 1)) / k1)
}
export function sdBox(p_x, p_y, p_z, b_x, b_y, b_z) {
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  const t1_x = (t0_x - b_x), t1_y = (t0_y - b_y), t1_z = (t0_z - b_z)
  const q_x = t1_x, q_y = t1_y, q_z = t1_z
  const t2_x = max(q_x, 0), t2_y = max(q_y, 0), t2_z = max(q_z, 0)
  return (sqrt(t2_x * t2_x + t2_y * t2_y + t2_z * t2_z) + min(max(q_x, max(q_y, q_z)), 0))
}
export function sdRoundBox(p_x, p_y, p_z, b_x, b_y, b_z, r) {
  return (sdBox(p_x, p_y, p_z, b_x, b_y, b_z) - r)
}
export function sdBoxFrame(p_x, p_y, p_z, b_x, b_y, b_z, e) {
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  const t1_x = (t0_x - b_x), t1_y = (t0_y - b_y), t1_z = (t0_z - b_z)
  const q_x = t1_x, q_y = t1_y, q_z = t1_z
  const t2_x = (q_x + e), t2_y = (q_y + e), t2_z = (q_z + e)
  const t3_x = abs(t2_x), t3_y = abs(t2_y), t3_z = abs(t2_z)
  const t4_x = (t3_x - e), t4_y = (t3_y - e), t4_z = (t3_z - e)
  const w_x = t4_x, w_y = t4_y, w_z = t4_z
  const t5_x = max(q_x, 0), t5_y = max(w_y, 0), t5_z = max(w_z, 0)
  const t6_x = max(w_x, 0), t6_y = max(q_y, 0), t6_z = max(w_z, 0)
  const t7_x = max(w_x, 0), t7_y = max(w_y, 0), t7_z = max(q_z, 0)
  return min(min((sqrt(t5_x * t5_x + t5_y * t5_y + t5_z * t5_z) + min(max(q_x, max(w_y, w_z)), 0)), (sqrt(t6_x * t6_x + t6_y * t6_y + t6_z * t6_z) + min(max(w_x, max(q_y, w_z)), 0))), (sqrt(t7_x * t7_x + t7_y * t7_y + t7_z * t7_z) + min(max(w_x, max(w_y, q_z)), 0)))
}
export function sdGyroid(p_x, p_y, p_z, h) {
  const t0_x = sin(p_x), t0_y = sin(p_y), t0_z = sin(p_z)
  const t1_x = cos(p_z), t1_y = cos(p_x), t1_z = cos(p_y)
  return (abs((t0_x * t1_x + t0_y * t1_y + t0_z * t1_z)) - h)
}
export function sdTorus(p_x, p_y, p_z, R, r) {
  const t0_x = (sqrt(p_x * p_x + p_z * p_z) - R), t0_y = p_y
  return (sqrt(t0_x * t0_x + t0_y * t0_y) - r)
}
export function sdCappedTorus(p_x, p_y, p_z, R, r, sincos_x, sincos_y) {
  const t0_x = abs(p_x), t0_y = p_y, t0_z = p_z
  const q_x = t0_x, q_y = t0_y, q_z = t0_z
  const k = (((sincos_y * q_x) > (sincos_x * q_y)) ? (q_x * sincos_x + q_y * sincos_y) : sqrt(q_x * q_x + q_y * q_y))
  return (sqrt((((q_x * q_x + q_y * q_y + q_z * q_z) + (R * R)) - ((2 * R) * k))) - r)
}
export function sdLink(p_x, p_y, p_z, R, r, le) {
  const t0_x = p_x, t0_y = max((abs(p_y) - le), 0), t0_z = p_z
  const q_x = t0_x, q_y = t0_y, q_z = t0_z
  const t1_x = (sqrt(q_x * q_x + q_y * q_y) - R), t1_y = q_z
  return (sqrt(t1_x * t1_x + t1_y * t1_y) - r)
}
export function sdCapsule(p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, r) {
  const t0_x = (p_x - a_x), t0_y = (p_y - a_y), t0_z = (p_z - a_z)
  const pa_x = t0_x, pa_y = t0_y, pa_z = t0_z
  const t1_x = (b_x - a_x), t1_y = (b_y - a_y), t1_z = (b_z - a_z)
  const ba_x = t1_x, ba_y = t1_y, ba_z = t1_z
  const h = clamp(((pa_x * ba_x + pa_y * ba_y + pa_z * ba_z) / (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)), 0, 1)
  const t2_x = (ba_x * h), t2_y = (ba_y * h), t2_z = (ba_z * h)
  const t3_x = (pa_x - t2_x), t3_y = (pa_y - t2_y), t3_z = (pa_z - t2_z)
  return (sqrt(t3_x * t3_x + t3_y * t3_y + t3_z * t3_z) - r)
}
export function sdVerticalCapsule(p_x, p_y, p_z, h, r) {
  const t0_x = p_x, t0_y = (p_y - clamp(p_y, 0, h)), t0_z = p_z
  return (sqrt(t0_x * t0_x + t0_y * t0_y + t0_z * t0_z) - r)
}
export function sdCylinder(p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, r) {
  const t0_x = (b_x - a_x), t0_y = (b_y - a_y), t0_z = (b_z - a_z)
  const ba_x = t0_x, ba_y = t0_y, ba_z = t0_z
  const t1_x = (p_x - a_x), t1_y = (p_y - a_y), t1_z = (p_z - a_z)
  const pa_x = t1_x, pa_y = t1_y, pa_z = t1_z
  const baba = (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)
  const paba = (pa_x * ba_x + pa_y * ba_y + pa_z * ba_z)
  const t2_x = (pa_x * baba), t2_y = (pa_y * baba), t2_z = (pa_z * baba)
  const t3_x = (ba_x * paba), t3_y = (ba_y * paba), t3_z = (ba_z * paba)
  const t4_x = (t2_x - t3_x), t4_y = (t2_y - t3_y), t4_z = (t2_z - t3_z)
  const x = (sqrt(t4_x * t4_x + t4_y * t4_y + t4_z * t4_z) - (r * baba))
  const y = (abs((paba - (baba * 0.5))) - (baba * 0.5))
  const x2 = (x * x)
  const y2 = ((y * y) * baba)
  const d = ((max(x, y) < 0) ? -(min(x2, y2)) : ((x2 * step(0, x)) + (y2 * step(0, y))))
  return ((sign(d) * sqrt(abs(d))) / baba)
}
export function sdVerticalCylinder(p_x, p_y, p_z, h, r) {
  const t0_x = sqrt(p_x * p_x + p_z * p_z), t0_y = p_y
  const t1_x = abs(t0_x), t1_y = abs(t0_y)
  const t2_x = (t1_x - r), t2_y = (t1_y - h)
  const d_x = t2_x, d_y = t2_y
  const t3_x = max(d_x, 0), t3_y = max(d_y, 0)
  return (min(max(d_x, d_y), 0) + sqrt(t3_x * t3_x + t3_y * t3_y))
}
export function sdRoundedCylinder(p_x, p_y, p_z, h, r, re) {
  const t0_x = ((sqrt(p_x * p_x + p_z * p_z) - (2 * r)) + re), t0_y = (abs(p_y) - h)
  const d_x = t0_x, d_y = t0_y
  const t1_x = max(d_x, 0), t1_y = max(d_y, 0)
  return ((min(max(d_x, d_y), 0) + sqrt(t1_x * t1_x + t1_y * t1_y)) - re)
}
export function sdInfiniteCylinder(p_x, p_y, p_z, c_x, c_y, c_z) {
  const t0_x = (p_x - c_x), t0_y = (p_z - c_y)
  return (sqrt(t0_x * t0_x + t0_y * t0_y) - c_z)
}
export function sdCone(p_x, p_y, p_z, h, sincos_x, sincos_y) {
  const t0_x = (sincos_x / sincos_y), t0_y = -1
  const t1_x = (t0_x * h), t1_y = (t0_y * h)
  const q_x = t1_x, q_y = t1_y
  const t2_x = sqrt(p_x * p_x + p_z * p_z), t2_y = p_y
  const w_x = t2_x, w_y = t2_y
  const t3_x = (q_x * clamp(((w_x * q_x + w_y * q_y) / (q_x * q_x + q_y * q_y)), 0, 1)), t3_y = (q_y * clamp(((w_x * q_x + w_y * q_y) / (q_x * q_x + q_y * q_y)), 0, 1))
  const t4_x = (w_x - t3_x), t4_y = (w_y - t3_y)
  const a_x = t4_x, a_y = t4_y
  const t5_x = clamp((w_x / q_x), 0, 1), t5_y = 1
  const t6_x = (q_x * t5_x), t6_y = (q_y * t5_y)
  const t7_x = (w_x - t6_x), t7_y = (w_y - t6_y)
  const b_x = t7_x, b_y = t7_y
  const k = sign(q_y)
  const d = min((a_x * a_x + a_y * a_y), (b_x * b_x + b_y * b_y))
  const s = max((k * ((w_x * q_y) - (w_y * q_x))), (k * (w_y - q_y)))
  return (sqrt(d) * sign(s))
}
export function sdConeBound(p_x, p_y, p_z, h, sincos_x, sincos_y) {
  const t0_x = sqrt(p_x * p_x + p_z * p_z), t0_y = p_y
  return max((sincos_y * t0_x + sincos_x * t0_y), (-h - p_y))
}
export function sdInfiniteCone(p_x, p_y, p_z, sincos_x, sincos_y) {
  const t0_x = sqrt(p_x * p_x + p_z * p_z), t0_y = -p_y
  const q_x = t0_x, q_y = t0_y
  const t1_x = (sincos_x * max((q_x * sincos_x + q_y * sincos_y), 0)), t1_y = (sincos_y * max((q_x * sincos_x + q_y * sincos_y), 0))
  const t2_x = (q_x - t1_x), t2_y = (q_y - t1_y)
  const d = sqrt(t2_x * t2_x + t2_y * t2_y)
  return ((((q_x * sincos_y) - (q_y * sincos_x)) > 0) ? d : -d)
}
export function sdCappedVerticalCone(p_x, p_y, p_z, h, r1, r2) {
  const t0_x = sqrt(p_x * p_x + p_z * p_z), t0_y = p_y
  const q_x = t0_x, q_y = t0_y
  const k1_x = r2, k1_y = h
  const t1_x = (r2 - r1), t1_y = (2 * h)
  const k2_x = t1_x, k2_y = t1_y
  const t2_x = (q_x - min(q_x, ((q_y < 0) ? r1 : r2))), t2_y = (abs(q_y) - h)
  const ca_x = t2_x, ca_y = t2_y
  const t3_x = (q_x - k1_x), t3_y = (q_y - k1_y)
  const t4_x = (k1_x - q_x), t4_y = (k1_y - q_y)
  const t5_x = (k2_x * clamp(((t4_x * k2_x + t4_y * k2_y) / (k2_x * k2_x + k2_y * k2_y)), 0, 1)), t5_y = (k2_y * clamp(((t4_x * k2_x + t4_y * k2_y) / (k2_x * k2_x + k2_y * k2_y)), 0, 1))
  const t6_x = (t3_x + t5_x), t6_y = (t3_y + t5_y)
  const cb_x = t6_x, cb_y = t6_y
  const s = (((cb_x < 0) && (ca_y < 0)) ? -1 : 1)
  return (s * sqrt(min((ca_x * ca_x + ca_y * ca_y), (cb_x * cb_x + cb_y * cb_y))))
}
export function sdCappedCone(p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, ra, rb) {
  const rba = (rb - ra)
  const t0_x = (b_x - a_x), t0_y = (b_y - a_y), t0_z = (b_z - a_z)
  const t1_x = (b_x - a_x), t1_y = (b_y - a_y), t1_z = (b_z - a_z)
  const baba = (t0_x * t1_x + t0_y * t1_y + t0_z * t1_z)
  const t2_x = (p_x - a_x), t2_y = (p_y - a_y), t2_z = (p_z - a_z)
  const t3_x = (p_x - a_x), t3_y = (p_y - a_y), t3_z = (p_z - a_z)
  const papa = (t2_x * t3_x + t2_y * t3_y + t2_z * t3_z)
  const t4_x = (p_x - a_x), t4_y = (p_y - a_y), t4_z = (p_z - a_z)
  const t5_x = (b_x - a_x), t5_y = (b_y - a_y), t5_z = (b_z - a_z)
  const paba = ((t4_x * t5_x + t4_y * t5_y + t4_z * t5_z) / baba)
  const x = sqrt((papa - ((paba * paba) * baba)))
  const cax = max(0, (x - ((paba < 0.5) ? ra : rb)))
  const cay = (abs((paba - 0.5)) - 0.5)
  const k = ((rba * rba) + baba)
  const f = clamp((((rba * (x - ra)) + (paba * baba)) / k), 0, 1)
  const cbx = ((x - ra) - (f * rba))
  const cby = (paba - f)
  const s = (((cbx < 0) && (cay < 0)) ? -1 : 1)
  return (s * sqrt(min(((cax * cax) + ((cay * cay) * baba)), ((cbx * cbx) + ((cby * cby) * baba)))))
}
export function sdRoundVerticalCone(p_x, p_y, p_z, h, r1, r2) {
  const t0_x = sqrt(p_x * p_x + p_z * p_z), t0_y = p_y
  const q_x = t0_x, q_y = t0_y
  const b = ((r1 - r2) / h)
  const a = sqrt((1 - (b * b)))
  const k = (q_x * -b + q_y * a)
  if ((k < 0)) {
    return (sqrt(q_x * q_x + q_y * q_y) - r1)
  }
  if ((k > (a * h))) {
    const t1_x = (q_x - 0), t1_y = (q_y - h)
    return (sqrt(t1_x * t1_x + t1_y * t1_y) - r2)
  }
  return ((q_x * a + q_y * b) - r1)
}
export function sdRoundCone(p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, r1, r2) {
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
    return ((sqrt((x2 + z2)) * il2) - r2)
  }
  if ((((sign(y) * a2) * y2) < k)) {
    return ((sqrt((x2 + y2)) * il2) - r1)
  }
  return (((sqrt(((x2 * a2) * il2)) + (y * rr)) * il2) - r1)
}
export function sdSolidAngle(p_x, p_y, p_z, sincos_x, sincos_y, r) {
  const t0_x = sqrt(p_x * p_x + p_z * p_z), t0_y = p_y
  const q_x = t0_x, q_y = t0_y
  const l = (sqrt(q_x * q_x + q_y * q_y) - r)
  const t1_x = (sincos_x * clamp((q_x * sincos_x + q_y * sincos_y), 0, r)), t1_y = (sincos_y * clamp((q_x * sincos_x + q_y * sincos_y), 0, r))
  const t2_x = (q_x - t1_x), t2_y = (q_y - t1_y)
  const m = sqrt(t2_x * t2_x + t2_y * t2_y)
  return max(l, (m * sign(((sincos_y * q_x) - (sincos_x * q_y)))))
}
export function sdPlane(p_x, p_y, p_z, n_x, n_y, n_z, h) {
  return ((p_x * n_x + p_y * n_y + p_z * n_z) + h)
}
export function sdOctahedron(p_x, p_y, p_z, s) {
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  let q_x = t0_x, q_y = t0_y, q_z = t0_z
  const m = (((q_x + q_y) + q_z) - s)
  if (((3 * q_x) < m)) {
    const t1_x = q_x, t1_y = q_y, t1_z = q_z
    q_x = t1_x
    q_y = t1_y
    q_z = t1_z
  } else {
    if (((3 * q_y) < m)) {
      const t2_x = q_y, t2_y = q_z, t2_z = q_x
      q_x = t2_x
      q_y = t2_y
      q_z = t2_z
    } else {
      if (((3 * q_z) < m)) {
        const t3_x = q_z, t3_y = q_x, t3_z = q_y
        q_x = t3_x
        q_y = t3_y
        q_z = t3_z
      } else {
        return (m * 0.57735027)
      }
    }
  }
  const k = clamp((0.5 * ((q_z - q_y) + s)), 0, s)
  const t4_x = q_x, t4_y = ((q_y - s) + k), t4_z = (q_z - k)
  return sqrt(t4_x * t4_x + t4_y * t4_y + t4_z * t4_z)
}
export function sdOctahedronBound(p_x, p_y, p_z, s) {
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  const q_x = t0_x, q_y = t0_y, q_z = t0_z
  return ((((q_x + q_y) + q_z) - s) * 0.57735027)
}
export function sdPyramid(p_x, p_y, p_z, h) {
  const m2 = ((h * h) + 0.25)
  const t0_x = abs(p_x), t0_y = abs(p_z)
  let xz_x = t0_x, xz_y = t0_y
  const t1_x = (xz_y > xz_x)
  const t2_x = (t1_x ? xz_y : xz_x), t2_y = (t1_x ? xz_x : xz_y)
  const t3_x = t2_x, t3_y = t2_y
  xz_x = t3_x
  xz_y = t3_y
  const t4_x = (xz_x - 0.5), t4_y = (xz_y - 0.5)
  const t5_x = t4_x, t5_y = t4_y
  xz_x = t5_x
  xz_y = t5_y
  const t6_x = xz_y, t6_y = ((h * p_y) - (0.5 * xz_x)), t6_z = ((h * xz_x) + (0.5 * p_y))
  const q_x = t6_x, q_y = t6_y, q_z = t6_z
  const s = max(-q_x, 0)
  const t = clamp(((q_y - (0.5 * xz_y)) / (m2 + 0.25)), 0, 1)
  const a = (((m2 * (q_x + s)) * (q_x + s)) + (q_y * q_y))
  const b = (((m2 * (q_x + (0.5 * t))) * (q_x + (0.5 * t))) + ((q_y - (m2 * t)) * (q_y - (m2 * t))))
  const d2 = (min(a, b) * step(min(q_y, ((-q_x * m2) - (q_y * 0.5))), 0))
  return (sqrt(((d2 + (q_z * q_z)) / m2)) * sign(max(q_z, -p_y)))
}
export function sdHexPrism(p_x, p_y, p_z, h_x, h_y) {
  const k_x = -0.8660254, k_y = 0.5, k_z = 0.57735
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  const a_x = t0_x, a_y = t0_y, a_z = t0_z
  const t1_x = (k_x * (2 * min((k_x * a_x + k_y * a_y), 0))), t1_y = (k_y * (2 * min((k_x * a_x + k_y * a_y), 0)))
  const t2_x = (a_x - t1_x), t2_y = (a_y - t1_y)
  const v_x = t2_x, v_y = t2_y
  const t3_x = clamp(v_x, (-k_z * h_x), (k_z * h_x)), t3_y = h_x
  const t4_x = (v_x - t3_x), t4_y = (v_y - t3_y)
  const d1 = (sqrt(t4_x * t4_x + t4_y * t4_y) * sign((v_y - h_x)))
  const d2 = (a_z - h_y)
  const t5_x = max(d1, 0), t5_y = max(d2, 0)
  return (min(max(d1, d2), 0) + sqrt(t5_x * t5_x + t5_y * t5_y))
}
export function sdTriPrism(p_x, p_y, p_z, h_x, h_y) {
  const t0_x = abs(p_x), t0_y = abs(p_y), t0_z = abs(p_z)
  const q_x = t0_x, q_y = t0_y, q_z = t0_z
  return max((q_z - h_y), (max(((q_x * 0.866025) + (p_y * 0.5)), -p_y) - (h_x * 0.5)))
}
export function sdBezier(p_x, p_y, p_z, A_x, A_y, A_z, B_x, B_y, B_z, C_x, C_y, C_z) {
  const t0_x = (B_x - A_x), t0_y = (B_y - A_y), t0_z = (B_z - A_z)
  const a_x = t0_x, a_y = t0_y, a_z = t0_z
  const t1_x = (B_x * 2), t1_y = (B_y * 2), t1_z = (B_z * 2)
  const t2_x = (A_x - t1_x), t2_y = (A_y - t1_y), t2_z = (A_z - t1_z)
  const t3_x = (t2_x + C_x), t3_y = (t2_y + C_y), t3_z = (t2_z + C_z)
  const b_x = t3_x, b_y = t3_y, b_z = t3_z
  const t4_x = (a_x * 2), t4_y = (a_y * 2), t4_z = (a_z * 2)
  const c_x = t4_x, c_y = t4_y, c_z = t4_z
  const t5_x = (A_x - p_x), t5_y = (A_y - p_y), t5_z = (A_z - p_z)
  const d_x = t5_x, d_y = t5_y, d_z = t5_z
  const kk = (1 / (b_x * b_x + b_y * b_y + b_z * b_z))
  const kx = (kk * (a_x * b_x + a_y * b_y + a_z * b_z))
  const ky = ((kk * ((2 * (a_x * a_x + a_y * a_y + a_z * a_z)) + (d_x * b_x + d_y * b_y + d_z * b_z))) / 3)
  const kz = (kk * (d_x * a_x + d_y * a_y + d_z * a_z))
  const p1 = (ky - (kx * kx))
  const p3 = ((p1 * p1) * p1)
  const q = ((kx * (((2 * kx) * kx) - (3 * ky))) + kz)
  const h = ((q * q) + (4 * p3))
  if ((h >= 0)) {
    const sh = sqrt(h)
    const t6_x = (sh - q), t6_y = (-sh - q)
    const t7_x = (t6_x / 2), t7_y = (t6_y / 2)
    const x_x = t7_x, x_y = t7_y
    const t8_x = sign(x_x), t8_y = sign(x_y)
    const t9_x = abs(x_x), t9_y = abs(x_y)
    const t10_x = (1 / 3), t10_y = (1 / 3)
    const t11_x = pow(t9_x, t10_x), t11_y = pow(t9_y, t10_y)
    const t12_x = (t8_x * t11_x), t12_y = (t8_y * t11_y)
    const uv_x = t12_x, uv_y = t12_y
    const t = clamp(((uv_x + uv_y) - kx), 0, 1)
    const t13_x = (b_x * t), t13_y = (b_y * t), t13_z = (b_z * t)
    const t14_x = (c_x + t13_x), t14_y = (c_y + t13_y), t14_z = (c_z + t13_z)
    const t15_x = (t14_x * t), t15_y = (t14_y * t), t15_z = (t14_z * t)
    const t16_x = (d_x + t15_x), t16_y = (d_y + t15_y), t16_z = (d_z + t15_z)
    const f_x = t16_x, f_y = t16_y, f_z = t16_z
    return sqrt(f_x * f_x + f_y * f_y + f_z * f_z)
  }
  const z = sqrt(-p1)
  const v = (acos((q / ((p1 * z) * 2))) / 3)
  const m = cos(v)
  const n = (sin(v) * 1.732050808)
  const t17_x = (m + m), t17_y = (-n - m)
  const t18_x = (t17_x * z), t18_y = (t17_y * z)
  const t19_x = (t18_x - kx), t19_y = (t18_y - kx)
  const t20_x = clamp(t19_x, 0, 1), t20_y = clamp(t19_y, 0, 1)
  const t_x = t20_x, t_y = t20_y
  const t21_x = (b_x * t_x), t21_y = (b_y * t_x), t21_z = (b_z * t_x)
  const t22_x = (c_x + t21_x), t22_y = (c_y + t21_y), t22_z = (c_z + t21_z)
  const t23_x = (t22_x * t_x), t23_y = (t22_y * t_x), t23_z = (t22_z * t_x)
  const t24_x = (d_x + t23_x), t24_y = (d_y + t23_y), t24_z = (d_z + t23_z)
  const f_x = t24_x, f_y = t24_y, f_z = t24_z
  const t25_x = (b_x * t_y), t25_y = (b_y * t_y), t25_z = (b_z * t_y)
  const t26_x = (c_x + t25_x), t26_y = (c_y + t25_y), t26_z = (c_z + t25_z)
  const t27_x = (t26_x * t_y), t27_y = (t26_y * t_y), t27_z = (t26_z * t_y)
  const t28_x = (d_x + t27_x), t28_y = (d_y + t27_y), t28_z = (d_z + t27_z)
  const g_x = t28_x, g_y = t28_y, g_z = t28_z
  return sqrt(min((f_x * f_x + f_y * f_y + f_z * f_z), (g_x * g_x + g_y * g_y + g_z * g_z)))
}
export function udTriangle(p_x, p_y, p_z, a_x, a_y, a_z, b_x, b_y, b_z, c_x, c_y, c_z) {
  const t0_x = (b_x - a_x), t0_y = (b_y - a_y), t0_z = (b_z - a_z)
  const ba_x = t0_x, ba_y = t0_y, ba_z = t0_z
  const t1_x = (p_x - a_x), t1_y = (p_y - a_y), t1_z = (p_z - a_z)
  const pa_x = t1_x, pa_y = t1_y, pa_z = t1_z
  const t2_x = (c_x - b_x), t2_y = (c_y - b_y), t2_z = (c_z - b_z)
  const cb_x = t2_x, cb_y = t2_y, cb_z = t2_z
  const t3_x = (p_x - b_x), t3_y = (p_y - b_y), t3_z = (p_z - b_z)
  const pb_x = t3_x, pb_y = t3_y, pb_z = t3_z
  const t4_x = (a_x - c_x), t4_y = (a_y - c_y), t4_z = (a_z - c_z)
  const ac_x = t4_x, ac_y = t4_y, ac_z = t4_z
  const t5_x = (p_x - c_x), t5_y = (p_y - c_y), t5_z = (p_z - c_z)
  const pc_x = t5_x, pc_y = t5_y, pc_z = t5_z
  const t6_x = ba_y * ac_z - ba_z * ac_y, t6_y = ba_z * ac_x - ba_x * ac_z, t6_z = ba_x * ac_y - ba_y * ac_x
  const nor_x = t6_x, nor_y = t6_y, nor_z = t6_z
  const t7_x = (ba_x * clamp(((ba_x * pa_x + ba_y * pa_y + ba_z * pa_z) / (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)), 0, 1)), t7_y = (ba_y * clamp(((ba_x * pa_x + ba_y * pa_y + ba_z * pa_z) / (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)), 0, 1)), t7_z = (ba_z * clamp(((ba_x * pa_x + ba_y * pa_y + ba_z * pa_z) / (ba_x * ba_x + ba_y * ba_y + ba_z * ba_z)), 0, 1))
  const t8_x = (t7_x - pa_x), t8_y = (t7_y - pa_y), t8_z = (t7_z - pa_z)
  const d1_x = t8_x, d1_y = t8_y, d1_z = t8_z
  const t9_x = (cb_x * clamp(((cb_x * pb_x + cb_y * pb_y + cb_z * pb_z) / (cb_x * cb_x + cb_y * cb_y + cb_z * cb_z)), 0, 1)), t9_y = (cb_y * clamp(((cb_x * pb_x + cb_y * pb_y + cb_z * pb_z) / (cb_x * cb_x + cb_y * cb_y + cb_z * cb_z)), 0, 1)), t9_z = (cb_z * clamp(((cb_x * pb_x + cb_y * pb_y + cb_z * pb_z) / (cb_x * cb_x + cb_y * cb_y + cb_z * cb_z)), 0, 1))
  const t10_x = (t9_x - pb_x), t10_y = (t9_y - pb_y), t10_z = (t9_z - pb_z)
  const d2_x = t10_x, d2_y = t10_y, d2_z = t10_z
  const t11_x = (ac_x * clamp(((ac_x * pc_x + ac_y * pc_y + ac_z * pc_z) / (ac_x * ac_x + ac_y * ac_y + ac_z * ac_z)), 0, 1)), t11_y = (ac_y * clamp(((ac_x * pc_x + ac_y * pc_y + ac_z * pc_z) / (ac_x * ac_x + ac_y * ac_y + ac_z * ac_z)), 0, 1)), t11_z = (ac_z * clamp(((ac_x * pc_x + ac_y * pc_y + ac_z * pc_z) / (ac_x * ac_x + ac_y * ac_y + ac_z * ac_z)), 0, 1))
  const t12_x = (t11_x - pc_x), t12_y = (t11_y - pc_y), t12_z = (t11_z - pc_z)
  const d3_x = t12_x, d3_y = t12_y, d3_z = t12_z
  const k0 = min(min((d1_x * d1_x + d1_y * d1_y + d1_z * d1_z), (d2_x * d2_x + d2_y * d2_y + d2_z * d2_z)), (d3_x * d3_x + d3_y * d3_y + d3_z * d3_z))
  const k1 = (((nor_x * pa_x + nor_y * pa_y + nor_z * pa_z) * (nor_x * pa_x + nor_y * pa_y + nor_z * pa_z)) / (nor_x * nor_x + nor_y * nor_y + nor_z * nor_z))
  const t13_x = ba_y * nor_z - ba_z * nor_y, t13_y = ba_z * nor_x - ba_x * nor_z, t13_z = ba_x * nor_y - ba_y * nor_x
  const t14_x = cb_y * nor_z - cb_z * nor_y, t14_y = cb_z * nor_x - cb_x * nor_z, t14_z = cb_x * nor_y - cb_y * nor_x
  const t15_x = ac_y * nor_z - ac_z * nor_y, t15_y = ac_z * nor_x - ac_x * nor_z, t15_z = ac_x * nor_y - ac_y * nor_x
  const t = ((sign((t13_x * pa_x + t13_y * pa_y + t13_z * pa_z)) + sign((t14_x * pb_x + t14_y * pb_y + t14_z * pb_z))) + sign((t15_x * pc_x + t15_y * pc_y + t15_z * pc_z)))
  return sqrt(((t < 2) ? k1 : k0))
}
