// A scene tree's surface as Babylon meshes, dual contoured after each edit. On WebGPU it is meshed on the engine's
// device and drawn from the buffers the mesher wrote, only the counts coming back to the CPU, whole or as tiles that
// each keep a copy, meshed from the view's centre outward; elsewhere it is meshed whole in a worker.
import { Mesh, VertexBuffer, StandardMaterial, Material, Color3, BoundingInfo, Vector3 } from '@babylonjs/core'
import { WebGPUDataBuffer } from '@babylonjs/core/Meshes/WebGPU/webgpuDataBuffer.js'
import { compile } from '../program.js'
import { createProgramMesher } from '../mesh/dual.js'
import { boundSpheres, featurePoints, planTiles } from '../mesh/tiles.js'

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

// the same on the GPU: lines() makes a maker of lines from a mesher's index buffer into one of its own, grown as needed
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
  return () => {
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
}

// a piece's own copy of the mesher's buffers, grown as needed: the mesher reuses its own for the next piece, and
// disposing a mesh destroys the buffers it shows
function ownBuffers(device) {
  const own = {}
  const USAGE = GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
  return {
    copy({ vertices, triangles, buffers }) {
      const bytes = { positions: 16 * vertices, normals: 16 * vertices, colours: 16 * vertices, ids: 4 * vertices, indices: 12 * triangles }
      const encoder = device.createCommandEncoder()
      for (const [name, size] of Object.entries(bytes)) {
        const rounded = Math.max(16, Math.ceil(size / 4) * 4)
        if (!(own[name]?.size >= rounded)) {
          own[name]?.destroy()
          own[name] = device.createBuffer({ size: Math.ceil(rounded * 1.25 / 4) * 4, usage: USAGE })
        }
        encoder.copyBufferToBuffer(buffers[name], 0, own[name], 0, rounded)
      }
      device.queue.submit([encoder.finish()])
      return { ...own }
    },
    dispose() {
      for (const buffer of Object.values(own)) buffer.destroy()
    },
  }
}

