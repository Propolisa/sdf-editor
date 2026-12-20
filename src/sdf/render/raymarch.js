// Drawing an SDF by sphere tracing: the march, the surface's normal, ambient occlusion and light. Written once in the
// SDF dialect for every backend; the scene's sdfAt comes from its includer: its program's distance (src/sdf/shader.js),
// or where a view keeps a coarser one (a volume cache), that unless fine is 1.

const sdfAt = external(f32, vec3, f32)

/** from origin along dir, then at the hit the normal's taps, the occlusion's samples and the shadow's steps, all through one loop that
 * calls sdfAt once an iteration: a compiler that inlines each call (D3D's) then makes the scene's distance once,
 * and the loop's bound, from uniforms, keeps it from unrolling. Returns [[distance travelled, 1 on a hit, steps taken,
 * openness], [normal, 0], [the distance left at the hit, 0, 0, 0], 0]: travelled plus left nears the surface without the
 * banding a hit anywhere within tolerance draws. A hit is within the larger of eps and the radius of the ray's pixel cone there:
 * radius at the origin, growing by spread per unit travelled (both 0 for eps alone). Steps go by the distance over
 * lipschitz, the field's gradient bound, so a warp that stretches it never steps past the surface. relax over 1
 * over-relaxes each step (Keinert et al. 2014), taking back a step that overshot. taps: 4 for the normal, from a tetrahedron's corners h
 * apart, or 0 for none; samples: the occlusion's, at even steps out along the normal up to reach, each counting by how
 * much nearer the surface lies than it (Quilez's distance-stepped AO), the near steps most; every and phase take
 * one sample of every every, from the phase'th, each where and as weighty as in the whole set, so frames of differing
 * phases average to it; the normal's taps ask the fine distance, so shading is the program's own; shadows: the steps of a
 * march toward light, keeping the least of k times each distance over the way gone (Quilez's soft shadow), 1 in full
 * light, given in r[1].w. through over 0.5 passes through a solid the ray starts in (a clip region's cut), stepping on
 * the distance's size until clear of the surface, then marches on as from there. */
export function trace(origin = vec3, dir = vec3, near = f32, far = f32, eps = f32, radius = f32, spread = f32, steps = f32, relax = f32, lipschitz = f32, taps = f32, h = f32, samples = f32, reach = f32, light = vec3, shadows = f32, every = f32, phase = f32, through = f32) {
  // the occlusion's samples taken
  const occluding = floor((max(samples - phase, 0.0) + max(every, 1.0) - 1.0) / max(every, 1.0))
  let t = near
  let omega = relax
  let previous = 0.0
  let stride = 0.0
  let hit = 0.0
  let taken = 0.0
  // the iteration's role: marching while below 0, then the normal's taps, then the occlusion's samples
  let k = -1.0
  let at = origin
  let n = vec3(0.0)
  let normal = vec3(0.0)
  let closed = 0.0
  let weight = 1.0
  let total = 0.0
  let lit = 1.0
  let along = 0.02
  // how far short of the surface the march stopped: occlusion and shadow are measured from the surface, else the stop's
  // distance, which steps with the march, reads as occlusion and shadow in bands
  let shortfall = 0.0
  let passing = through
  for (let i = 0.0; i < steps + taps + occluding + shadows; i += 1.0) {
    const y = sign(k - 1.5)
    const z = fract(k * 0.5) * 4.0 - 1.0
    const corner = vec3(y * z, y, z)
    // the occlusion's sample of the whole set this iteration takes
    const j = (k - taps) * max(every, 1.0) + phase
    const out = reach * (j + 1.0) / max(samples, 1.0)
    const q = k < 0.0 ? origin + dir * t : k < taps ? at + corner * h : k < taps + occluding ? at + normal * out : at + normal * (0.01 - shortfall) + light * along
    const fine = k >= 0.0 && k < taps ? 1.0 : 0.0
    const d = sdfAt(q, fine)
    // the distance the surface surely lies beyond
    const safe = d / lipschitz
    if (k < 0.0) {
      taken = i + 1.0
      const tolerance = max(eps, radius + spread * t)
      if (passing > 0.5 && d < tolerance) {
        t = t + max(abs(d) / lipschitz, 4.0 * tolerance)
        if (t > far || taken >= steps) {
          break
        }
      } else if (d < tolerance) {
        hit = 1.0
        at = q
        shortfall = d
        k = 0.0
        if (taps < 0.5) {
          break
        }
      } else {
        passing = 0.0
        const overshot = omega > 1.0 && safe + previous < stride
        if (overshot) {
          stride = stride - omega * stride
          omega = 1.0
        } else {
          stride = safe * omega
        }
        previous = safe
        t = t + stride
        if (t > far || taken >= steps) {
          break
        }
      }
    } else {
      if (k < taps) {
        n = n + corner * d
        normal = normalize(n)
      } else if (k < taps + occluding) {
        weight = pow(0.85, j)
        closed = closed + clamp((out - (d - shortfall)) / out, 0.0, 1.0) * weight
        total = total + weight
      } else {
        lit = min(lit, 8.0 * d / along)
        along = along + clamp(safe, 0.02, 0.5)
        if (lit < 0.01 || along > far) {
          break
        }
      }
      k = k + 1.0
      if (k >= taps + occluding + shadows) {
        break
      }
    }
  }
  const open = total > 0.0 ? clamp(1.0 - closed / max(total, 1.0e-6), 0.0, 1.0) : 1.0
  return mat4(t, hit, taken, open, normal.x, normal.y, normal.z, clamp(lit, 0.0, 1.0), shortfall, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0)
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

// a surface of colour lit from light under a sky seen along dir
export function lit(colour = vec3, n = vec3, dir = vec3, light = vec3, open = f32) {
  const sky = mix(vec3(0.1, 0.1, 0.4), vec3(0.4, 0.4, 0.8), clamp(dir.y, 0.0, 1.0))
  return (colour * clamp(dot(n, light), 0.3, 1.0) + sky * 0.2) * open
}
