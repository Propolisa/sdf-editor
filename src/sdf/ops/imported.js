// Shapes, warps and combinations of imported scenes that have no equal in the other op files, each as its source
// computes it: Lipschitz Pruning's box and cone (github.com/wbrbr/LipschitzPruning, MIT, Wilhem Barbier) and Sphere
// Carving's parts (github.com/H-Schott/SphereCarvingRelease, MIT, Hugo Schott).

// a 2D box with a radius per quadrant (r: +x+y, +x-y, -x+y, -x-y), extruded along y with a rounding per side
// (e: top, bottom); b holds the half sides
export function sdLpBox(p = vec3, b = vec3, r = vec4, e = vec2) {
  const rx = p.x > 0.0 ? r.xy : r.zw
  const k = p.z > 0.0 ? rx.x : rx.y
  const q = abs(p.xz) - b.xz + k
  const d = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - k
  const er = p.y > 0.0 ? e.x : e.y
  const w = vec2(d + er, abs(p.y) - (b.y - er))
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - er
}

// a cone of base radius r and half height h along y, its apex up
export function sdLpCone(p = vec3, r = f32, h = f32) {
  const w = vec2(length(p.xz) - r, p.y + h)
  const e = vec2(-r, 2.0 * h)
  const q = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0)
  const d = length(q)
  if (max(q.x, q.y) > 0.0) {
    return d
  }
  return -min(d, w.y)
}

// Sphere Carving's smooth union: cubic, divided by the blend where it exceeds 1
export function opScSmoothUnion(d1 = f32, d2 = f32, k = f32) {
  const h = max(k - abs(d1 - d2), 0.0) / k
  return (min(d1, d2) - h * h * h * k * (1.0 / 6.0)) / max(1.0, k)
}

export function opScSmoothIntersect(d1 = f32, d2 = f32, k = f32) {
  return -opScSmoothUnion(-d1, -d2, k)
}

export function opScSmoothSubtract(d1 = f32, d2 = f32, k = f32) {
  return -opScSmoothUnion(-d1, d2, k)
}

export function opScSmoothUnionShare(d1 = f32, d2 = f32, k = f32) {
  return clamp(0.5 + (0.5 * (d2 - d1)) / k, 0.0, 1.0)
}

export function opScSmoothIntersectShare(d1 = f32, d2 = f32, k = f32) {
  return clamp(0.5 - (0.5 * (d2 - d1)) / k, 0.0, 1.0)
}

export function opScSmoothSubtractShare(d1 = f32, d2 = f32, k = f32) {
  return 1.0
}

// the angle about z of (x, y) in [0, 2 pi), as Sphere Carving's constant for pi rounds it
function polarAngle(x = f32, y = f32, r = f32) {
  const a = r > 0.0 ? acos(clamp(x / r, -1.0, 1.0)) : 0.0
  return y < 0.0 ? 2.0 * 3.14159 - a : a
}

// six mirrored sectors about z folded into the first half sector
function polarFold(q = vec2) {
  const r = length(q)
  const a = polarAngle(q.x, q.y, r)
  const m = a - 1.0472 * floor(a / 1.0472)
  const f = m > 0.5 * 1.0472 ? 1.0472 - m : m
  return vec2(r * cos(f), r * sin(f))
}

export function opScPolarFold(p = vec3) {
  return vec3(polarFold(p.xy), p.z)
}

// z moved by a sine of y: z - sin((y + o) * f) * a
export function opScWaveZ(p = vec3, o = f32, f = f32, a = f32) {
  return vec3(p.x, p.y, p.z - sin((p.y + o) * f) * a)
}

// a cylinder about y whose radius waves along it: r + sin(y * f + ph) * a
export function sdScWave(p = vec3, r = f32, a = f32, f = f32, ph = f32) {
  return length(p.xz) - r - sin(p.y * f + ph) * a
}

// that wave's surface as a shell of half thickness t
export function sdScWaveShell(p = vec3, r = f32, a = f32, f = f32, ph = f32, t = f32) {
  return abs(sdScWave(p, r, a, f, ph)) - t
}

function box2(q = vec2, c = vec2, d = vec2) {
  const w = abs(q - c) - d
  return length(max(w, vec2(0.0, 0.0))) + min(max(w.x, w.y), 0.0)
}

// two stacked discs about the axis through a: a shaft (radius ri, half length l) and a collar (radius re, thick e)
export function sdScCylinders(p = vec3, a = vec3, axis = vec3, l = f32, ri = f32, re = f32, e = f32) {
  const n = p - a
  const y = abs(dot(axis, n))
  const x = sqrt(dot(n, n) - y * y)
  const q = vec2(x, y)
  return min(box2(q, vec2(0.0, 0.0), vec2(ri, l)), box2(q, vec2(0.0, l - e / 2.0), vec2(re, e / 2.0)))
}

// a ring of mid radius mr and half thickness ht about the axis through a, l long
export function sdScTubular(p = vec3, a = vec3, axis = vec3, mr = f32, ht = f32, l = f32) {
  const q = p - a
  const t = dot(q, axis)
  const s = t > l / 2.0 ? t - l : -t
  const y = abs(length(q - axis * t) - mr) - ht
  if (s > 0.0) {
    return sqrt(s * s + max(y, 0.0) * max(y, 0.0))
  }
  return max(y, s)
}

// a 2D distance d extruded along z from z0 to z0 + h
function extrudeZ(d = f32, z = f32, z0 = f32, h = f32) {
  const s = z - z0
  if (s <= 0.0) {
    return length(vec2(s, max(d, 0.0)))
  }
  if (s >= h) {
    return length(vec2(s - h, max(d, 0.0)))
  }
  return max(d, max(-s, s - h))
}

// a disc of radius R blended (k) with six discs of radius r at c, extruded along z from z0, h long
export function sdScHub(p = vec3, z0 = f32, h = f32, R = f32, c = vec2, r = f32, k = f32) {
  const q = p.xy
  const d = opScSmoothUnion(length(q) - R, length(polarFold(q) - c) - r, k)
  return extrudeZ(d, p.z, z0, h)
}

function triangle2(q = vec2, a = vec2, b = vec2, c = vec2) {
  const ab = b - a
  const ap = q - a
  const bc = c - b
  const bp = q - b
  const ca = a - c
  const cp = q - c
  const nab = dot(vec2(ab.y, -ab.x), ap)
  const nbc = dot(vec2(bc.y, -bc.x), bp)
  const nca = dot(vec2(ca.y, -ca.x), cp)
  if (nab > 0.0 || nbc > 0.0 || nca > 0.0) {
    const dab = distance(ab * clamp(dot(ab, ap) / dot(ab, ab), 0.0, 1.0), ap)
    const dbc = distance(bc * clamp(dot(bc, bp) / dot(bc, bc), 0.0, 1.0), bp)
    const dca = distance(ca * clamp(dot(ca, cp) / dot(ca, ca), 0.0, 1.0), cp)
    return min(min(dab, dbc), dca)
  }
  return max(max(nab / length(ab), nbc / length(bc)), nca / length(ca))
}

// a triangle in xy extruded along z from z0, h long, grown by g
export function sdScTriangleExtrusion(p = vec3, a = vec2, b = vec2, c = vec2, z0 = f32, h = f32, g = f32) {
  return extrudeZ(triangle2(p.xy, a, b, c), p.z, z0, h) - g
}
