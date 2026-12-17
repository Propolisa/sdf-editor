// A scene tree's surface as a Babylon mesh, dual contoured after each edit. On WebGPU it is meshed on the engine's
// device and drawn from the buffers the mesher wrote, only the counts coming back to the CPU; elsewhere it is meshed
// in a worker.
import { Mesh, VertexBuffer, StandardMaterial, Material, Color3, BoundingInfo, Vector3 } from '@babylonjs/core'
import { WebGPUDataBuffer } from '@babylonjs/core/Meshes/WebGPU/webgpuDataBuffer.js'
import { compile } from '../program.js'
import { createProgramMesher } from '../mesh/dual.js'

const XYZW = { size: 3, stride: 4 }
const ATTRIBUTES = {
  positions: [VertexBuffer.PositionKind, XYZW],
  normals: [VertexBuffer.NormalKind, XYZW],
  colours: [VertexBuffer.ColorKind, { size: 4, stride: 4 }],
}

// each triangle's three edges as a line list: [a b b c c a]
function linesOf(indices, triangles) {
  const out = new Uint32Array(6 * triangles)
  for (let t = 0; t < triangles; t++) {
    const [a, b, c] = indices.subarray(3 * t, 3 * t + 3)
    out.set([a, b, b, c, c, a], 6 * t)
  }
  return out
}

// the same on the GPU, from the mesher's index buffer into one of its own, grown as needed
function linesOnDevice(device) {
  const module = device.createShaderModule({
    code: `
@group(0) @binding(0) var<storage, read> triangles: array<u32>;
@group(0) @binding(1) var<storage, read_write> lines: array<u32>;
@group(0) @binding(2) var<uniform> count: u32;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let t = id.x + id.y * 65535u * 64u;
  if (t >= count) { return; }
  let a = triangles[3u * t];
  let b = triangles[3u * t + 1u];
  let c = triangles[3u * t + 2u];
  lines[6u * t] = a; lines[6u * t + 1u] = b; lines[6u * t + 2u] = b;
  lines[6u * t + 3u] = c; lines[6u * t + 4u] = c; lines[6u * t + 5u] = a;
}`,
  })
  const pipeline = device.createComputePipeline({ layout: 'auto', compute: { module, entryPoint: 'main' } })
  const counted = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
  let out = null
  let wrapped = null
  return {
    of(indices, triangles) {
      const bytes = Math.max(16, 24 * triangles)
      if (!out || out.size < bytes) {
        out?.destroy()
        out = device.createBuffer({ size: Math.ceil(bytes * 1.25 / 4) * 4, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.INDEX })
        wrapped = new WebGPUDataBuffer(out, out.size)
      }
      device.queue.writeBuffer(counted, 0, new Uint32Array([triangles]))
      const encoder = device.createCommandEncoder()
      const pass = encoder.beginComputePass()
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: indices } }, { binding: 1, resource: { buffer: out } }, { binding: 2, resource: { buffer: counted } }] }))
      const groups = Math.ceil(triangles / 64)
      pass.dispatchWorkgroups(Math.min(groups, 65535), Math.ceil(groups / 65535))
      pass.end()
      device.queue.submit([encoder.finish()])
      return wrapped
    },
    dispose() {
      out?.destroy()
      counted.destroy()
    },
  }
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

/** Returns { mesh, setTree(tree), setEnabled(on), stats(), dispose() }; meshes the latest tree, skipping edits made while one is
 * meshing. points: the grid's size a side, read at each mesh; timed: whether to time the mesher's passes on the GPU;
 * shading(): { wireframe, xray }, read each frame: the mesh drawn as its edges, those behind it hidden unless xray. */
export function createSurfaceMesh({ scene, points = () => 128, timed = () => false, shading = () => ({ wireframe: false, xray: true }) }) {
  const engine = scene.getEngine()
  const device = engine._device
  const mesher = device ? createProgramMesher(device) : workerMesher()
  const mesh = new Mesh('sdf-surface', scene)
  const material = new StandardMaterial('sdf-surface', scene)
  material.backFaceCulling = false
  // it draws its own wires in Wireframe (src/pages/EditorPage.vue leaves it)
  material.metadata = { ownWireframe: true }
  mesh.material = material
  // Wireframe draws the triangles' edges as lines; the faces then only fill depth, so edges behind them are hidden,
  // or are left out under X-ray
  const wires = new Mesh('sdf-surface-wires', scene)
  wires.material = new StandardMaterial('sdf-surface-wires', scene)
  wires.material.fillMode = Material.LineListDrawMode
  wires.material.metadata = { ownWireframe: true }
  wires.material.disableLighting = true
  wires.material.emissiveColor = new Color3(0.85, 0.85, 0.9)
  wires.material.zOffset = -1
  wires.isPickable = false
  const WIRE_GROUP = 1
  scene.setRenderingAutoClearDepthStencil(WIRE_GROUP, false)
  wires.renderingGroupId = WIRE_GROUP
  const lines = device ? linesOnDevice(device) : null
  let lineCount = 0
  const shade = scene.onBeforeRenderObservable.add(() => {
    const { wireframe, xray } = shading()
    const on = enabled && lineCount > 0
    wires.setEnabled(on && wireframe)
    mesh.setEnabled(enabled && !(wireframe && xray))
    material.disableColorWrite = wireframe
  })
  let enabled = true
  const shown = new Map()
  let pending = null
  let running = false
  let last = null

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
      const buffer = new VertexBuffer(engine, data, kind, { updatable: false, size, stride, takeBufferOwnership: false })
      for (const m of [mesh, wires]) m.setVerticesBuffer(buffer, false)
    }
    lineCount = 6 * triangles
    if (device) {
      mesh.setIndexBuffer(vertexData(source.indices), vertices, 3 * triangles, true)
      wires.setIndexBuffer(lines.of(source.indices, triangles), vertices, lineCount, true)
    } else {
      mesh.setIndices(source.indices, vertices)
      wires.setIndices(linesOf(source.indices, triangles), vertices)
    }
    const low = new Vector3(...origin)
    const span = spacing * points()
    for (const m of [mesh, wires]) m.setBoundingInfo(new BoundingInfo(low, low.add(new Vector3(span, span, span))))
  }

  async function run() {
    running = true
    while (pending) {
      const start = performance.now()
      const program = compile(pending)
      pending = null
      const made = await mesher.update(program, { points: points(), timed: timed() })
      show(made)
      last = { vertices: made.vertices, triangles: made.triangles, points: points(), ms: performance.now() - start, passes: made.passes ?? null, on: device ? 'GPU' : 'CPU worker' }
    }
    running = false
  }

  return {
    mesh,
    /** the last mesh: its counts, grid size, time from edit to shown, GPU time per pass where measured */
    stats: () => last,
    /** shows or hides the mesh, its wires with it */
    setEnabled(on) {
      enabled = on
    },
    setTree(tree) {
      pending = tree
      if (!running) run()
    },
    dispose() {
      scene.onBeforeRenderObservable.remove(shade)
      lines?.dispose()
      wires.dispose()
      mesh.dispose()
      mesher.dispose()
    },
  }
}
