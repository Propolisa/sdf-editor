// Dual contouring on WebGPU (src/sdf/mesh/dual.js) against its CPU reference (dual-contouring.cpu.js) for each
// example and imported scene: counts, vertices cell by cell, triangles as sets of cells, distance of the vertices
// from the surface, culling against none, and closed edges.
// node tests/dual-contouring.mjs [dev server, default http://localhost:5540/sdf-editor/spa/]
import { chromium } from 'playwright'
import { compile } from '../src/sdf/program.js'
import { distanceOf } from '../src/sdf/evaluate.js'
import { dualContour } from '../src/sdf/mesh/dual-contouring.cpu.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const POINTS = 64
// in spacings: an f32 plane fit on a nearly flat cell rounds differently on each GPU, by up to about 2e-3
const SAME_VERTEX = 5e-3
// share of vertices or triangles allowed to differ, where f32 and f64 disagree on a sign or a weak direction
const DIFFERING = 2e-3
const ALL = { ...SCENES, ...IMPORTED }

const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
const page = await browser.newPage()
await page.goto(process.argv[2] ?? 'http://localhost:5540/sdf-editor/spa/')
const gpu = await page.evaluate(
  async ([names, points]) => (await import(new URL('tests/dual-contouring.page.js', location.href).href)).run(names, points),
  [Object.keys(ALL), POINTS],
)
await browser.close()

// a mesh's quads (each crossing's two triangles) as keys of their cells, turned to start at the least so orientation
// counts, and again with the diagonal each is split along
function quadKeys({ indices, cells }) {
  const keys = new Map()
  const add = (key) => keys.set(key, (keys.get(key) ?? 0) + 1)
  for (let t = 0; t < indices.length; t += 6) {
    const [a, b, c, d, e, f] = indices.slice(t, t + 6)
    if (a === b && b === c) continue
    const splitAt0 = d === a
    const ring = (splitAt0 ? [a, b, c, f] : [a, b, e, f]).map((v) => cells[v])
    const first = ring.indexOf(Math.min(...ring))
    const key = [0, 1, 2, 3].map((k) => ring[(first + k) % 4]).join(',')
    add(key)
    add(`${key} split ${(first + (splitAt0 ? 0 : 1)) % 2}`)
  }
  return keys
}

function countMissing(keys, from) {
  let missing = 0
  for (const [key, count] of keys) missing += Math.max(0, count - (from.get(key) ?? 0))
  return missing
}

const vertexOfCell = ({ cells }) => new Map(Array.from(cells, (cell, vertex) => [cell, vertex]))

// GPU vertices with no CPU vertex in their cell, or one further than `within`, or marked sharp where it is not
function vertexDifferences(gpuMesh, cpuMesh, within) {
  const cpuVertex = vertexOfCell(cpuMesh)
  let missing = 0
  let far = 0
  let worst = 0
  let sharp = 0
  for (let v = 0; v < gpuMesh.vertices; v++) {
    const other = cpuVertex.get(gpuMesh.cells[v])
    if (other === undefined) {
      missing++
      continue
    }
    const gap = Math.hypot(...[0, 1, 2].map((i) => gpuMesh.positions[4 * v + i] - cpuMesh.positions[4 * other + i]))
    worst = Math.max(worst, gap)
    if (gap > within) far++
    if (gpuMesh.normals[4 * v + 3] !== cpuMesh.normals[4 * other + 3]) sharp++
  }
  return { missing, far, worst, sharp }
}

const sameMesh = (a, b) => {
  const { missing, far } = vertexDifferences(a, b, 0)
  return a.vertices === b.vertices && a.triangles === b.triangles && missing + far === 0 && countMissing(quadKeys(a), quadKeys(b)) === 0
}

// edges not shared by exactly two triangles, leaving out those touching a cell on the grid's boundary; an odd count
// is a hole, four a non-manifold edge where two sheets meet in a cell
function unclosedEdges({ indices, cells }, points) {
  const n = points
  const onBoundary = (cell) => [cell % n, Math.floor(cell / n) % n, Math.floor(cell / (n * n))].some((c) => c === 0 || c === n - 2)
  const uses = new Map()
  for (let t = 0; t < indices.length; t += 3) {
    if (indices[t] === indices[t + 1] && indices[t + 1] === indices[t + 2]) continue
    for (let k = 0; k < 3; k++) {
      const [a, b] = [cells[indices[t + k]], cells[indices[t + ((k + 1) % 3)]]]
      if (onBoundary(a) || onBoundary(b)) continue
      const key = a < b ? `${a},${b}` : `${b},${a}`
      uses.set(key, (uses.get(key) ?? 0) + 1)
    }
  }
  let odd = 0
  let shared = 0
  for (const count of uses.values()) {
    if (count % 2) odd++
    else if (count > 2) shared++
  }
  return { odd, shared }
}

function surfaceGap(sdf, { positions, vertices }, spacing) {
  let sum = 0
  let worst = 0
  for (let v = 0; v < vertices; v++) {
    const gap = Math.abs(sdf(positions[4 * v], positions[4 * v + 1], positions[4 * v + 2])) / spacing
    sum += gap
    worst = Math.max(worst, gap)
  }
  return { mean: sum / Math.max(1, vertices), worst }
}

let failed = 0
for (const name of Object.keys(ALL)) {
  const meshes = gpu[name]
  if (meshes.error) {
    failed++
    console.log(`FAIL ${name}: ${meshes.error}`)
    continue
  }
  const { culled, whole } = meshes
  const { origin, spacing } = culled
  const sdf = distanceOf(compile(ALL[name]))
  const t0 = performance.now()
  const cpu = dualContour(sdf, { origin, spacing, points: POINTS })
  const ms = performance.now() - t0

  const vertices = vertexDifferences(culled, cpu, SAME_VERTEX * spacing)
  const missingCells = vertices.missing + Math.max(0, cpu.vertices - culled.vertices)
  const [gpuQuads, cpuQuads] = [quadKeys(culled), quadKeys(cpu)]
  const differing = countMissing(gpuQuads, cpuQuads)
  const quads = countMissing(new Map([...gpuQuads].filter(([key]) => !key.includes('split'))), cpuQuads)
  const splits = differing - quads
  const gap = surfaceGap(sdf, culled, spacing)
  const cullExact = sameMesh(culled, whole)
  const edges = unclosedEdges(culled, POINTS)
  const allowed = DIFFERING * Math.max(cpu.vertices, 1)
  const ok = cullExact && edges.odd === 0 && vertices.far + missingCells + vertices.sharp <= allowed && quads <= allowed
  if (!ok) failed++
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(11)} vertices ${culled.vertices}/${cpu.vertices} triangles ${culled.triangles}/${cpu.triangles} (GPU/CPU); ` +
      `cells differing ${missingCells}, vertices apart ${vertices.far} (worst ${(vertices.worst / spacing).toExponential(1)} spacing), sharp ${vertices.sharp} differing, quads differing ${quads}, split otherwise ${splits}; ` +
      `|sdf| mean ${gap.mean.toFixed(4)} max ${gap.worst.toFixed(3)} spacing; cull ${cullExact ? 'exact' : 'DIFFERS'}; ` +
      `edges open ${edges.odd}, non-manifold ${edges.shared}; CPU ${(ms / 1000).toFixed(1)} s`,
  )
}
if (failed) process.exit(1)
console.log('dual contouring: GPU agrees with the CPU reference')
