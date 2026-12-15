// A scene tree's surface as a Babylon mesh, dual contoured after each edit. On WebGPU it is meshed on the engine's
// device and drawn from the buffers the mesher wrote, only the counts coming back to the CPU; elsewhere it is meshed
// in a worker.
import { Mesh, VertexBuffer, StandardMaterial, BoundingInfo, Vector3 } from '@babylonjs/core'
import { WebGPUDataBuffer } from '@babylonjs/core/Meshes/WebGPU/webgpuDataBuffer.js'
import { compile } from '../program.js'
import { createProgramMesher } from '../mesh/dual.js'

const XYZW = { size: 3, stride: 4 }
const ATTRIBUTES = {
  positions: [VertexBuffer.PositionKind, XYZW],
  normals: [VertexBuffer.NormalKind, XYZW],
  colours: [VertexBuffer.ColorKind, { size: 4, stride: 4 }],
}

function workerMesher() {
  const worker = new Worker(new URL('../mesh/program-mesh.worker.js', import.meta.url), { type: 'module' })
  return {
    update: (program, options) =>
      new Promise((resolve) => {
        worker.onmessage = ({ data }) => resolve(data)
        worker.postMessage({ program, options })
      }),
    dispose: () => worker.terminate(),
  }
}

/** Returns { mesh, setTree(tree), dispose() }; meshes the latest tree, skipping edits made while one is meshing. */
export function createSurfaceMesh({ scene, points = () => 128 }) {
  const engine = scene.getEngine()
  const device = engine._device
  const mesher = device ? createProgramMesher(device) : workerMesher()
  const mesh = new Mesh('sdf-surface', scene)
  const material = new StandardMaterial('sdf-surface', scene)
  material.backFaceCulling = false
  mesh.material = material
  const shown = new Map()
  let pending = null
  let running = false

  // a GPU buffer is wrapped once and kept while the mesher keeps it; arrays are uploaded each time
  function vertexData(source) {
    if (!device) return source
    if (!shown.has(source)) shown.set(source, new WebGPUDataBuffer(source, source.size))
    return shown.get(source)
  }

  function show({ vertices, triangles, origin, spacing, buffers = null, ...arrays }) {
    const source = buffers ?? arrays
    for (const buffer of shown.keys()) if (!Object.values(source).includes(buffer)) shown.delete(buffer)
    for (const [name, [kind, { size, stride }]] of Object.entries(ATTRIBUTES)) {
      const data = vertexData(source[name])
      if (mesh.getVertexBuffer(kind)?.getBuffer?.() === data) continue
      mesh.setVerticesBuffer(new VertexBuffer(engine, data, kind, { updatable: false, size, stride, takeBufferOwnership: false }), false)
    }
    if (device) mesh.setIndexBuffer(vertexData(source.indices), vertices, 3 * triangles, true)
    else mesh.setIndices(source.indices, vertices)
    const low = new Vector3(...origin)
    const span = spacing * points()
    mesh.setBoundingInfo(new BoundingInfo(low, low.add(new Vector3(span, span, span))))
  }

  async function run() {
    running = true
    while (pending) {
      const program = compile(pending)
      pending = null
      show(await mesher.update(program, { points: points() }))
    }
    running = false
  }

  return {
    mesh,
    setTree(tree) {
      pending = tree
      if (!running) run()
    },
    dispose() {
      mesh.dispose()
      mesher.dispose()
    },
  }
}
