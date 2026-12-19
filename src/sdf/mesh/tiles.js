// Which tiles of a grid to mesh and in what order: only those a bound sphere reaches, the view's first, from its
// centre outward, so the surface fills in where the eye is. The grid's size comes from the smallest feature.
import { OPS } from '../gen/table.js'
import { BOUND, BOUND_TEXELS, CUT, FIRST, texelsOf } from '../program.js'

const CODES = Object.fromEntries(Object.entries(OPS).map(([name, op]) => [op.code, name]))

/** a program's bound spheres [x, y, z, r], each holding a union's child (program.js) */
export function boundSpheres({ texels, length }) {
  const spheres = []
  for (let at = 0; at < length;) {
    const op = texels[4 * at]
    if (op === BOUND || op === CUT || op === FIRST) {
      const sphere = Array.from(texels.subarray(4 * at + 4, 4 * at + 8))
      if (sphere[3] > 0 && sphere.every(Number.isFinite)) spheres.push(sphere)
      at += BOUND_TEXELS
    } else if (op < 0) break
    else at += 1 + texelsOf(CODES[op])
  }
  return spheres
}

/** Grid points a side over a region [x, y, z, r] whose cells fit `cellsAcross` across the smallest sphere
 * [x, y, z, r] of spheres, within least and most. */
export function featurePoints(region, spheres, { cellsAcross = 8, least = 64, most = 2048 } = {}) {
  const smallest = Math.min(region[3], ...spheres.map((s) => s[3]).filter((r) => r > 0))
  const points = Math.ceil((cellsAcross * region[3]) / smallest) + 5
  return Math.min(most, Math.max(least, points))
}

/** The grid's place, as the mesher lays a grid of `points` a side over a region: { origin, spacing }. */
export function gridOver([cx, cy, cz, r], points) {
  const spacing = (2 * r) / (points - 5)
  return { origin: [cx, cy, cz].map((c) => c - r - 2 * spacing), spacing }
}

const length = (v) => Math.hypot(v[0], v[1], v[2])
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/**
 * The tiles of `cells` a side of a grid of `points` a side over region that a sphere of spheres reaches (all, with
 * none), each { at, centre, radius, visible, angle }. With view { position, forward (unit), fov (the half angle of
 * its wider side, radians) }, radial order: those in view first, then each by its angle from the view's centre,
 * nearer first among equals; else in grid order.
 */
export function planTiles({ points, region, cells, spheres = [], view = null }) {
  const { origin, spacing } = gridOver(region, points)
  const count = Math.ceil((points - 2) / cells)
  const size = (cells + 1) * spacing
  const radius = (Math.sqrt(3) / 2) * size
  const tiles = []
  for (let k = 0; k < count; k++) {
    for (let j = 0; j < count; j++) {
      for (let i = 0; i < count; i++) {
        const at = [i, j, k]
        const centre = at.map((a, axis) => origin[axis] + (a * cells + 0.5 * (cells + 1)) * spacing)
        if (spheres.length && !spheres.some((s) => length(minus(s, centre)) <= s[3] + radius)) continue
        const tile = { at, centre, radius, visible: true, angle: 0, distance: 0 }
        if (view) {
          const towards = minus(centre, view.position)
          tile.distance = length(towards)
          const within = tile.distance <= radius
          tile.angle = within ? 0 : Math.acos(Math.min(1, Math.max(-1, dot(towards, view.forward) / tile.distance)))
          tile.visible = within || tile.angle - Math.asin(Math.min(1, radius / tile.distance)) <= view.fov
        }
        tiles.push(tile)
      }
    }
  }
  if (view) tiles.sort((a, b) => b.visible - a.visible || a.angle - b.angle || a.distance - b.distance)
  return tiles
}
