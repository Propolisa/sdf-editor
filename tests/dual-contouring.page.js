// In the browser: each named scene meshed by dual contouring on WebGPU, with brick culling and without, as 2x2x2
// tiles, and simplified whole and as tiles. Driven by tests/dual-contouring.mjs.
import { compile } from '../src/sdf/program.js'
import { createProgramMesher } from '../src/sdf/mesh/dual.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const NO_CULLING = 1e20
const TILES = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1, (i >> 1) & 1, i >> 2])
const plain = ({ positions, normals, indices, cells, vertices, triangles, origin, spacing, first, points }) => ({
  positions: Array.from(positions), normals: Array.from(normals), indices: Array.from(indices), cells: cells && Array.from(cells), vertices, triangles, origin, spacing, first, points,
})

/** names, points, simplify → { name: { culled, whole, tiles, simplified, simplifiedTiles } } of meshes, or { error } */
export async function run(names, points, simplify) {
  const adapter = await navigator.gpu.requestAdapter()
  const device = await adapter.requestDevice()
  const mesher = createProgramMesher(device)
  const reference = { points, gradient: 'differences' }
  const tile = (at) => ({ at, cells: (points - 2) / 2 })
  const out = {}
  for (const name of names) {
    const program = compile({ ...SCENES, ...IMPORTED }[name])
    const mesh = async (options) => plain(await mesher.mesh(program, options))
    try {
      const tiles = []
      const simplifiedTiles = []
      for (const at of TILES) tiles.push(await mesh({ ...reference, tile: tile(at) }))
      for (const at of TILES) simplifiedTiles.push(await mesh({ points, tile: tile(at), simplify }))
      out[name] = {
        culled: await mesh(reference),
        whole: await mesh({ ...reference, lipschitz: NO_CULLING }),
        tiles,
        simplified: await mesh({ points, simplify }),
        simplifiedTiles,
      }
    } catch (error) {
      out[name] = { error: error.message }
    }
  }
  mesher.dispose()
  device.destroy()
  return out
}
