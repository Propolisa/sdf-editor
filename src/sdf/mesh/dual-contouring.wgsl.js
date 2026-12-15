// Dual contouring of a signed distance field on WebGPU, in five compute passes with no readback between them.
// The field is sampled once a grid point, a crossing's surface point once a crossing.
// The field is any WGSL `fn sdf(p: vec3f) -> f32` and `fn sdfNormal(p: vec3f, h: f32) -> vec3f`, put before it.
// Each pass binds only what it uses (layouts from the shader), so a pass's dispatch arguments are never also bound.
// Indirect dispatches run in rows of DISPATCH_ROW workgroups, past the 65535 a dimension allows; a pass dispatched
// by the same arguments (as one painting the vertices) indexes its workgroups with dispatchedGroup.
export const DISPATCH_ROWS = /* wgsl */ `
const DISPATCH_ROW = 256u;
fn dispatchedGroup(group: vec3u) -> u32 { return group.y * DISPATCH_ROW + group.x; }
`

export const DUAL_CONTOURING = /* wgsl */ `
struct Grid {
  origin: vec3f,
  spacing: f32,
  points: u32,
  generation: u32,
  lipschitz: f32,
}

struct DispatchArgs {
  x: atomic<u32>,
  y: atomic<u32>,
  z: u32,
}

// Dispatches over the crossings and over the active cells: one buffer, as no pass both binds it and dispatches by it.
struct ListArgs {
  crossings: DispatchArgs,
  cells: DispatchArgs,
}

struct Counts {
  liveBricks: atomic<u32>,
  crossings: atomic<u32>,
  activeCells: atomic<u32>,
}

@group(0) @binding(0) var<uniform> grid: Grid;
@group(0) @binding(1) var<storage, read_write> counts: Counts;
@group(0) @binding(2) var<storage, read_write> scanArgs: DispatchArgs;
@group(0) @binding(3) var<storage, read_write> listArgs: ListArgs;
@group(0) @binding(4) var<storage, read_write> liveBricks: array<u32>;
@group(0) @binding(5) var<storage, read_write> cellGeneration: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> vertexOfCell: array<u32>;
@group(0) @binding(7) var<storage, read_write> activeCells: array<u32>;
@group(0) @binding(8) var<storage, read_write> crossings: array<u32>;
@group(0) @binding(9) var<storage, read_write> positions: array<vec4f>;
@group(0) @binding(10) var<storage, read_write> normals: array<vec4f>;
@group(0) @binding(11) var<storage, read_write> indices: array<u32>;
@group(0) @binding(12) var<storage, read_write> crossingSamples: array<vec2f>;
@group(0) @binding(13) var<storage, read_write> crossingPoints: array<vec4f>;
@group(0) @binding(14) var<storage, read_write> crossingNormals: array<vec4f>;
@group(0) @binding(15) var<storage, read_write> cellEdgeMasks: array<atomic<u32>>;
@group(0) @binding(16) var<storage, read_write> cellEdgeCrossings: array<u32>;

const BRICK = 4;
const WORKGROUP = 64u;
const ZERO_STEPS = 4;
const AXES = array<vec3i, 3>(vec3i(1, 0, 0), vec3i(0, 1, 0), vec3i(0, 0, 1));

fn pointAt(g: vec3i) -> vec3f { return grid.origin + vec3f(g) * grid.spacing; }
fn inGrid(g: vec3i, limit: i32) -> bool { return all(g >= vec3i(0)) && all(g < vec3i(limit)); }
fn cellIndex(c: vec3i) -> u32 { let n = i32(grid.points); return u32(c.x + n * (c.y + n * c.z)); }
fn cellAt(i: u32) -> vec3i { let n = grid.points; return vec3i(vec3u(i % n, (i / n) % n, i / (n * n))); }
fn bricksPerAxis() -> u32 { return (grid.points + u32(BRICK) - 2u) / u32(BRICK); }
fn brickAt(i: u32) -> vec3i { let b = bricksPerAxis(); return vec3i(vec3u(i % b, (i / b) % b, i / (b * b))); }
fn groupsFor(count: u32) -> u32 { return (count + WORKGROUP - 1u) / WORKGROUP; }
${DISPATCH_ROWS}

// A crossing is a grid edge whose ends differ in sign: its low end, its axis, and whether that end is inside.
fn packCrossing(g: vec3i, axis: i32, lowInside: bool) -> u32 {
  return u32(g.x) | (u32(g.y) << 9u) | (u32(g.z) << 18u) | (u32(axis) << 27u) | (select(0u, 1u, lowInside) << 29u);
}
fn crossingStart(packed: u32) -> vec3i {
  return vec3i(vec3u(packed & 511u, (packed >> 9u) & 511u, (packed >> 18u) & 511u));
}
fn crossingAxis(packed: u32) -> i32 { return i32((packed >> 27u) & 3u); }
fn crossingLowInside(packed: u32) -> bool { return (packed >> 29u) == 1u; }

// The 4 cells around a crossing, in order around its axis.
fn cellsAround(g: vec3i, axis: i32) -> array<vec3i, 4> {
  let u = AXES[(axis + 1) % 3];
  let v = AXES[(axis + 2) % 3];
  return array<vec3i, 4>(g, g - u, g - u - v, g - v);
}

// A cell's 12 edges, numbered by axis and then by the corner they start from.
fn cellEdge(axis: i32, start: vec3i) -> u32 {
  let across = select(select(start.xy, start.xz, axis == 1), start.yz, axis == 0);
  return u32(4 * axis + across.x + 2 * across.y);
}

// A brick of 4x4x4 cells holds surface only if its centre is within its half-diagonal of it, times the field's
// Lipschitz bound: exact for a distance field.
@compute @workgroup_size(64)
fn findLiveBricks(@builtin(global_invocation_id) id: vec3u) {
  let b = bricksPerAxis();
  if (id.x >= b * b * b) { return; }
  let halfDiagonal = 0.5 * sqrt(3.0) * f32(BRICK) * grid.spacing;
  let centre = pointAt(brickAt(id.x) * BRICK) + vec3f(0.5 * f32(BRICK) * grid.spacing);
  if (abs(sdf(centre)) <= halfDiagonal * grid.lipschitz) {
    let slot = atomicAdd(&counts.liveBricks, 1u);
    liveBricks[slot] = id.x;
    atomicMax(&scanArgs.x, min(slot + 1u, DISPATCH_ROW));
    atomicMax(&scanArgs.y, slot / DISPATCH_ROW + 1u);
  }
}

var<workgroup> brickSamples: array<f32, 125>;
var<workgroup> liveBrickCount: u32;
fn brickSample(local: vec3i) -> f32 { return brickSamples[local.x + 5 * (local.y + 5 * local.z)]; }

// The first crossing to claim a cell in this run lists it; the generation mark spares clearing marks between runs.
fn claimCell(c: vec3i) {
  if (!inGrid(c, i32(grid.points) - 1)) { return; }
  let i = cellIndex(c);
  if (atomicMax(&cellGeneration[i], grid.generation) == grid.generation) { return; }
  let slot = atomicAdd(&counts.activeCells, 1u);
  activeCells[slot] = i;
  vertexOfCell[i] = slot;
  atomicMax(&listArgs.cells.x, min(groupsFor(slot + 1u), DISPATCH_ROW));
  atomicMax(&listArgs.cells.y, slot / (WORKGROUP * DISPATCH_ROW) + 1u);
}

@compute @workgroup_size(4, 4, 4)
fn scanBricks(
  @builtin(workgroup_id) brick: vec3u,
  @builtin(local_invocation_id) local: vec3u,
  @builtin(local_invocation_index) lane: u32,
) {
  if (lane == 0u) { liveBrickCount = atomicLoad(&counts.liveBricks); }
  let live = dispatchedGroup(brick);
  if (live >= workgroupUniformLoad(&liveBrickCount)) { return; }
  let origin = brickAt(liveBricks[live]) * BRICK;
  let n = i32(grid.points);
  for (var t = lane; t < 125u; t += 64u) {
    let g = origin + vec3i(vec3u(t % 5u, (t / 5u) % 5u, t / 25u));
    brickSamples[t] = select(1e30, sdf(pointAt(g)), inGrid(g, n));
  }
  workgroupBarrier();

  let here = vec3i(local);
  let g = origin + here;
  let d = brickSample(here);
  for (var axis = 0; axis < 3; axis++) {
    let next = brickSample(here + AXES[axis]);
    if (!inGrid(g + AXES[axis], n) || (d < 0.0) == (next < 0.0)) { continue; }
    let slot = atomicAdd(&counts.crossings, 1u);
    crossings[slot] = packCrossing(g, axis, d < 0.0);
    crossingSamples[slot] = vec2f(d, next);
    atomicMax(&listArgs.crossings.x, min(groupsFor(slot + 1u), DISPATCH_ROW));
    atomicMax(&listArgs.crossings.y, slot / (WORKGROUP * DISPATCH_ROW) + 1u);
    for (var k = 0; k < 4; k++) { claimCell(cellsAround(g, axis)[k]); }
  }
}

// The least-squares solution of the symmetric system a x = b, by Jacobi rotations; directions the planes barely
// constrain (singular values under a tenth of the largest, so eigenvalues under a hundredth) are left at zero, so the
// solution stays near the mean. Two directions kept are an edge, three a corner.
struct LeastSquares {
  x: vec3f,
  kept: u32,
}

fn solveSymmetric(a: mat3x3f, b: vec3f) -> LeastSquares {
  var d = a;
  var basis = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
  let pairs = array<vec2i, 3>(vec2i(0, 1), vec2i(0, 2), vec2i(1, 2));
  for (var sweep = 0; sweep < 4; sweep++) {
    for (var k = 0; k < 3; k++) {
      let p = pairs[k].x;
      let q = pairs[k].y;
      if (abs(d[p][q]) < 1e-12) { continue; }
      let angle = 0.5 * atan2(2.0 * d[p][q], d[q][q] - d[p][p]);
      var rotation = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
      rotation[p][p] = cos(angle);
      rotation[q][q] = cos(angle);
      rotation[q][p] = sin(angle);
      rotation[p][q] = -sin(angle);
      d = transpose(rotation) * d * rotation;
      basis = basis * rotation;
    }
  }
  let largest = max(abs(d[0][0]), max(abs(d[1][1]), abs(d[2][2])));
  let projected = transpose(basis) * b;
  var x = vec3f(0.0);
  var kept = 0u;
  for (var k = 0; k < 3; k++) {
    if (abs(d[k][k]) > 0.01 * largest) {
      x += basis[k] * (projected[k] / d[k][k]);
      kept++;
    }
  }
  return LeastSquares(x, kept);
}

// The least-squares solution with each axis whose held is 1 held at its value in at, the others free.
fn solveHolding(a: mat3x3f, b: vec3f, held: vec3f, at: vec3f) -> vec3f {
  let free = vec3f(1.0) - held;
  let freeOnly = mat3x3f(a[0] * free * free.x, a[1] * free * free.y, a[2] * free * free.z);
  return solveSymmetric(freeOnly, (b - a * (at * held)) * free).x * free + at * held;
}

// The summed squared distances of x from the planes, with x taken from the planes' mean as a, b and c are.
fn quadricError(a: mat3x3f, b: vec3f, c: f32, x: vec3f) -> f32 { return dot(x, a * x) - 2.0 * dot(b, x) + c; }

// The quadric's minimum over the box from low to high: its free minimum if that lies inside, else the least error
// over the box's faces, edges and corners (Schaefer and Warren, "Dual Contouring: The Secret Sauce").
// Errors within a thousandth of the box's side squared count as equal, and the one nearer the mean is taken, as the
// free solution is the nearest of its equals.
fn minimumInBox(a: mat3x3f, b: vec3f, c: f32, low: vec3f, high: vec3f, free: vec3f) -> vec3f {
  var best = free;
  if (all(best >= low) && all(best <= high)) { return best; }
  let sameError = 1e-3 * (high.x - low.x) * (high.x - low.x);
  var bestError = 3.4e38;
  // each axis free (0), held at low (1) or held at high (2)
  for (var holding = 1; holding < 27; holding++) {
    let digits = vec3i(holding % 3, (holding / 3) % 3, holding / 9);
    let held = select(vec3f(0.0), vec3f(1.0), digits != vec3i(0));
    let x = clamp(solveHolding(a, b, held, select(low, high, digits == vec3i(2))), low, high);
    let error = quadricError(a, b, c, x);
    if (error < bestError - sameError || (error < bestError + sameError && dot(x, x) < dot(best, best))) {
      best = x;
      bestError = min(error, bestError);
    }
  }
  return best;
}

// The zero of the field between a and b, whose samples differ in sign: bisected, then interpolated in the last step.
// It stays on the grid edge, where a step along the normal near a sharp edge would land on the field's rounded side.
fn zeroBetween(a: vec3f, b: vec3f, samples: vec2f) -> vec3f {
  var low = vec2f(0.0, samples.x);
  var high = vec2f(1.0, samples.y);
  for (var step = 0; step < ZERO_STEPS; step++) {
    let middle = 0.5 * (low.x + high.x);
    let d = sdf(mix(a, b, middle));
    if ((d < 0.0) == (low.y < 0.0)) { low = vec2f(middle, d); } else { high = vec2f(middle, d); }
  }
  return mix(a, b, low.x + (high.x - low.x) * low.y / (low.y - high.y));
}

// Each crossing's point is the field's zero on its edge, its normal the field's there, listed with its 4 cells.
@compute @workgroup_size(64)
fn placeCrossings(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.crossings)) { return; }
  let crossing = crossings[index];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  let p = zeroBetween(pointAt(g), pointAt(g + AXES[axis]), crossingSamples[index]);
  let normal = sdfNormal(p, 0.05 * grid.spacing);
  crossingPoints[index] = vec4f(p, 0.0);
  crossingNormals[index] = vec4f(normal, 0.0);
  let around = cellsAround(g, axis);
  for (var k = 0; k < 4; k++) {
    if (!inGrid(around[k], i32(grid.points) - 1)) { continue; }
    let cell = vertexOfCell[cellIndex(around[k])];
    let edge = cellEdge(axis, g - around[k]);
    cellEdgeCrossings[12u * cell + edge] = index;
    atomicOr(&cellEdgeMasks[cell], 1u << edge);
  }
}

// A cell's vertex minimises the squared distance to the tangent planes at its edges' crossings, within the cell.
@compute @workgroup_size(64)
fn placeVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.activeCells)) { return; }
  let cell = cellAt(activeCells[index]);
  // masks are left clear for the next run
  let edges = atomicExchange(&cellEdgeMasks[index], 0u);
  var points: array<vec3f, 12>;
  var planeNormals: array<vec3f, 12>;
  var count = 0;
  var mean = vec3f(0.0);
  var normalSum = vec3f(0.0);
  for (var edge = 0u; edge < 12u; edge++) {
    if ((edges & (1u << edge)) == 0u) { continue; }
    let crossing = cellEdgeCrossings[12u * index + edge];
    let p = crossingPoints[crossing].xyz;
    let normal = crossingNormals[crossing].xyz;
    points[count] = p;
    planeNormals[count] = normal;
    mean += p;
    normalSum += normal;
    count++;
  }
  mean /= f32(count);
  var ata = mat3x3f(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  var atb = vec3f(0.0);
  var btb = 0.0;
  for (var k = 0; k < count; k++) {
    let n = planeNormals[k];
    let along = dot(n, points[k] - mean);
    ata += mat3x3f(n * n.x, n * n.y, n * n.z);
    atb += n * along;
    btb += along * along;
  }
  let low = pointAt(cell) - mean;
  let high = low + vec3f(grid.spacing);
  let solved = solveSymmetric(ata, atb);
  let free = solved.x;
  var vertex = mean + minimumInBox(ata, atb, btb, low, high, free);
  // A ridge or corner thinner than a cell can stand out of it unsampled: the planes' free minimum is taken there,
  // within the neighbouring cells, when the field finds it nearer the surface than the cell's own minimum by more
  // than a thousandth of a cell.
  let reach = vec3f(grid.spacing);
  let outside = any(free < low) || any(free > high);
  let nearer = abs(sdf(mean + free)) < abs(sdf(vertex)) - 1e-3 * grid.spacing;
  if (outside && all(free >= low - reach) && all(free <= high + reach) && nearer) {
    vertex = mean + free;
  }
  positions[index] = vec4f(vertex, 1.0);
  // w marks a sharp edge or corner, where one normal cannot shade both sides
  normals[index] = vec4f(normalize(normalSum), select(0.0, 1.0, solved.kept >= 2u));
}

// Each crossing joins the vertices of its 4 cells in a quad facing out, split along the diagonal whose midpoint
// lies nearer the surface.
@compute @workgroup_size(64)
fn joinQuads(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.crossings)) { return; }
  let crossing = crossings[index];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  var cells = cellsAround(g, axis);
  if (!crossingLowInside(crossing)) { cells = array<vec3i, 4>(cells[0], cells[3], cells[2], cells[1]); }

  var corner: array<u32, 4>;
  for (var k = 0; k < 4; k++) {
    if (!inGrid(cells[k], i32(grid.points) - 1)) {
      for (var j = 0u; j < 6u; j++) { indices[6u * index + j] = 0u; }
      return;
    }
    corner[k] = vertexOfCell[cellIndex(cells[k])];
  }
  let gap02 = abs(sdf(0.5 * (positions[corner[0]].xyz + positions[corner[2]].xyz)));
  let gap13 = abs(sdf(0.5 * (positions[corner[1]].xyz + positions[corner[3]].xyz)));
  var triangles = array<u32, 6>(corner[0], corner[1], corner[2], corner[0], corner[2], corner[3]);
  if (gap13 < gap02) {
    triangles = array<u32, 6>(corner[0], corner[1], corner[3], corner[1], corner[2], corner[3]);
  }
  for (var j = 0u; j < 6u; j++) { indices[6u * index + j] = triangles[j]; }
}
`
