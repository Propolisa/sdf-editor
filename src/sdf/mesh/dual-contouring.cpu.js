// Dual contouring on the CPU, pass for pass as dual-contouring.wgsl.js, for checking it. The field is any
// `sdf(x, y, z)`. Passes run in grid order, so lists come out in another order than the GPU's.
const BRICK = 4
const ZERO_STEPS = 4
const SURFACE_STEPS = 2
const SHARP_COSINE = 0.9
const f32 = Math.fround

/** Meshes the zero set of `sdf` on a grid of `points` a side, `spacing` apart, whose point 0 is point `first` of a
 * larger grid from `origin`, with the GPU's options: { positions, normals (xyzw), indices, cells (each vertex's cell
 * index), vertices, triangles }. */
export function dualContour(sdf, { origin, spacing, points, first = [0, 0, 0], lipschitz = 1, zeroSteps = ZERO_STEPS, fieldChecks = true, placement = 'qef', regularisation = 0.05, normal = differenceNormal(sdf) }) {
  const grid = { origin: origin.map(f32), spacing: f32(spacing), points, first, lipschitz, zeroSteps, fieldChecks, placement, regularisation, normal }
  const live = findLiveBricks(sdf, grid)
  const { crossings, crossingSamples, activeCells, vertexOfCell } = scanBricks(sdf, grid, live)
  const { crossingPoints, crossingNormals, cellEdgeCrossings } = placeCrossings(sdf, grid, crossings, crossingSamples, vertexOfCell, activeCells.length)
  const { positions, normals } = placeVertices(sdf, grid, activeCells, crossingPoints, crossingNormals, cellEdgeCrossings)
  const indices = joinQuads(sdf, grid, crossings, vertexOfCell, positions)
  return { positions, normals, indices, cells: activeCells, vertices: activeCells.length, triangles: indices.length / 3 }
}

const pointAt = ({ origin, spacing, first }, x, y, z, out) => {
  out[0] = f32(origin[0] + f32((first[0] + x) * spacing))
  out[1] = f32(origin[1] + f32((first[1] + y) * spacing))
  out[2] = f32(origin[2] + f32((first[2] + z) * spacing))
  return out
}
const inGrid = (x, y, z, limit) => x >= 0 && y >= 0 && z >= 0 && x < limit && y < limit && z < limit
// a grid owns the crossings at its inner points
const owns = (x, y, z, points) => x >= 1 && y >= 1 && z >= 1 && x < points - 1 && y < points - 1 && z < points - 1
const cellIndex = (n, x, y, z) => x + n * (y + n * z)
const bricksPerAxis = (points) => Math.floor((points + BRICK - 1) / BRICK)
const AXES = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]

const packCrossing = (x, y, z, axis, lowInside) => (x | (y << 9) | (z << 18) | (axis << 27) | ((lowInside ? 1 : 0) << 29)) >>> 0
const crossingStart = (packed) => [packed & 511, (packed >>> 9) & 511, (packed >>> 18) & 511]
const crossingAxis = (packed) => (packed >>> 27) & 3
const crossingLowInside = (packed) => packed >>> 29 === 1

// The 4 cells around a crossing, in order around its axis, as x, y, z each into `out`
function cellsAround(x, y, z, axis, out) {
  const [u, v] = [AXES[(axis + 1) % 3], AXES[(axis + 2) % 3]]
  for (let i = 0; i < 3; i++) {
    const at = [x, y, z][i]
    out[i] = at
    out[3 + i] = at - u[i]
    out[6 + i] = at - u[i] - v[i]
    out[9 + i] = at - v[i]
  }
  return out
}

// A cell's 12 edges, numbered by axis and then by the corner they start from
function cellEdge(axis, sx, sy, sz) {
  const [a, b] = axis === 0 ? [sy, sz] : axis === 1 ? [sx, sz] : [sx, sy]
  return 4 * axis + a + 2 * b
}

