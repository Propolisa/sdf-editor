// How each combination's result moves with its two distances: <op>Weights(d1, d2, k) gives vec2(d result / d d1,
// d result / d d2), so a gradient combines as its children's weighted by them. A union's and an intersection's are the
// share of d1 their colours mix by (ops/combine.js), as a smooth combination's blend is their derivative's.

export function opUnionWeights(d1 = f32, d2 = f32, k = f32) {
  const s = d1 < d2 ? 1.0 : 0.0
  return vec2(s, 1.0 - s)
}

export function opIntersectWeights(d1 = f32, d2 = f32, k = f32) {
  const s = d1 > d2 ? 1.0 : 0.0
  return vec2(s, 1.0 - s)
}

export function opSubtractWeights(d1 = f32, d2 = f32, k = f32) {
  return d1 > -d2 ? vec2(1.0, 0.0) : vec2(0.0, -1.0)
}

export function opSmoothUnionWeights(d1 = f32, d2 = f32, k = f32) {
  const s = clamp(0.5 + (0.5 * (d2 - d1)) / k, 0.0, 1.0)
  return vec2(s, 1.0 - s)
}

export function opSmoothIntersectWeights(d1 = f32, d2 = f32, k = f32) {
  const s = clamp(0.5 - (0.5 * (d2 - d1)) / k, 0.0, 1.0)
  return vec2(s, 1.0 - s)
}

export function opSmoothSubtractWeights(d1 = f32, d2 = f32, k = f32) {
  const u = d1 + d2
  const b = (max(k - abs(u), 0.0) * 0.5) / max(k, 1e-30)
  return u > 0.0 ? vec2(1.0 - b, -b) : vec2(b, b - 1.0)
}
