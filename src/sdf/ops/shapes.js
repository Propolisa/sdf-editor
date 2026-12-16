// Shapes: the signed distance from p to each, in its own space (Inigo Quilez's distance functions). Written once in
// the SDF dialect (src/sdf/dialect), printed to WGSL, GLSL and JS by scripts/build-sdf.mjs.

export function sdSphere(p = vec3, r = f32) {
  return length(p) - r
}

export function sdEllipsoid(p = vec3, r = vec3) {
  const k0 = length(p / r)
  const k1 = length(p / (r * r))
  return (k0 * (k0 - 1.0)) / k1
}

export function sdBox(p = vec3, b = vec3) {
  const q = abs(p) - b
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0)
}

export function sdRoundBox(p = vec3, b = vec3, r = f32) {
  return sdBox(p, b) - r
}

// A tapered box: a box narrowing (or widening) from its base to its top, its top's centre offset, rounded outward by r;
// exact. Its height runs along y from 0 to h; b1 and b2 are its base's and its top's half sizes in x and z, o its top's
// offset in x and z. Its planes are prepared inline, as the raymarch reads each shape once a step.
export function sdTaperedBox(p = vec3, b1 = vec2, b2 = vec2, o = vec2, h = f32, r = f32) {
  const b = vec4(b1.x, b1.x, b1.y, b1.y)
  const k = (vec4(b2.x, b2.x, b2.y, b2.y) + vec4(-o.x, o.x, -o.y, o.y) - b) / h
  const k2 = k * k
  const n = vec4(1.0) / sqrt(vec4(1.0) + k2)
  const e = vec4(1.0) / (vec4(1.0) + vec4(k2.x, k2.x, k2.y, k2.y) + vec4(k2.z, k2.w, k2.z, k2.w))
  const q0 = vec4(-p.x, p.x, -p.z, p.z) - b
  const q = q0 - k * p.y
  const v = q * n
  const x = max(v.x, v.y)
  const y = max(v.z, v.w)
  const side = max(x, y)
  const cap = max(-p.y, p.y - h)
  const d = max(side, cap)
  if (d <= 0.0) return d - r
  // (only the most violated plane can give a point on a face)
  if (side >= cap) {
    const axisX = x >= y
    const vv = axisX ? v.xy : v.zw
    const kk = axisX ? k.xy : k.zw
    const nn = axisX ? n.xy : n.zw
    const dz = side * (vv.x >= vv.y ? kk.x * nn.x : kk.y * nn.y)
    const z = p.y + dz
    const other = (axisX ? q.zw : q.xy) - (axisX ? k.zw : k.xy) * dz
    if (z >= 0.0 && z <= h && max(other.x, other.y) <= 0.0) return d - r
  } else {
    const z = p.y < 0.0 ? 0.0 : h
    const c = q0 - k * z
    if (max(max(c.x, c.y), max(c.z, c.w)) <= 0.0) return d - r
  }
  // (else on an edge or a corner: the caps' rectangles hold their eight edges, then the four edges joining them)
  const q1 = q0 - k * h
  const c0 = max(max(q0.xz, q0.yw), 0.0)
  const c1 = max(max(q1.xz, q1.yw), 0.0)
  const z1 = p.y - h
  const d2 = min(dot(c0, c0) + p.y * p.y, dot(c1, c1) + z1 * z1)
  const u = vec4(k.x, k.x, k.y, k.y)
  const w = vec4(k.z, k.w, k.z, k.w)
  const a0 = vec4(q0.x, q0.x, q0.y, q0.y)
  const b0 = vec4(q0.z, q0.w, q0.z, q0.w)
  const t = clamp((a0 * u + b0 * w + p.y) * e, 0.0, h)
  const ea = a0 - u * t
  const eb = b0 - w * t
  const et = t - p.y
  const l = ea * ea + eb * eb + et * et
  return sqrt(min(d2, min(min(l.x, l.y), min(l.z, l.w)))) - r
}