function growing(Type) {
  let data = new Type(1024)
  let length = 0
  return {
    push(value) {
      if (length === data.length) {
        const larger = new Type(2 * length)
        larger.set(data)
        data = larger
      }
      data[length++] = value
    },
    done: () => data.slice(0, length),
  }
}

// Blocks of 4^k bricks a side from one covering the grid, each refined into its 4x4x4 children that the surface can
// reach, down to bricks
function findLiveBricks(sdf, grid) {
  const b = bricksPerAxis(grid.points)
  let top = 1
  while (4 ** top < b) top++
  const centre = new Float64Array(3)
  const live = growing(Uint32Array)
  const refine = (cx, cy, cz, level) => {
    const side = 4 ** (level - 1)
    const span = f32(side * BRICK) * grid.spacing
    for (let t = 0; t < 64; t++) {
      const [x, y, z] = [cx + side * (t % 4), cy + side * (Math.floor(t / 4) % 4), cz + side * Math.floor(t / 16)]
      if (x >= b || y >= b || z >= b) continue
      pointAt(grid, BRICK * x, BRICK * y, BRICK * z, centre)
      if (Math.abs(sdf(centre[0] + 0.5 * span, centre[1] + 0.5 * span, centre[2] + 0.5 * span)) > 0.5 * Math.sqrt(3) * span * grid.lipschitz) continue
      if (level === 1) live.push(x + b * (y + b * z))
      else refine(x, y, z, level - 1)
    }
  }
  refine(0, 0, 0, top)
  return live.done()
}

function scanBricks(sdf, grid, live) {
  const n = grid.points
  const b = bricksPerAxis(n)
  const samples = new Float64Array(125)
  const at = new Float64Array(3)
  const around = new Int32Array(12)
  const crossings = growing(Uint32Array)
  const crossingSamples = growing(Float64Array)
  const activeCells = growing(Uint32Array)
  const vertexOfCell = new Int32Array(n * n * n).fill(-1)
  let claimed = 0
  const claimCell = (x, y, z) => {
    if (!inGrid(x, y, z, n - 1)) return
    const i = cellIndex(n, x, y, z)
    if (vertexOfCell[i] >= 0) return
    vertexOfCell[i] = claimed++
    activeCells.push(i)
  }
  for (const brick of live) {
    const ox = BRICK * (brick % b)
    const oy = BRICK * (Math.floor(brick / b) % b)
    const oz = BRICK * Math.floor(brick / (b * b))
    for (let t = 0; t < 125; t++) {
      const [x, y, z] = [ox + (t % 5), oy + (Math.floor(t / 5) % 5), oz + Math.floor(t / 25)]
      samples[t] = inGrid(x, y, z, n) ? sdf(...pointAt(grid, x, y, z, at)) : 1e30
    }
    for (let local = 0; local < 64; local++) {
      const [lx, ly, lz] = [local % 4, Math.floor(local / 4) % 4, Math.floor(local / 16)]
      const [x, y, z] = [ox + lx, oy + ly, oz + lz]
      const d = samples[lx + 5 * (ly + 5 * lz)]
      for (let axis = 0; axis < 3; axis++) {
        const [ax, ay, az] = AXES[axis]
        const next = samples[lx + ax + 5 * (ly + ay + 5 * (lz + az))]
        if (!inGrid(x + ax, y + ay, z + az, n) || d < 0 === next < 0) continue
        crossings.push(packCrossing(x, y, z, axis, d < 0))
        crossingSamples.push(d)
        crossingSamples.push(next)
        if (!owns(x, y, z, n)) continue
        cellsAround(x, y, z, axis, around)
        for (let k = 0; k < 12; k += 3) claimCell(around[k], around[k + 1], around[k + 2])
      }
    }
  }
  return { crossings: crossings.done(), crossingSamples: crossingSamples.done(), activeCells: activeCells.done(), vertexOfCell }
}

