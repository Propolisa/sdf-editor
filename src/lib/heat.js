// The debug views' ramp, as the compose shader draws it (src/sdf/babylon/raymarch.js): a count on a log scale
// from black through blue, green and yellow to red.
const clamp01 = (x) => Math.min(1, Math.max(0, x))

/** the ramp's colour at t in [0, 1], as [r, g, b] in [0, 1] */
export function heat(t) {
  const fade = Math.min(1, 4 * t)
  return [4 * t - 2, 2 - Math.abs(4 * t - 2), 2 - 4 * t].map((c) => clamp01(c) * fade)
}

/** the count drawn at t, for a ramp whose top stands for scale */
export const countAt = (t, scale) => Math.pow(1 + scale, t) - 1
