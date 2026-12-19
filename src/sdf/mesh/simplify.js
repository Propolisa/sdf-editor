import { SIMPLIFY } from './simplify.wgsl.js'

const BUFFERS = ['params', 'counts', 'args', 'positions', 'normals', 'indices', 'quadrics', 'votes', 'targets', 'remap',
  'edgeKeys', 'outPositions', 'outNormals', 'outIndices', 'outCounts', 'links', 'histogram']
const PASSES = {
  prepare: ['counts', 'args'],
  startVertices: ['counts', 'votes', 'remap'],
  rankEdges: ['params', 'counts', 'indices', 'positions', 'quadrics', 'votes', 'edgeKeys', 'histogram'],
  chooseBins: ['params', 'counts', 'histogram'],
  offerEdges: ['params', 'counts', 'indices', 'edgeKeys', 'votes', 'histogram'],
  claimEdges: ['counts', 'indices', 'votes'],
  markTaken: ['counts', 'indices', 'votes'],
  choosePairs: ['params', 'counts', 'indices', 'votes', 'positions', 'quadrics', 'targets'],
  checkTriangles: ['params', 'counts', 'indices', 'votes', 'positions', 'targets', 'links'],
  checkLinks: ['counts', 'indices', 'votes', 'links'],
  collapsePairs: ['counts', 'votes', 'positions', 'normals', 'quadrics', 'targets', 'remap', 'histogram'],
  remapTriangles: ['counts', 'indices', 'remap'],
  compactVertices: ['counts', 'remap', 'positions', 'normals', 'outPositions', 'outNormals', 'outCounts'],
  compactTriangles: ['counts', 'indices', 'remap', 'outIndices', 'outCounts'],
  gatherTriangles: ['counts', 'indices', 'outIndices', 'outCounts', 'votes'],
  adoptTriangles: ['counts', 'args', 'outCounts', 'histogram'],
  finish: ['counts', 'outCounts'],
}
const OVER_TRIANGLES = new Set(['gatherTriangles', 'rankEdges', 'offerEdges', 'claimEdges', 'markTaken', 'checkTriangles', 'checkLinks', 'remapTriangles', 'compactTriangles'])
const SINGLE = new Set(['prepare', 'chooseBins', 'adoptTriangles', 'finish'])
// rounds between gathering the living triangles
const GATHER_EVERY = 4
// a gather's copy back to the mesh's indices, between compute passes
const COPY = 'copy'
// a round's tries at choosing more collapses where none chosen is near
const TRIES = 4
const CHOOSE = ['offerEdges', 'claimEdges', 'choosePairs', 'markTaken']
const ROUND = ['rankEdges', 'chooseBins', ...Array.from({ length: TRIES }, () => CHOOSE).flat(), 'checkTriangles', 'checkLinks', 'collapsePairs', 'remapTriangles']
const SLOTS = 11
const BINS = 4096
const BIN_BITS = 12
// about how many edges a round's histogram counts
const SAMPLES = 16384
const LINKS = 24
const STORAGE = 0x80 | 0x04 | 0x08
const UNIFORM = 0x40 | 0x08

/**
 * Simplifies an indexed triangle mesh on a WebGPU device by parallel edge collapse, wholly on the GPU. The mesh is
 * given as buffers: positions and normals (vec4f), indices, each vertex's quadric about it (3 vec4f, as qef.wgsl.js
 * packs them, locked vertices kept), and counts beginning [vertices, triangles], which the result's replace.
 */
