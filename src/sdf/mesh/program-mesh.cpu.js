// A program's surface as a mesh on the CPU, as the GPU mesher makes it (dual.js): positions, normals and colours
// as xyzw, ids, indices.
import { distanceOf, evaluate } from '../evaluate.js'
import { dualContour } from './dual-contouring.cpu.js'

export const UNBOUNDED_REGION = [0, 0, 0, 5]

export function meshProgram(program, { points = 128, region = program.bound ?? UNBOUNDED_REGION, lipschitz = 1 } = {}) {
  const [cx, cy, cz, r] = region
  const spacing = (2 * r) / (points - 5)
  const origin = [cx - r - 2 * spacing, cy - r - 2 * spacing, cz - r - 2 * spacing]
  const mesh = dualContour(distanceOf(program), { origin, spacing, points, lipschitz })
  const at = new Float32Array(3 * mesh.vertices)
  for (let i = 0; i < mesh.vertices; i++) at.set(mesh.positions.subarray(4 * i, 4 * i + 3), 3 * i)
  const surfaces = new Float32Array(5 * mesh.vertices)
  evaluate(program, at, new Float32Array(mesh.vertices), surfaces)
  const colours = new Float32Array(4 * mesh.vertices)
  const ids = new Float32Array(mesh.vertices)
  for (let i = 0; i < mesh.vertices; i++) {
    colours.set(surfaces.subarray(5 * i, 5 * i + 4), 4 * i)
    ids[i] = surfaces[5 * i + 4]
  }
  return {
    vertices: mesh.vertices,
    triangles: mesh.triangles,
    origin,
    spacing,
    positions: Float32Array.from(mesh.positions),
    normals: Float32Array.from(mesh.normals),
    colours,
    ids,
    indices: mesh.indices,
  }
}