export function sdBoxFrame(p = vec3, b = vec3, e = f32) {
  const q = abs(p) - b
  const w = abs(q + e) - e
  return min(
    min(
      length(max(vec3(q.x, w.y, w.z), 0.0)) + min(max(q.x, max(w.y, w.z)), 0.0),
      length(max(vec3(w.x, q.y, w.z), 0.0)) + min(max(w.x, max(q.y, w.z)), 0.0),
    ),
    length(max(vec3(w.x, w.y, q.z), 0.0)) + min(max(w.x, max(w.y, q.z)), 0.0),
  )
}

export function sdGyroid(p = vec3, h = f32) {
  return abs(dot(sin(p), cos(p.zxy))) - h
}

export function sdTorus(p = vec3, R = f32, r = f32) {
  return length(vec2(length(p.xz) - R, p.y)) - r
}

export function sdCappedTorus(p = vec3, R = f32, r = f32, sincos = vec2) {
  const q = vec3(abs(p.x), p.y, p.z)
  const k = sincos.y * q.x > sincos.x * q.y ? dot(q.xy, sincos) : length(q.xy)
  return sqrt(dot(q, q) + R * R - 2.0 * R * k) - r
}

export function sdLink(p = vec3, R = f32, r = f32, le = f32) {
  const q = vec3(p.x, max(abs(p.y) - le, 0.0), p.z)
  return length(vec2(length(q.xy) - R, q.z)) - r
}

export function sdCapsule(p = vec3, a = vec3, b = vec3, r = f32) {
  const pa = p - a
  const ba = b - a
  const h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)
  return length(pa - ba * h) - r
}

// a capsule whose radius runs from r1 at a to r2 at b, taken where p projects onto ab: how Aya's cloth store measures
// a Body's capsules. Close to the round cone when the taper is slight; not an exact distance.
export function sdVerticalCapsule(p = vec3, h = f32, r = f32) {
  return length(vec3(p.x, p.y - clamp(p.y, 0.0, h), p.z)) - r
}

export function sdCylinder(p = vec3, a = vec3, b = vec3, r = f32) {
  const ba = b - a
  const pa = p - a
  const baba = dot(ba, ba)
  const paba = dot(pa, ba)
  const x = length(pa * baba - ba * paba) - r * baba
  const y = abs(paba - baba * 0.5) - baba * 0.5
  const x2 = x * x
  const y2 = y * y * baba
  const d = max(x, y) < 0.0 ? -min(x2, y2) : x2 * step(0.0, x) + y2 * step(0.0, y)
  return (sign(d) * sqrt(abs(d))) / baba
}

export function sdVerticalCylinder(p = vec3, h = f32, r = f32) {
  const d = abs(vec2(length(p.xz), p.y)) - vec2(r, h)
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0))
}

export function sdRoundedCylinder(p = vec3, h = f32, r = f32, re = f32) {
  const d = vec2(length(p.xz) - 2.0 * r + re, abs(p.y) - h)
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - re
}

export function sdInfiniteCylinder(p = vec3, c = vec3) {
  return length(p.xz - c.xy) - c.z
}

export function sdCone(p = vec3, h = f32, sincos = vec2) {
  const q = vec2(sincos.x / sincos.y, -1.0) * h
  const w = vec2(length(p.xz), p.y)
  const a = w - q * clamp(dot(w, q) / dot(q, q), 0.0, 1.0)
  const b = w - q * vec2(clamp(w.x / q.x, 0.0, 1.0), 1.0)
  const k = sign(q.y)
  const d = min(dot(a, a), dot(b, b))
  const s = max(k * (w.x * q.y - w.y * q.x), k * (w.y - q.y))
  return sqrt(d) * sign(s)
}

export function sdConeBound(p = vec3, h = f32, sincos = vec2) {
  return max(dot(sincos.yx, vec2(length(p.xz), p.y)), -h - p.y)
}

export function sdInfiniteCone(p = vec3, sincos = vec2) {
  const q = vec2(length(p.xz), -p.y)
  const d = length(q - sincos * max(dot(q, sincos), 0.0))
  return q.x * sincos.y - q.y * sincos.x > 0.0 ? d : -d
}

