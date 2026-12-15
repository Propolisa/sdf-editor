// How a warp moves a direction: <op>Along(p, v, ...its args) gives its Jacobian at p times v, so a gradient is pulled
// back through it exactly. A rigid or scaling warp moves v as it moves a point, less its translation.

export function opTranslateAlong(p = vec3, v = vec3, t = vec3) {
  return v
}

export function op90RotateXAlong(p = vec3, v = vec3) {
  return vec3(v.x, v.z, -v.y)
}

export function op90RotateYAlong(p = vec3, v = vec3) {
  return vec3(-v.z, v.y, v.x)
}

export function op90RotateZAlong(p = vec3, v = vec3) {
  return vec3(v.y, -v.x, v.z)
}

export function opRotateXAlong(p = vec3, v = vec3, a = f32) {
  const s = sin(a)
  const c = cos(a)
  return vec3(v.x, c * v.y + s * v.z, -s * v.y + c * v.z)
}

export function opRotateYAlong(p = vec3, v = vec3, a = f32) {
  const s = sin(a)
  const c = cos(a)
  return vec3(c * v.x - s * v.z, v.y, s * v.x + c * v.z)
}

export function opRotateZAlong(p = vec3, v = vec3, a = f32) {
  const s = sin(a)
  const c = cos(a)
  return vec3(c * v.x + s * v.y, -s * v.x + c * v.y, v.z)
}

export function opRotateEAlong(p = vec3, v = vec3, e = vec3, a = f32) {
  const c = cos(a)
  return e * (dot(e, v) * (1.0 - c)) - cross(e, v) * sin(a) + v * c
}

export function opScaleAlong(p = vec3, v = vec3, s = f32) {
  return v / s
}

export function opTransformAlong(p = vec3, v = vec3, c0 = vec4, c1 = vec4, c2 = vec4, c3 = vec4) {
  return c0.xyz * v.x + c1.xyz * v.y + c2.xyz * v.z
}

export function opSymmetryXAlong(p = vec3, v = vec3) {
  return vec3(p.x < 0.0 ? -v.x : v.x, v.y, v.z)
}

export function opSymmetryYAlong(p = vec3, v = vec3) {
  return vec3(v.x, p.y < 0.0 ? -v.y : v.y, v.z)
}

export function opSymmetryZAlong(p = vec3, v = vec3) {
  return vec3(v.x, v.y, p.z < 0.0 ? -v.z : v.z)
}

export function opAffineAlong(p = vec3, v = vec3, r0 = vec4, r1 = vec4, r2 = vec4) {
  return vec3(dot(r0.xyz, v), dot(r1.xyz, v), dot(r2.xyz, v))
}

// a modifier's derivative in its distance
export function opRoundWeight(d = f32, r = f32) {
  return 1.0
}
