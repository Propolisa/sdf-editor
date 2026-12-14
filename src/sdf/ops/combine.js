// Combining two distances: d1 the running result, d2 the next child's.

export function opUnion(d1 = f32, d2 = f32) {
  return min(d1, d2)
}

export function opSubtract(d1 = f32, d2 = f32) {
  return max(d1, -d2)
}

export function opIntersect(d1 = f32, d2 = f32) {
  return max(d1, d2)
}

export function opChamferUnion(d1 = f32, d2 = f32, r = f32) {
  return min(min(d1, d2), (d1 - r + d2) * 0.5)
}

export function opChamferSubtract(d1 = f32, d2 = f32, r = f32) {
  return max(max(d1, -d2), (d1 + r - d2) * 0.5)
}

export function opChamferIntersect(d1 = f32, d2 = f32, r = f32) {
  return max(max(d1, d2), (d1 + r + d2) * 0.5)
}

export function opSmoothUnion(d1 = f32, d2 = f32, k = f32) {
  const h = clamp(0.5 + (0.5 * (d2 - d1)) / k, 0.0, 1.0)
  return mix(d2, d1, h) - k * h * (1.0 - h)
}

export function opSmoothSubtract(d1 = f32, d2 = f32, k = f32) {
  const h = clamp(0.5 - (0.5 * (d1 + d2)) / k, 0.0, 1.0)
  return mix(d1, -d2, h) + k * h * (1.0 - h)
}

export function opSmoothIntersect(d1 = f32, d2 = f32, k = f32) {
  const h = clamp(0.5 - (0.5 * (d2 - d1)) / k, 0.0, 1.0)
  return mix(d2, d1, h) + k * h * (1.0 - h)
}

export function opDisplace(d1 = f32, d2 = f32) {
  return d1 + d2
}

// the share of d1's colour and material in each combination's result, where a blend mixes them: 1 is d1's alone
export function opUnionShare(d1 = f32, d2 = f32, k = f32) {
  return d1 < d2 ? 1.0 : 0.0
}

export function opSubtractShare(d1 = f32, d2 = f32, k = f32) {
  return 1.0
}

export function opIntersectShare(d1 = f32, d2 = f32, k = f32) {
  return d1 > d2 ? 1.0 : 0.0
}

export function opSmoothUnionShare(d1 = f32, d2 = f32, k = f32) {
  return clamp(0.5 + (0.5 * (d2 - d1)) / k, 0.0, 1.0)
}

export function opSmoothSubtractShare(d1 = f32, d2 = f32, k = f32) {
  return 1.0
}

export function opSmoothIntersectShare(d1 = f32, d2 = f32, k = f32) {
  return clamp(0.5 - (0.5 * (d2 - d1)) / k, 0.0, 1.0)
}

export function opChamferUnionShare(d1 = f32, d2 = f32, k = f32) {
  return d1 < d2 ? 1.0 : 0.0
}

export function opChamferSubtractShare(d1 = f32, d2 = f32, k = f32) {
  return 1.0
}

export function opChamferIntersectShare(d1 = f32, d2 = f32, k = f32) {
  return d1 > d2 ? 1.0 : 0.0
}

export function opDisplaceShare(d1 = f32, d2 = f32, k = f32) {
  return 1.0
}