export function sdCappedVerticalCone(p = vec3, h = f32, r1 = f32, r2 = f32) {
  const q = vec2(length(p.xz), p.y)
  const k1 = vec2(r2, h)
  const k2 = vec2(r2 - r1, 2.0 * h)
  const ca = vec2(q.x - min(q.x, q.y < 0.0 ? r1 : r2), abs(q.y) - h)
  const cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0)
  const s = cb.x < 0.0 && ca.y < 0.0 ? -1.0 : 1.0
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)))
}

export function sdCappedCone(p = vec3, a = vec3, b = vec3, ra = f32, rb = f32) {
  const rba = rb - ra
  const baba = dot(b - a, b - a)
  const papa = dot(p - a, p - a)
  const paba = dot(p - a, b - a) / baba
  const x = sqrt(papa - paba * paba * baba)
  const cax = max(0.0, x - (paba < 0.5 ? ra : rb))
  const cay = abs(paba - 0.5) - 0.5
  const k = rba * rba + baba
  const f = clamp((rba * (x - ra) + paba * baba) / k, 0.0, 1.0)
  const cbx = x - ra - f * rba
  const cby = paba - f
  const s = cbx < 0.0 && cay < 0.0 ? -1.0 : 1.0
  return s * sqrt(min(cax * cax + cay * cay * baba, cbx * cbx + cby * cby * baba))
}

export function sdRoundVerticalCone(p = vec3, h = f32, r1 = f32, r2 = f32) {
  const q = vec2(length(p.xz), p.y)
  const b = (r1 - r2) / h
  const a = sqrt(1.0 - b * b)
  const k = dot(q, vec2(-b, a))
  if (k < 0.0) return length(q) - r1
  if (k > a * h) return length(q - vec2(0.0, h)) - r2
  return dot(q, vec2(a, b)) - r1
}

export function sdRoundCone(p = vec3, a = vec3, b = vec3, r1 = f32, r2 = f32) {
  const ba = b - a
  const l2 = dot(ba, ba)
  const rr = r1 - r2
  const a2 = l2 - rr * rr
  const pa = p - a
  // one end's sphere holds the other's: the cone is that sphere (the cone's formula is no distance there)
  if (a2 <= 0.0) return min(length(pa) - r1, length(p - b) - r2)
  const il2 = 1.0 / l2
  const y = dot(pa, ba)
  const z = y - l2
  const w = pa * l2 - ba * y
  const x2 = dot(w, w)
  const y2 = y * y * l2
  const z2 = z * z * l2
  const k = sign(rr) * rr * rr * x2
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1
}

export function sdSolidAngle(p = vec3, sincos = vec2, r = f32) {
  const q = vec2(length(p.xz), p.y)
  const l = length(q) - r
  const m = length(q - sincos * clamp(dot(q, sincos), 0.0, r))
  return max(l, m * sign(sincos.y * q.x - sincos.x * q.y))
}

// (n of unit length)
export function sdPlane(p = vec3, n = vec3, h = f32) {
  return dot(p, n) + h
}

export function sdOctahedron(p = vec3, s = f32) {
  let q = abs(p)
  const m = q.x + q.y + q.z - s
  if (3.0 * q.x < m) {
    q = q.xyz
  } else if (3.0 * q.y < m) {
    q = q.yzx
  } else if (3.0 * q.z < m) {
    q = q.zxy
  } else {
    return m * 0.57735027
  }
  const k = clamp(0.5 * (q.z - q.y + s), 0.0, s)
  return length(vec3(q.x, q.y - s + k, q.z - k))
}

export function sdOctahedronBound(p = vec3, s = f32) {
  const q = abs(p)
  return (q.x + q.y + q.z - s) * 0.57735027
}