// a view's place for planTiles: its position, forward and the half angle of its wider side
function viewOf(camera) {
  const half = Math.atan(Math.tan(camera.fov / 2) * Math.max(1, camera.getEngine().getAspectRatio(camera)))
  return { position: camera.globalPosition.asArray(), forward: camera.getDirection(Vector3.Forward()).normalize().asArray(), fov: half }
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

/** Returns { setTree(tree), setEnabled(on), stats(), dispose() }; meshes the latest tree, an edit made while one is
 * meshing starting it again (tiles from the view's centre). options(), read at each mesh: { points (the grid's
 * size a side), fitPoints (the grid sized by the smallest feature instead, up to most), tileCells (0 for the whole
 * grid), radial (tiles from the view's centre, else in grid order), and the mesher's own: placement, gradient,
 * simplify }; timed: whether to time the mesher's passes on the GPU; shading(): { wireframe, xray }, read each frame:
 * the mesh drawn as its edges, those behind it hidden unless xray. */
export function createSurfaceMesh({ scene, options = () => ({ points: 128 }), timed = () => false, shading = () => ({ wireframe: false, xray: true }) }) {
  const engine = scene.getEngine()
  const device = engine._device
  const mesher = device ? createProgramMesher(device) : workerMesher()
  const material = new StandardMaterial('sdf-surface', scene)
  material.backFaceCulling = false
  // it draws its own wires in Wireframe (src/pages/EditorPage.vue leaves it)
  material.metadata = { ownWireframe: true }
  // Wireframe draws the triangles' edges as lines; the faces then only fill depth, so edges behind them are hidden,
  // or are left out under X-ray
  const wireMaterial = new StandardMaterial('sdf-surface-wires', scene)
  wireMaterial.fillMode = Material.LineListDrawMode
  wireMaterial.metadata = { ownWireframe: true }
  wireMaterial.disableLighting = true
  wireMaterial.emissiveColor = new Color3(0.85, 0.85, 0.9)
  wireMaterial.zOffset = -1
  const WIRE_GROUP = 1
  scene.setRenderingAutoClearDepthStencil(WIRE_GROUP, false)
  const lines = device ? linesOnDevice(device) : null
  const pieces = new Map()
  let enabled = true
  let pending = null
  let running = false
  let last = null

  // a piece of the surface: the whole, or a tile, with its wires and its own buffers
  function pieceOf(key) {
    if (pieces.has(key)) return pieces.get(key)
    const mesh = new Mesh(`sdf-surface ${key}`, scene)
    mesh.material = material
    const wires = new Mesh(`sdf-surface-wires ${key}`, scene)
    wires.material = wireMaterial
    wires.isPickable = false
    wires.renderingGroupId = WIRE_GROUP
    const shown = new Map()
    const own = device ? ownBuffers(device) : null
    const lineMaker = lines?.()
    // a GPU buffer is wrapped once and kept while shown; arrays are uploaded each time
    const vertexData = (source) => {
      if (!device) return source
      if (!shown.has(source)) shown.set(source, new WebGPUDataBuffer(source, source.size))
      return shown.get(source)
    }
    const piece = {
      mesh,
      wires,
      lineCount: 0,
      show(made) {
        const { vertices, triangles, origin, spacing, points } = made
        const source = own ? own.copy(made) : made
        for (const buffer of shown.keys()) if (!Object.values(source).includes(buffer)) shown.delete(buffer)
        for (const [name, [kind, { size, stride }]] of Object.entries(ATTRIBUTES)) {
          const data = vertexData(source[name])
          if (mesh.getVertexBuffer(kind)?.getBuffer?.() === data) continue
          const buffer = new VertexBuffer(engine, data, kind, { updatable: false, size, stride, takeBufferOwnership: false })
          for (const m of [mesh, wires]) m.setVerticesBuffer(buffer, false)
        }
        piece.lineCount = 6 * triangles
        if (device) {
          mesh.setIndexBuffer(vertexData(source.indices), vertices, 3 * triangles, true)
          wires.setIndexBuffer(lineMaker.of(source.indices, triangles), vertices, piece.lineCount, true)
        } else {
          mesh.setIndices(source.indices, vertices)
          wires.setIndices(linesOf(source.indices, triangles), vertices)
        }
        const low = new Vector3(...origin)
        const span = spacing * (points ?? options().points)
        for (const m of [mesh, wires]) m.setBoundingInfo(new BoundingInfo(low, low.add(new Vector3(span, span, span))))
      },
      dispose() {
        wires.dispose()
        mesh.dispose()
        own?.dispose()
        lineMaker?.dispose()
        pieces.delete(key)
      },
    }
    pieces.set(key, piece)
    return piece
  }

  const shade = scene.onBeforeRenderObservable.add(() => {
    const { wireframe, xray } = shading()
    for (const { mesh, wires, lineCount } of pieces.values()) {
      wires.setEnabled(enabled && lineCount > 0 && wireframe)
      mesh.setEnabled(enabled && !(wireframe && xray))
    }
    material.disableColorWrite = wireframe
  })

  // the most points a side meshed whole (dual contouring packs a crossing's place in 9 bits an axis), and the tile
  // a larger grid takes
  const MOST_WHOLE = 512
  const DEFAULT_TILE = 128
  // the grid's size and the steps to mesh it in, each { key, tile }: the whole, or tiles in order
  function planOf(program, { points, fitPoints, tileCells, radial, most }) {
    const region = program.bound ?? [0, 0, 0, 5]
    const spheres = boundSpheres(program)
    const size = fitPoints ? featurePoints(region, spheres, { most }) : points
    // a grid past what one mesh holds is tiled even when asked whole
    const cells = tileCells || (size > MOST_WHOLE ? DEFAULT_TILE : 0)
    if (!device || !cells || cells >= size - 2) return { points: Math.min(size, MOST_WHOLE), steps: [{ key: 'whole' }] }
    const camera = scene.activeCamera
    const tiles = planTiles({ points: size, region, cells, spheres, view: radial && camera ? viewOf(camera) : null })
    return { points: size, steps: tiles.map(({ at }) => ({ key: at.join(','), tile: { at, cells } })) }
  }

  async function run() {
    running = true
    while (pending) {
      const start = performance.now()
      const program = compile(pending)
      pending = null
      const { points, fitPoints, tileCells, radial, most, ...meshing } = options()
      const plan = planOf(program, { points, fitPoints, tileCells, radial, most })
      const keys = new Set(plan.steps.map((step) => step.key))
      for (const [key, piece] of pieces) if (!keys.has(key)) piece.dispose()
      const totals = { vertices: 0, triangles: 0, passes: {} }
      for (const { key, tile } of plan.steps) {
        if (pending) break
        const made = await mesher.update(program, { ...meshing, points: plan.points, tile, timed: timed() })
        pieceOf(key).show(made)
        totals.vertices += made.vertices
        totals.triangles += made.triangles
        for (const [pass, ms] of Object.entries(made.passes ?? {})) totals.passes[pass] = (totals.passes[pass] ?? 0) + ms
      }
      last = { ...totals, points: plan.points, tiles: plan.steps.length, ms: performance.now() - start, on: device ? 'GPU' : 'CPU worker' }
    }
    running = false
  }

  return {
    /** the last mesh: its counts, grid size and tiles, time from edit to shown, GPU time per pass where measured */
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
      for (const piece of [...pieces.values()]) piece.dispose()
      material.dispose()
      wireMaterial.dispose()
      mesher.dispose()
    },
  }
}