// The tetrahedral normal of raymarch's normalAt, as normal(x, y, z, h, out)
const TETRAHEDRON = [1, -1, -1, -1, -1, 1, -1, 1, -1, 1, 1, 1]
const differenceNormal = (sdf) => (x, y, z, h, out) => {
  out.fill(0)
  for (let k = 0; k < 12; k += 3) {
    const d = sdf(x + TETRAHEDRON[k] * h, y + TETRAHEDRON[k + 1] * h, z + TETRAHEDRON[k + 2] * h)
    for (let i = 0; i < 3; i++) out[i] += TETRAHEDRON[k + i] * d
  }
  return normalize(out)
}

function normalize(v) {
  const length = Math.hypot(v[0], v[1], v[2])
  for (let i = 0; i < 3; i++) v[i] /= length
  return v
}

// Column-major 3x3 matrices as WGSL's mat3x3f: m[3 * column + row]
function multiply(a, b, out) {
  for (let c = 0; c < 3; c++) {
    for (let r = 0; r < 3; r++) out[3 * c + r] = a[r] * b[3 * c] + a[3 + r] * b[3 * c + 1] + a[6 + r] * b[3 * c + 2]
  }
  return out
}
function transpose(a, out) {
  for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) out[3 * c + r] = a[3 * r + c]
  return out
}
const identity = (out) => out.fill(0).fill(1, 0, 1).fill(1, 4, 5).fill(1, 8, 9)

const PAIRS = [[0, 1], [0, 2], [1, 2]]
const scratch = Array.from({ length: 4 }, () => new Float64Array(9))

/** As the WGSL: least squares of the symmetric `a` x = `b` by Jacobi rotations, into `out`; directions with singular
 * values under a tenth of the largest (eigenvalues under a hundredth) are left at zero. Answers how many it kept. */
export function solveSymmetric(a, b, out) {
  const d = Float64Array.from(a)
  const basis = identity(new Float64Array(9))
  const [rotation, turned, product, flipped] = scratch
  for (let sweep = 0; sweep < 4; sweep++) {
    for (const [p, q] of PAIRS) {
      if (Math.abs(d[3 * p + q]) < 1e-12) continue
      const angle = 0.5 * Math.atan2(2 * d[3 * p + q], d[3 * q + q] - d[3 * p + p])
      identity(rotation)
      rotation[3 * p + p] = Math.cos(angle)
      rotation[3 * q + q] = Math.cos(angle)
      rotation[3 * q + p] = Math.sin(angle)
      rotation[3 * p + q] = -Math.sin(angle)
      multiply(transpose(rotation, flipped), multiply(d, rotation, product), turned)
      d.set(turned)
      basis.set(multiply(basis, rotation, product))
    }
  }
  const largest = Math.max(Math.abs(d[0]), Math.abs(d[4]), Math.abs(d[8]))
  out.fill(0)
  let kept = 0
  for (let k = 0; k < 3; k++) {
    if (Math.abs(d[4 * k]) <= 0.01 * largest) continue
    const projected = basis[3 * k] * b[0] + basis[3 * k + 1] * b[1] + basis[3 * k + 2] * b[2]
    for (let i = 0; i < 3; i++) out[i] += basis[3 * k + i] * (projected / d[4 * k])
    kept++
  }
  return kept
}

// a x = b for a symmetric positive definite a (column-major), by its adjugate, into out
function solveDirect(a, b, out) {
  const column = (c) => a.subarray(3 * c, 3 * c + 3)
  const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const rows = [cross(column(1), column(2)), cross(column(2), column(0)), cross(column(0), column(1))]
  const determinant = rows[0].reduce((sum, x, i) => sum + x * column(0)[i], 0)
  for (let i = 0; i < 3; i++) out[i] = (rows[i][0] * b[0] + rows[i][1] * b[1] + rows[i][2] * b[2]) / determinant
  return out
}