export function sdPyramid(p = vec3, h = f32) {
  const m2 = h * h + 0.25
  let xz = abs(p.xz)
  xz = xz.y > xz.x ? xz.yx : xz
  xz = xz - 0.5
  const q = vec3(xz.y, h * p.y - 0.5 * xz.x, h * xz.x + 0.5 * p.y)
  const s = max(-q.x, 0.0)
  const t = clamp((q.y - 0.5 * xz.y) / (m2 + 0.25), 0.0, 1.0)
  const a = m2 * (q.x + s) * (q.x + s) + q.y * q.y
  const b = m2 * (q.x + 0.5 * t) * (q.x + 0.5 * t) + (q.y - m2 * t) * (q.y - m2 * t)
  const d2 = min(a, b) * step(min(q.y, -q.x * m2 - q.y * 0.5), 0.0)
  return sqrt((d2 + q.z * q.z) / m2) * sign(max(q.z, -p.y))
}

export function sdHexPrism(p = vec3, h = vec2) {
  const k = vec3(-0.8660254, 0.5, 0.57735)
  const a = abs(p)
  const v = a.xy - k.xy * (2.0 * min(dot(k.xy, a.xy), 0.0))
  const d1 = length(v - vec2(clamp(v.x, -k.z * h.x, k.z * h.x), h.x)) * sign(v.y - h.x)
  const d2 = a.z - h.y
  return min(max(d1, d2), 0.0) + length(max(vec2(d1, d2), 0.0))
}

export function sdTriPrism(p = vec3, h = vec2) {
  const q = abs(p)
  return max(q.z - h.y, max(q.x * 0.866025 + p.y * 0.5, -p.y) - h.x * 0.5)
}

// the distance to a quadratic Bézier curve through A, B and C (the curve itself, of no thickness)
export function sdBezier(p = vec3, A = vec3, B = vec3, C = vec3) {
  const a = B - A
  const b = A - B * 2.0 + C
  const c = a * 2.0
  const d = A - p
  const kk = 1.0 / dot(b, b)
  const kx = kk * dot(a, b)
  const ky = (kk * (2.0 * dot(a, a) + dot(d, b))) / 3.0
  const kz = kk * dot(d, a)
  const p1 = ky - kx * kx
  const p3 = p1 * p1 * p1
  const q = kx * (2.0 * kx * kx - 3.0 * ky) + kz
  const h = q * q + 4.0 * p3
  if (h >= 0.0) {
    const sh = sqrt(h)
    const x = (vec2(sh, -sh) - q) / 2.0
    const uv = sign(x) * pow(abs(x), vec2(1.0 / 3.0))
    const t = clamp(uv.x + uv.y - kx, 0.0, 1.0)
    const f = d + (c + b * t) * t
    return length(f)
  }
  const z = sqrt(-p1)
  const v = acos(q / (p1 * z * 2.0)) / 3.0
  const m = cos(v)
  const n = sin(v) * 1.732050808
  const t = clamp(vec2(m + m, -n - m) * z - kx, 0.0, 1.0)
  const f = d + (c + b * t.x) * t.x
  const g = d + (c + b * t.y) * t.y
  return sqrt(min(dot(f, f), dot(g, g)))
}

export function udTriangle(p = vec3, a = vec3, b = vec3, c = vec3) {
  const ba = b - a
  const pa = p - a
  const cb = c - b
  const pb = p - b
  const ac = a - c
  const pc = p - c
  const nor = cross(ba, ac)
  const d1 = ba * clamp(dot(ba, pa) / dot(ba, ba), 0.0, 1.0) - pa
  const d2 = cb * clamp(dot(cb, pb) / dot(cb, cb), 0.0, 1.0) - pb
  const d3 = ac * clamp(dot(ac, pc) / dot(ac, ac), 0.0, 1.0) - pc
  const k0 = min(min(dot(d1, d1), dot(d2, d2)), dot(d3, d3))
  const k1 = (dot(nor, pa) * dot(nor, pa)) / dot(nor, nor)
  const t = sign(dot(cross(ba, nor), pa)) + sign(dot(cross(cb, nor), pb)) + sign(dot(cross(ac, nor), pc))
  return sqrt(t < 2.0 ? k0 : k1)
}
