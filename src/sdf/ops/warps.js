// Warps: where p lies in a child's own space (each the inverse of the move it names), and modifiers of a distance.

export function opTranslate(p = vec3, t = vec3) {
  return p - t
}

export function op90RotateX(p = vec3) {
  return vec3(p.x, p.z, -p.y)
}

export function op90RotateY(p = vec3) {
  return vec3(-p.z, p.y, p.x)
}

export function op90RotateZ(p = vec3) {
  return vec3(p.y, -p.x, p.z)
}

export function opRotateX(p = vec3, a = f32) {
  const s = sin(a)
  const c = cos(a)
  return vec3(p.x, c * p.y + s * p.z, -s * p.y + c * p.z)
}

export function opRotateY(p = vec3, a = f32) {
  const s = sin(a)
  const c = cos(a)
  return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z)
}

export function opRotateZ(p = vec3, a = f32) {
  const s = sin(a)
  const c = cos(a)
  return vec3(c * p.x + s * p.y, -s * p.x + c * p.y, p.z)
}

// about the unit axis e by a
export function opRotateE(p = vec3, e = vec3, a = f32) {
  const c = cos(a)
  return e * (dot(e, p) * (1.0 - c)) - cross(e, p) * sin(a) + p * c
}

export function opScale(p = vec3, s = f32) {
  return p / s
}

// by a world-to-local matrix, its columns c0 to c3
export function opTransform(p = vec3, c0 = vec4, c1 = vec4, c2 = vec4, c3 = vec4) {
  return c0.xyz * p.x + c1.xyz * p.y + c2.xyz * p.z + c3.xyz
}

export function opSymmetryX(p = vec3) {
  return vec3(abs(p.x), p.y, p.z)
}

export function opSymmetryY(p = vec3) {
  return vec3(p.x, abs(p.y), p.z)
}

export function opSymmetryZ(p = vec3) {
  return vec3(p.x, p.y, abs(p.z))
}

export function opInfArray(p = vec3, c = vec3) {
  return p - c * round(p / c)
}

export function opLimArray(p = vec3, c = f32, lim = vec3) {
  return p - clamp(round(p / c), -lim, lim) * c
}

export function opElongate(p = vec3, h = vec3) {
  return p - clamp(p, -h, h)
}

export function opTwist(p = vec3, k = f32) {
  const s = sin(k * p.y)
  const c = cos(k * p.y)
  return vec3(c * p.x - s * p.z, s * p.x + c * p.z, p.y)
}

export function opCheapBend(p = vec3, k = f32) {
  const s = sin(k * p.x)
  const c = cos(k * p.x)
  return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z)
}

// modifiers of a shape's distance d
export function opRound(d = f32, r = f32) {
  return d - r
}

export function opOnion(d = f32, thickness = f32) {
  return abs(d) - thickness
}

// by a folded affine move: rows r0 to r2 (xyz and translation in w)
export function opAffine(p = vec3, r0 = vec4, r1 = vec4, r2 = vec4) {
  return vec3(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w)
}
