// Drawing an SDF by sphere tracing: the march, the surface's normal, ambient occlusion and light. Written once in the
// SDF dialect for every backend; the scene's sdfDistance comes from its program (src/sdf/shader.js).

const sdfDistance = external(f32, vec3)

/** from origin along dir: [distance travelled, 1 on a hit, steps taken, 0]. A hit is within the larger of eps and
 * the radius of the ray's pixel cone there: radius at the origin, growing by spread per unit travelled (both 0 for
 * eps alone). relax over 1 over-relaxes each step (Keinert et al. 2014), taking back a step that overshot. */
export function march(origin = vec3, dir = vec3, near = f32, far = f32, eps = f32, radius = f32, spread = f32, steps = f32, relax = f32) {
  let t = near
  let omega = relax
  let previous = 0.0
  let stride = 0.0
  let hit = 0.0
  let taken = 0.0
  for (let i = 0.0; i < steps; i += 1.0) {
    const d = sdfDistance(origin + dir * t)
    taken = i + 1.0
    if (d < max(eps, radius + spread * t)) {
      hit = 1.0
      break
    }
    const overshot = omega > 1.0 && d + previous < stride
    if (overshot) {
      stride = stride - omega * stride
      omega = 1.0
    } else {
      stride = d * omega
    }
    previous = d
    t = t + stride
    if (t > far) {
      break
    }
  }
  return vec4(t, hit, taken, 0.0)
}

/** where a ray from origin along dir is within the sphere bound ([x, y, z, radius]), cut to far: [near, far];
 * near is not below far only when it misses */
export function clipped(origin = vec3, dir = vec3, bound = vec4, far = f32) {
  const oc = origin - bound.xyz
  const b = dot(oc, dir)
  const h = b * b - dot(oc, oc) + bound.w * bound.w
  if (h < 0.0) {
    return vec2(1.0, 0.0)
  }
  const s = sqrt(h)
  return vec2(max(-b - s, 0.0), min(-b + s, far))
}

// the gradient's direction from four samples at a tetrahedron's corners, taken in a loop the compiler cannot unroll
// (its bound depends on h), so the distance is inlined once rather than four times
export function normalAt(p = vec3, h = f32) {
  let n = vec3(0.0)
  for (let i = 0.0; i < 4.0 + min(h, 0.0); i += 1.0) {
    const y = sign(i - 1.5)
    const z = fract(i * 0.5) * 4.0 - 1.0
    const corner = vec3(y * z, y, z)
    n = n + corner * sdfDistance(p + corner * h)
  }
  return normalize(n)
}

// how open the surface at p is (1 open, 0 closed): the surface's distance sampled at even steps out along the normal n,
// up to reach, each step counting by how much nearer the surface lies than it (Quilez's distance-stepped AO), the near
// steps most. Continuous in p, so it shades without the bands fixed random directions gave
export function occlusion(p = vec3, n = vec3, samples = f32, reach = f32) {
  let closed = 0.0
  let weight = 1.0
  let total = 0.0
  for (let i = 0.0; i < samples; i += 1.0) {
    const h = reach * (i + 1.0) / samples
    closed = closed + clamp((h - sdfDistance(p + n * h)) / h, 0.0, 1.0) * weight
    total = total + weight
    weight = weight * 0.85
  }
  return clamp(1.0 - closed / total, 0.0, 1.0)
}

// a surface of colour lit from light under a sky seen along dir
export function lit(colour = vec3, n = vec3, dir = vec3, light = vec3, open = f32) {
  const sky = mix(vec3(0.1, 0.1, 0.4), vec3(0.4, 0.4, 0.8), clamp(dir.y, 0.0, 1.0))
  return (colour * clamp(dot(n, light), 0.3, 1.0) + sky * 0.2) * open
}