// The least-squares solution with each axis whose held is 1 held at its value in at, the others free
function solveHolding(a, b, held, at, out) {
  const freeOnly = new Float64Array(9)
  const pushed = new Float64Array(3)
  for (let c = 0; c < 3; c++) {
    for (let r = 0; r < 3; r++) freeOnly[3 * c + r] = a[3 * c + r] * (1 - held[r]) * (1 - held[c])
  }
  for (let r = 0; r < 3; r++) {
    let heldPart = 0
    for (let c = 0; c < 3; c++) heldPart += a[3 * c + r] * at[c] * held[c]
    pushed[r] = (b[r] - heldPart) * (1 - held[r])
  }
  solveSymmetric(freeOnly, pushed, out)
  for (let i = 0; i < 3; i++) out[i] = out[i] * (1 - held[i]) + at[i] * held[i]
  return out
}

// The summed squared distances of x from the planes, with x taken from the planes' mean as a, b and c are
function quadricError(a, b, c, x) {
  let error = c
  for (let col = 0; col < 3; col++) {
    for (let r = 0; r < 3; r++) error += x[r] * a[3 * col + r] * x[col]
    error -= 2 * b[col] * x[col]
  }
  return error
}

/** As the WGSL: the quadric's minimum over the box from low to high, its free minimum if that lies inside, else the
 * least error over the box's faces, edges and corners (Schaefer and Warren, "Dual Contouring: The Secret Sauce").
 * Errors within a thousandth of the box's side squared count as equal, and the one nearer the mean is taken. */
export function minimumInBox(a, b, c, low, high, free, out) {
  out.set(free)
  if ([0, 1, 2].every((i) => out[i] >= low[i] && out[i] <= high[i])) return out
  const [held, at, x] = [new Float64Array(3), new Float64Array(3), new Float64Array(3)]
  const sameError = 1e-3 * (high[0] - low[0]) ** 2
  const lengthSquared = (v) => v[0] * v[0] + v[1] * v[1] + v[2] * v[2]
  let bestError = Infinity
  // each axis free (0), held at low (1) or held at high (2)
  for (let holding = 1; holding < 27; holding++) {
    const digits = [holding % 3, Math.floor(holding / 3) % 3, Math.floor(holding / 9)]
    for (let i = 0; i < 3; i++) {
      held[i] = digits[i] === 0 ? 0 : 1
      at[i] = digits[i] === 2 ? high[i] : low[i]
    }
    solveHolding(a, b, held, at, x)
    for (let i = 0; i < 3; i++) x[i] = Math.min(Math.max(x[i], low[i]), high[i])
    const error = quadricError(a, b, c, x)
    if (error < bestError - sameError || (error < bestError + sameError && lengthSquared(x) < lengthSquared(out))) {
      out.set(x)
      bestError = Math.min(error, bestError)
    }
  }
  return out
}

// The zero of the field between a and b, whose samples differ in sign: bisected, then interpolated in the last step.
// It stays on the grid edge, where a step along the normal near a sharp edge would land on the field's rounded side.
function zeroBetween(sdf, a, b, dA, dB, steps, out) {
  const along = (t) => {
    for (let i = 0; i < 3; i++) out[i] = a[i] + (b[i] - a[i]) * t
    return out
  }
  let [low, dLow, high, dHigh] = [0, dA, 1, dB]
  for (let step = 0; step < steps; step++) {
    const middle = 0.5 * (low + high)
    const d = sdf(...along(middle))
    if (d < 0 === dLow < 0) [low, dLow] = [middle, d]
    else [high, dHigh] = [middle, d]
  }
  return along(low + ((high - low) * dLow) / (dLow - dHigh))
}