export async function createSimplifier(device) {
  const module = device.createShaderModule({ code: SIMPLIFY })
  const pipelines = Object.fromEntries(
    await Promise.all(Object.keys(PASSES).map(async (entryPoint) => [entryPoint, await device.createComputePipelineAsync({ layout: 'auto', compute: { module, entryPoint } })])),
  )
  const own = {}
  const bufferOf = (name, bytes, usage = STORAGE) => {
    if (own[name]?.size >= bytes) return own[name]
    own[name]?.destroy()
    return (own[name] = device.createBuffer({ size: Math.max(16, bytes), usage }))
  }

  /**
   * Records `iterations` rounds of collapses into `encoder`, each collapse's mean squared distance from its
   * vertices' planes kept within `tolerance`, stopping at `target` triangles if given, no triangle's normal turning further than `maxTurn` radians, then
   * compaction. vertices and triangles: the most the mesh can hold. Answers the output's { positions, normals,
   * indices } buffers.
   */
  function encode(encoder, { mesh, vertices, triangles, iterations = 8, tolerance, target = 0, maxTurn = Math.PI / 3, timer, timeEach = true }) {
    // a lock key's edge index takes the bits the bins leave, more where the edges need them
    const idBits = Math.max(32 - BIN_BITS, Math.ceil(Math.log2(3 * triangles)))
    const sampleBits = Math.max(0, Math.floor(Math.log2((3 * triangles) / SAMPLES)))
    const params = new ArrayBuffer(32)
    new Float32Array(params, 0, 2).set([tolerance * tolerance, Math.cos(maxTurn)])
    new Uint32Array(params, 8, 3).set([idBits, sampleBits, target])
    device.queue.writeBuffer(bufferOf('params', 32, UNIFORM), 0, params)
    device.queue.writeBuffer(bufferOf('outCounts', 8), 0, new Uint32Array(2))
    device.queue.writeBuffer(bufferOf('histogram', 4 * BINS + 16), 0, new Uint32Array(BINS + 4))
    bufferOf('args', 24, STORAGE | GPUBufferUsage.INDIRECT)
    bufferOf('votes', 4 * SLOTS * vertices)
    bufferOf('targets', 16 * vertices)
    bufferOf('remap', 4 * vertices)
    bufferOf('links', 4 * LINKS * vertices)
    bufferOf('edgeKeys', 12 * triangles)
    bufferOf('outPositions', 16 * vertices, STORAGE | GPUBufferUsage.VERTEX)
    bufferOf('outNormals', 16 * vertices, STORAGE | GPUBufferUsage.VERTEX)
    bufferOf('outIndices', 12 * triangles, STORAGE | GPUBufferUsage.INDEX)
    const buffers = { ...own, ...mesh }
    const groups = Object.fromEntries(Object.entries(PASSES).map(([name, used]) => [name, device.createBindGroup({
      layout: pipelines[name].getBindGroupLayout(0),
      entries: used.map((buffer) => ({ binding: BUFFERS.indexOf(buffer), resource: { buffer: buffers[buffer] } })),
    })]))
    const rounds = Array.from({ length: iterations }, (_, round) => (round % GATHER_EVERY === GATHER_EVERY - 1 && round < iterations - 1 ? [...ROUND, 'gatherTriangles', COPY, 'adoptTriangles'] : ROUND))
    const order = ['prepare', 'startVertices', ...rounds.flat(), 'compactVertices', 'compactTriangles', 'finish']
    // timed each, every dispatch is a pass of its own; else all share one, as dispatches in a pass see each other's
    // writes, timed as 'simplify' if at all
    const timed = Boolean(timer) && timeEach
    let pass = timed ? null : encoder.beginComputePass({ timestampWrites: timer?.('simplify') })
    for (const name of order) {
      if (name === COPY) {
        if (!timed) pass.end()
        encoder.copyBufferToBuffer(own.outIndices, 0, mesh.indices, 0, 12 * triangles)
        if (!timed) pass = encoder.beginComputePass()
        continue
      }
      if (timed) pass = encoder.beginComputePass({ timestampWrites: timer(name) })
      pass.setPipeline(pipelines[name])
      pass.setBindGroup(0, groups[name])
      if (SINGLE.has(name)) pass.dispatchWorkgroups(1)
      else pass.dispatchWorkgroupsIndirect(buffers.args, OVER_TRIANGLES.has(name) ? 0 : 12)
      if (timed) pass.end()
    }
    if (!timed) pass.end()
    return { positions: own.outPositions, normals: own.outNormals, indices: own.outIndices }
  }

  return {
    encode,
    dispose() {
      for (const buffer of Object.values(own)) buffer.destroy()
    },
  }
}
