// In the browser: each named scene meshed by dual contouring on WebGPU, with brick culling and without.
// Driven by tests/dual-contouring.mjs.
import { compile } from '../src/sdf/program.js'
import { createProgramMesher } from '../src/sdf/mesh/dual.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const NO_CULLING = 1e20
const plain = ({ positions, normals, indices, cells, vertices, triangles, origin, spacing }) =>
  ({ positions: Array.from(positions), normals: Array.from(normals), indices: Array.from(indices), cells: Array.from(cells), vertices, triangles, origin, spacing })

/** names, points → { name: { culled, whole } } of meshes, or { error } */
export async function run(names, points) {
  const adapter = await navigator.gpu.requestAdapter()
  const device = await adapter.requestDevice()
  const culled = createProgramMesher(device)
  const whole = createProgramMesher(device, { lipschitz: NO_CULLING })
  const out = {}
  for (const name of names) {
    const program = compile({ ...SCENES, ...IMPORTED }[name])
    try {
      out[name] = { culled: plain(await culled.mesh(program, { points })), whole: plain(await whole.mesh(program, { points })) }
    } catch (error) {
      out[name] = { error: error.message }
    }
  }
  culled.dispose()
  whole.dispose()
  device.destroy()
  return out
}
