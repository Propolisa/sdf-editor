// In the browser: GPU time per pass of the program mesher for named scenes and grid sizes. Driven by
// tests/mesh-bench.mjs.
import { compile } from '../src/sdf/program.js'
import { createProgramMesher } from '../src/sdf/mesh/dual.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

/** { scenes, points, update, before (updates made first, as an editor's earlier meshes) } → rows of { name, points, total, passes, vertices, triangles } or { error } */
export async function run({ scenes, points: sizes, update = {}, before = [], runs = 3 }) {
  const adapter = await navigator.gpu.requestAdapter()
  const { limits } = adapter
  const device = await adapter.requestDevice({
    requiredFeatures: adapter.features.has('timestamp-query') ? ['timestamp-query'] : [],
    requiredLimits: { maxBufferSize: limits.maxBufferSize, maxStorageBufferBindingSize: limits.maxStorageBufferBindingSize },
  })
  const mesher = createProgramMesher(device)
  const rows = []
  for (const name of scenes) {
    const program = compile({ ...SCENES, ...IMPORTED }[name])
    for (const points of sizes) {
      try {
        for (const earlier of before) await mesher.update(program, earlier)
        const untimed = (await mesher.update(program, { points, ...update })).triangles
        // wall time of an untimed update, its passes sharing compute passes as in use, best of the runs
        let wall = Infinity
        for (let i = 0; i < runs; i++) {
          const start = performance.now()
          await mesher.update(program, { points, ...update })
          wall = Math.min(wall, performance.now() - start)
        }
        let best = null
        for (let i = 0; i < runs; i++) {
          const made = await mesher.update(program, { points, timed: true, ...update })
          const total = Object.values(made.passes ?? {}).reduce((a, b) => a + b, 0)
          if (!best || total < best.total) best = { total, passes: made.passes, vertices: made.vertices, triangles: made.triangles }
        }
        rows.push({ name, points, lipschitz: program.lipschitz, untimed, wall, ...best })
      } catch (error) {
        rows.push({ name, points, error: error.message })
      }
    }
  }
  mesher.dispose()
  device.destroy()
  return rows
}
