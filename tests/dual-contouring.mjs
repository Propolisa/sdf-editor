// Dual contouring on WebGPU (src/sdf/mesh/dual.js) against its CPU reference (dual-contouring.cpu.js) for each
// example and imported scene: counts, vertices cell by cell, triangles as sets of cells, distance of the vertices
// from the surface, culling against none, and closed edges. Tiles must make the whole grid's vertices to the bit and
// its quads; simplification must keep the surface closed, near the field, and tiles' borders matched.
// node tests/dual-contouring.mjs [gate server, default http://localhost:5542/sdf-editor/] [scenes, comma separated]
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
const ALL = Object.fromEntries(Object.entries({ ...SCENES, ...IMPORTED }).filter(([name]) => !process.argv[3] || process.argv[3].split(',').includes(name)))
const SIMPLIFY = { iterations: 8, tolerance: 0.25 }

const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] })
const page = await browser.newPage()
await page.goto(process.argv[2] ?? 'http://localhost:5542/sdf-editor/')
const gpu = await page.evaluate(
  async ([names, points, simplify]) => (await import(new URL('tests/dual-contouring.page.js', location.href).href)).run(names, points, simplify),
  [Object.keys(ALL), POINTS, SIMPLIFY],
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

// each tile vertex's cell in the whole grid, which must hold the whole's vertex at the same place to the bit; and the
// tiles' quads together, which must be the whole's
function tileSeams(whole, tiles, points) {
  const vertexAt = vertexOfCell(whole)
  const quads = new Map()
  let missing = 0
  let apart = 0
  for (const tile of tiles) {
    const m = tile.points
    const global = (c) => [c % m, Math.floor(c / m) % m, Math.floor(c / (m * m))].reduce((sum, x, i) => sum + (x + tile.first[i]) * points ** i, 0)
    const cells = tile.cells.map(global)
    cells.forEach((cell, v) => {
      const w = vertexAt.get(cell)
      if (w === undefined) missing++
      else if ([0, 1, 2].some((i) => tile.positions[4 * v + i] !== whole.positions[4 * w + i])) apart++
    })
    for (const [key, count] of quadKeys({ indices: tile.indices, cells })) quads.set(key, (quads.get(key) ?? 0) + count)
  }
  const wholeQuads = quadKeys(whole)
  return { missing, apart, quads: countMissing(wholeQuads, quads) + countMissing(quads, wholeQuads) }
}

// edges by their vertices: those not used twice (odd counts are holes, over two non-manifold)
function edgesOf({ indices }) {
  const uses = new Map()
  for (let t = 0; t < indices.length; t += 3) {
    for (let k = 0; k < 3; k++) {
      const [a, b] = [indices[t + k], indices[t + ((k + 1) % 3)]]
      const key = a < b ? `${a},${b}` : `${b},${a}`
      uses.set(key, (uses.get(key) ?? 0) + 1)
    }
  }
  return uses
}
const closure = (mesh) => {
  const counts = [...edgesOf(mesh).values()]
  return { open: counts.filter((c) => c % 2).length, shared: counts.filter((c) => c > 2).length }
}

// simplified tiles' border edges (used an odd number of times, as where two sheets meet), by their ends' places:
// each must border two tiles
function unmatchedBorders(tiles) {
  const borders = new Map()
  for (const tile of tiles) {
    const place = (v) => tile.positions.slice(4 * v, 4 * v + 3).join(',')
    for (const [key, count] of edgesOf(tile)) {
      if (count % 2 === 0) continue
      const ends = key.split(',').map((v) => place(Number(v))).sort().join('|')
      borders.set(ends, (borders.get(ends) ?? 0) + 1)
    }
  }
  return [...borders.values()].filter((c) => c !== 2).length
}

let failed = 0
for (const name of Object.keys(ALL)) {
  const meshes = gpu[name]
  if (meshes.error) {
    failed++
    console.log(`FAIL ${name}: ${meshes.error}`)
    continue
  }
  const { culled, whole, tiles, simplified, simplifiedTiles } = meshes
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
  const seams = tileSeams(culled, tiles, POINTS)
  const seamless = seams.missing + seams.apart + seams.quads === 0
  const simplifiedGap = surfaceGap(sdf, simplified, spacing)
  const before = closure(culled)
  const after = closure(simplified)
  // a surface the grid cuts stays open at the grid's faces: simplifying may open no more
  const borders = unmatchedBorders(simplifiedTiles) - unmatchedBorders(tiles)
  const simplifiedOk = after.open <= before.open && after.shared <= before.shared && borders <= 0 && simplifiedGap.worst <= gap.worst + 4 * SIMPLIFY.tolerance
  const ok = cullExact && seamless && simplifiedOk && edges.odd === 0 && vertices.far + missingCells + vertices.sharp <= allowed && quads <= allowed
  if (!ok) failed++
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(11)} vertices ${culled.vertices}/${cpu.vertices} triangles ${culled.triangles}/${cpu.triangles} (GPU/CPU); ` +
      `cells differing ${missingCells}, vertices apart ${vertices.far} (worst ${(vertices.worst / spacing).toExponential(1)} spacing), sharp ${vertices.sharp} differing, quads differing ${quads}, split otherwise ${splits}; ` +
      `|sdf| mean ${gap.mean.toFixed(4)} max ${gap.worst.toFixed(3)} spacing; cull ${cullExact ? 'exact' : 'DIFFERS'}; ` +
      `edges open ${edges.odd}, non-manifold ${edges.shared}; CPU ${(ms / 1000).toFixed(1)} s`,
  )
  console.log(
    `     tiles: cells missing ${seams.missing}, vertices apart ${seams.apart}, quads differing ${seams.quads}; ` +
      `simplified: triangles ${simplified.triangles}/${culled.triangles}, edges open ${after.open}, non-manifold ${after.shared}, ` +
      `|sdf| mean ${simplifiedGap.mean.toFixed(4)} max ${simplifiedGap.worst.toFixed(3)} spacing, tile borders newly unmatched ${Math.max(borders, 0)}`,
  )
}
if (failed) process.exit(1)
console.log('dual contouring: GPU agrees with the CPU reference')
