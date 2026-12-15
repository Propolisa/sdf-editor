// Shapes' distances with their gradients in one pass, for those safe for collision: <op>Gradient(p, ...its args) gives
// vec4(the op's distance, its gradient in the shape's own space). Exact where the distance is; where it has no
// gradient (on a shape's medial axis) any unit vector. Written once in the SDF dialect, printed with the ops.

// (a unit vector along v, or up where v has none)
function along(v = vec3) {
  const l = length(v)
  return l > 0.0 ? v / l : vec3(0.0, 1.0, 0.0)
}

export function sdSphereGradient(p = vec3, r = f32) {
  return vec4(length(p) - r, along(p))
}

export function sdBoxGradient(p = vec3, b = vec3) {
  const q = abs(p) - b
  const s = vec3(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0, p.z < 0.0 ? -1.0 : 1.0)
  const m = max(q.x, max(q.y, q.z))
  if (m > 0.0) {
    const w = max(q, 0.0)
    return vec4(length(w), along(w * s))
  }
  const face = q.x >= m ? vec3(s.x, 0.0, 0.0) : q.y >= m ? vec3(0.0, s.y, 0.0) : vec3(0.0, 0.0, s.z)
  return vec4(m, face)
}

export function sdRoundBoxGradient(p = vec3, b = vec3, r = f32) {
  const g = sdBoxGradient(p, b)
  return vec4(g.x - r, g.yzw)
}

export function sdCapsuleGradient(p = vec3, a = vec3, b = vec3, r = f32) {
  const pa = p - a
  const ba = b - a
  const h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)
  const v = pa - ba * h
  return vec4(length(v) - r, along(v))
}

export function sdVerticalCapsuleGradient(p = vec3, h = f32, r = f32) {
  const v = vec3(p.x, p.y - clamp(p.y, 0.0, h), p.z)
  return vec4(length(v) - r, along(v))
}

// (its side: the cone's normal, leaning by the slope of its radii, about the axis)
export function sdRoundConeGradient(p = vec3, a = vec3, b = vec3, r1 = f32, r2 = f32) {
  const ba = b - a
  const l2 = dot(ba, ba)
  const rr = r1 - r2
  const a2 = l2 - rr * rr
  const il2 = 1.0 / l2
  const pa = p - a
  const y = dot(pa, ba)
  const z = y - l2
  const w = pa * l2 - ba * y
  const x2 = dot(w, w)
  const y2 = y * y * l2
  const z2 = z * z * l2
  const k = sign(rr) * rr * rr * x2
  if (sign(z) * a2 * z2 > k) return vec4(sqrt(x2 + z2) * il2 - r2, along(p - b))
  if (sign(y) * a2 * y2 < k) return vec4(sqrt(x2 + y2) * il2 - r1, along(pa))
  const l = sqrt(l2)
  return vec4((sqrt(x2 * a2 * il2) + y * rr) * il2 - r1, along(w) * (sqrt(a2) / l) + ba * (rr * il2))
}

export function sdPlaneGradient(p = vec3, n = vec3, h = f32) {
  return vec4(dot(p, n) + h, n)
}

// (as sdTaperedBox: within or over a face, its nearest plane's normal; over an edge or a corner, from the nearest
// point of its edges)
export function sdTaperedBoxGradient(p = vec3, b1 = vec2, b2 = vec2, o = vec2, h = f32, r = f32) {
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
  // (each side plane's gradient, and the caps')
  const g0 = vec3(-1.0, -k.x, 0.0) * n.x
  const g1 = vec3(1.0, -k.y, 0.0) * n.y
  const g2 = vec3(0.0, -k.z, -1.0) * n.z
  const g3 = vec3(0.0, -k.w, 1.0) * n.w
  const gx = v.x >= v.y ? g0 : g1
  const gz = v.z >= v.w ? g2 : g3
  const gSide = x >= y ? gx : gz
  const gCap = -p.y >= p.y - h ? vec3(0.0, -1.0, 0.0) : vec3(0.0, 1.0, 0.0)
  const gPlane = side >= cap ? gSide : gCap
  if (d <= 0.0) return vec4(d - r, gPlane)
  if (side >= cap) {
    const axisX = x >= y
    const vv = axisX ? v.xy : v.zw
    const kk = axisX ? k.xy : k.zw
    const nn = axisX ? n.xy : n.zw
    const dz = side * (vv.x >= vv.y ? kk.x * nn.x : kk.y * nn.y)
    const z = p.y + dz
    const other = (axisX ? q.zw : q.xy) - (axisX ? k.zw : k.xy) * dz
    if (z >= 0.0 && z <= h && max(other.x, other.y) <= 0.0) return vec4(d - r, gPlane)
  } else {
    const z = p.y < 0.0 ? 0.0 : h
    const c = q0 - k * z
    if (max(max(c.x, c.y), max(c.z, c.w)) <= 0.0) return vec4(d - r, gPlane)
  }
  // (on an edge or a corner: the nearest of the caps' rectangles and the four edges joining them, by its offset)
  const q1 = q0 - k * h
  const c0 = max(max(q0.xz, q0.yw), 0.0)
  const c1 = max(max(q1.xz, q1.yw), 0.0)
  const z1 = p.y - h
  const o0 = vec3(q0.y >= q0.x ? c0.x : -c0.x, p.y, q0.w >= q0.z ? c0.y : -c0.y)
  const o1 = vec3(q1.y >= q1.x ? c1.x : -c1.x, z1, q1.w >= q1.z ? c1.y : -c1.y)
  const u = vec4(k.x, k.x, k.y, k.y)
  const w = vec4(k.z, k.w, k.z, k.w)
  const a0 = vec4(q0.x, q0.x, q0.y, q0.y)
  const b0 = vec4(q0.z, q0.w, q0.z, q0.w)
  const t = clamp((a0 * u + b0 * w + p.y) * e, 0.0, h)
  const ea = a0 - u * t
  const eb = b0 - w * t
  const et = t - p.y
  const l = ea * ea + eb * eb + et * et
  const e0 = vec3(-ea.x, -et.x, -eb.x)
  const e1 = vec3(-ea.y, -et.y, eb.y)
  const e2 = vec3(ea.z, -et.z, -eb.z)
  const e3 = vec3(ea.w, -et.w, eb.w)
  const lo = min(min(l.x, l.y), min(l.z, l.w))
  const edge = l.x <= lo ? e0 : l.y <= lo ? e1 : l.z <= lo ? e2 : e3
  const d0 = dot(o0, o0)
  const d1 = dot(o1, o1)
  const cap2 = min(d0, d1)
  const best = min(cap2, lo)
  const off = lo <= cap2 ? edge : d0 <= d1 ? o0 : o1
  return vec4(sqrt(best) - r, along(off))
}