// Each crossing's point is the field's zero on its edge, its normal the field's there, listed with its 4 cells.
function placeCrossings(sdf, grid, crossings, crossingSamples, vertexOfCell, cells) {
  const n = grid.points
  const crossingPoints = new Float64Array(3 * crossings.length)
  const crossingNormals = new Float64Array(3 * crossings.length)
  const cellEdgeCrossings = new Int32Array(12 * cells).fill(-1)
  const [low, high, normal] = [new Float64Array(3), new Float64Array(3), new Float64Array(3)]
  const around = new Int32Array(12)
  crossings.forEach((crossing, at) => {
    const [x, y, z] = crossingStart(crossing)
    const axis = crossingAxis(crossing)
    const step = AXES[axis]
    pointAt(grid, x, y, z, low)
    pointAt(grid, x + step[0], y + step[1], z + step[2], high)
    const p = zeroBetween(sdf, low, high, crossingSamples[2 * at], crossingSamples[2 * at + 1], grid.zeroSteps, crossingPoints.subarray(3 * at, 3 * at + 3))
    grid.normal(p[0], p[1], p[2], 0.05 * grid.spacing, normal)
    crossingNormals.set(normal, 3 * at)
    cellsAround(x, y, z, axis, around)
    for (let k = 0; k < 12; k += 3) {
      const [cx, cy, cz] = around.subarray(k, k + 3)
      const vertex = inGrid(cx, cy, cz, n - 1) ? vertexOfCell[cellIndex(n, cx, cy, cz)] : -1
      if (vertex >= 0) cellEdgeCrossings[12 * vertex + cellEdge(axis, x - cx, y - cy, z - cz)] = at
    }
  })
  return { crossingPoints, crossingNormals, cellEdgeCrossings }
}

// A cell's vertex minimises the squared distance to the tangent planes at its edges' crossings, within the cell.
function placeVertices(sdf, grid, activeCells, crossingPoints, crossingNormals, cellEdgeCrossings) {
  const n = grid.points
  const positions = new Float64Array(4 * activeCells.length)
  const normals = new Float64Array(4 * activeCells.length)
  const [low, high] = [new Float64Array(3), new Float64Array(3)]
  const mean = new Float64Array(3)
  const normalSum = new Float64Array(3)
  const ata = new Float64Array(9)
  const atb = new Float64Array(3)
  const [free, offset, onSurface] = [new Float64Array(3), new Float64Array(3), new Float64Array(3)]
  const [normal, stepNormal] = [new Float64Array(3), new Float64Array(3)]
  const fieldAt = (x) => Math.abs(sdf(mean[0] + x[0], mean[1] + x[1], mean[2] + x[2]))
  activeCells.forEach((cell, vertex) => {
    const edges = cellEdgeCrossings.subarray(12 * vertex, 12 * vertex + 12)
    let count = 0
    mean.fill(0)
    normalSum.fill(0)
    for (const crossing of edges) {
      if (crossing < 0) continue
      for (let i = 0; i < 3; i++) {
        mean[i] += crossingPoints[3 * crossing + i]
        normalSum[i] += crossingNormals[3 * crossing + i]
      }
      count++
    }
    for (let i = 0; i < 3; i++) mean[i] /= count
    ata.fill(0)
    atb.fill(0)
    let btb = 0
    for (const crossing of edges) {
      if (crossing < 0) continue
      const normal = crossingNormals.subarray(3 * crossing, 3 * crossing + 3)
      let along = 0
      for (let i = 0; i < 3; i++) along += normal[i] * (crossingPoints[3 * crossing + i] - mean[i])
      for (let c = 0; c < 3; c++) {
        for (let r = 0; r < 3; r++) ata[3 * c + r] += normal[r] * normal[c]
        atb[c] += normal[c] * along
      }
      btb += along * along
    }
    pointAt(grid, cell % n, Math.floor(cell / n) % n, Math.floor(cell / (n * n)), low)
    for (let i = 0; i < 3; i++) {
      low[i] -= mean[i]
      high[i] = low[i] + grid.spacing
    }
    // the normal cone: sharp where two crossings' normals part by more than SHARP_COSINE
    let cone = 1
    const listed = edges.filter((c) => c >= 0)
    listed.forEach((i, at) => listed.slice(at + 1).forEach((j) => {
      cone = Math.min(cone, [0, 1, 2].reduce((sum, e) => sum + crossingNormals[3 * i + e] * crossingNormals[3 * j + e], 0))
    }))
    const sharp = cone < SHARP_COSINE
    offset.fill(0)
    if (grid.placement === 'regularised') {
      const weight = Math.max(grid.regularisation, 1e-4) * count
      const regularised = Float64Array.from(ata)
      for (let i = 0; i < 3; i++) regularised[4 * i] += weight
      solveDirect(regularised, atb, offset)
      for (let i = 0; i < 3; i++) offset[i] = Math.min(Math.max(offset[i], low[i]), high[i])
    } else if (grid.placement === 'qef' || grid.placement === 'surface') {
      solveSymmetric(ata, atb, free)
      minimumInBox(ata, atb, btb, low, high, free, offset)
      // A ridge or corner thinner than a cell can stand out of it unsampled: the planes' free minimum is taken there,
      // within the neighbouring cells, when the field finds it nearer the surface than the cell's own minimum by more
      // than a thousandth of a cell.
      const outside = [0, 1, 2].some((i) => free[i] < low[i] || free[i] > high[i])
      const inReach = [0, 1, 2].every((i) => free[i] >= low[i] - grid.spacing && free[i] <= high[i] + grid.spacing)
      if (grid.fieldChecks && outside && inReach && fieldAt(free) < fieldAt(offset) - 1e-3 * grid.spacing) offset.set(free)
    }
    normal.set(normalSum)
    normalize(normal)
    if ((grid.placement === 'projected' || grid.placement === 'surface') && !sharp) {
      // kept only while it stays within the cells around
      onSurface.set(offset)
      for (let step = 0; step < SURFACE_STEPS; step++) {
        grid.normal(mean[0] + onSurface[0], mean[1] + onSurface[1], mean[2] + onSurface[2], 0.05 * grid.spacing, stepNormal)
        const d = sdf(mean[0] + onSurface[0], mean[1] + onSurface[1], mean[2] + onSurface[2])
        for (let i = 0; i < 3; i++) onSurface[i] -= d * stepNormal[i]
      }
      if ([0, 1, 2].every((i) => onSurface[i] >= low[i] - grid.spacing && onSurface[i] <= high[i] + grid.spacing)) {
        offset.set(onSurface)
        normal.set(stepNormal)
      }
    }
    for (let i = 0; i < 3; i++) positions[4 * vertex + i] = mean[i] + offset[i]
    positions[4 * vertex + 3] = 1
    normals.set(normal, 4 * vertex)
    // w marks a sharp edge or corner, where one normal cannot shade both sides
    normals[4 * vertex + 3] = sharp ? 1 : 0
  })
  return { positions, normals }
}

// Each owned crossing joins the vertices of its 4 cells in a quad facing out, split along the diagonal whose midpoint
// the field finds nearer the surface, or else the shorter.
function joinQuads(sdf, grid, crossings, vertexOfCell, positions) {
  const n = grid.points
  const indices = growing(Uint32Array)
  const corner = new Uint32Array(4)
  const around = new Int32Array(12)
  const middle = (a, b, i) => f32(0.5 * f32(positions[4 * a + i] + positions[4 * b + i]))
  const gapOf = (a, b) => Math.abs(sdf(middle(a, b, 0), middle(a, b, 1), middle(a, b, 2)))
  const lengthOf = (a, b) => Math.hypot(...[0, 1, 2].map((i) => positions[4 * a + i] - positions[4 * b + i]))
  crossings.forEach((crossing) => {
    const [x, y, z] = crossingStart(crossing)
    if (!owns(x, y, z, n)) return
    cellsAround(x, y, z, crossingAxis(crossing), around)
    const order = crossingLowInside(crossing) ? [0, 1, 2, 3] : [0, 3, 2, 1]
    for (let k = 0; k < 4; k++) {
      const [cx, cy, cz] = around.subarray(3 * order[k], 3 * order[k] + 3)
      corner[k] = vertexOfCell[cellIndex(n, cx, cy, cz)]
    }
    const [a, b, c, d] = corner
    const split13 = grid.fieldChecks ? gapOf(b, d) < gapOf(a, c) : lengthOf(b, d) < lengthOf(a, c)
    for (const v of split13 ? [a, b, d, b, c, d] : [a, b, c, a, c, d]) indices.push(v)
  })
  return indices.done()
}
