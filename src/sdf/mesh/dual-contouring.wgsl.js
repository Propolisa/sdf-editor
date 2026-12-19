// Dual contouring of a signed distance field on WebGPU, in compute passes with no readback between them.
// The field is any WGSL `fn sdf(p: vec3f) -> f32` and `fn sdfNormal(p: vec3f, h: f32) -> vec3f`, put before it.
// Each pass binds only what it uses (layouts from the shader), so a pass's dispatch arguments are never also bound.
// Indirect dispatches run in rows of DISPATCH_ROW workgroups, past the 65535 a dimension allows; a pass dispatched
// by the same arguments (as one painting the vertices) indexes its workgroups with dispatchedGroup.
// A grid is one tile of a larger one: it owns the crossings at its inner points and reaches one point past them, so
// tiles of one grid make the same vertices on the cells they share and join without seams.
import { QEF } from './qef.wgsl.js'

export const DISPATCH_ROWS = /* wgsl */ `
const DISPATCH_ROW = 256u;
fn dispatchedGroup(group: vec3u) -> u32 { return group.y * DISPATCH_ROW + group.x; }
`

export const DUAL_CONTOURING = /* wgsl */ `
struct Grid {
  origin: vec3f,
  spacing: f32,
  // the larger grid's index of this one's point 0
  first: vec3i,
  points: u32,
  generation: u32,
  lipschitz: f32,
  zeroSteps: u32,
  // whether the field picks each quad's diagonal and checks thin features, where geometry alone would
  fieldChecks: u32,
  // where a cell's vertex goes: one of PLACE_*
  placement: u32,
  // PLACE_REGULARISED's weight of the mass point against the planes, per plane
  regularisation: f32,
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

// blocks counts the live blocks of each level, 0 being bricks
struct Counts {
  vertices: atomic<u32>,
  triangles: atomic<u32>,
  crossings: atomic<u32>,
  unused: u32,
  blocks: array<atomic<u32>, 8>,
}

// a level of blocks being refined: its index and where its list and its children's start in blocks
struct Level {
  level: u32,
  parents: u32,
  children: u32,
}

@group(0) @binding(0) var<uniform> grid: Grid;
@group(0) @binding(1) var<storage, read_write> counts: Counts;
@group(0) @binding(2) var<storage, read_write> scanArgs: DispatchArgs;
@group(0) @binding(3) var<storage, read_write> listArgs: ListArgs;
@group(0) @binding(4) var<storage, read_write> blocks: array<u32>;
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
@group(0) @binding(15) var<storage, read_write> quadrics: array<vec4f>;
// each active cell's 12 edges' crossings, plus one so that zero is none; left zero for the next run
@group(0) @binding(16) var<storage, read_write> cellEdgeCrossings: array<u32>;
@group(0) @binding(17) var<uniform> level: Level;

// Where a cell's vertex goes, fastest first:
// - the crossings' mass point (Schaefer and Warren 2002): smooth, the best triangles, sharp features rounded;
// - that moved onto the surface by Newton steps along the field's normal (Ben-Israel 1966, as Iso-Points, Yifan et
//   al. 2021), smooth cells only;
// - the planes' least squares regularised toward the mass point (Trettner and Kobbelt 2020), by a direct solve,
//   clamped to the cell (Lindstrom 2000): one weight from sharp to smooth;
// - the planes' least squares by truncated SVD about the mass point (Ju et al. 2002), minimised within the cell
//   (Schaefer and Warren's box);
// - that, a smooth vertex then moved onto the surface as the second.
const PLACE_MASS = 0u;
const PLACE_PROJECTED = 1u;
const PLACE_REGULARISED = 2u;
const PLACE_QEF = 3u;
const PLACE_SURFACE = 4u;
// Newton steps onto the surface
const SURFACE_STEPS = 2;
// A cell is sharp where two of its crossings' normals part by more than this cosine (the normal cone of Kobbelt et
// al. 2001, "Feature Sensitive Surface Extraction"): its vertex keeps its planes' corner, and is marked sharp.
const SHARP_COSINE = 0.9;
const BRICK = 4;
const WORKGROUP = 64u;
const AXES = array<vec3i, 3>(vec3i(1, 0, 0), vec3i(0, 1, 0), vec3i(0, 0, 1));

fn pointAt(g: vec3i) -> vec3f { return grid.origin + vec3f(grid.first + g) * grid.spacing; }
fn inGrid(g: vec3i, limit: i32) -> bool { return all(g >= vec3i(0)) && all(g < vec3i(limit)); }
fn owns(g: vec3i) -> bool { return all(g >= vec3i(1)) && all(g < vec3i(i32(grid.points) - 1)); }
fn onBorder(cell: vec3i) -> bool { return any(cell == vec3i(0)) || any(cell == vec3i(i32(grid.points) - 2)); }
fn cellIndex(c: vec3i) -> u32 { let n = i32(grid.points); return u32(c.x + n * (c.y + n * c.z)); }
fn cellAt(i: u32) -> vec3i { let n = grid.points; return vec3i(vec3u(i % n, (i / n) % n, i / (n * n))); }
// bricks of points as crossings' low ends, the last row too: a border cell's far face lies there
fn bricksPerAxis() -> u32 { return (grid.points + u32(BRICK) - 1u) / u32(BRICK); }
fn brickAt(i: u32) -> vec3i { let b = bricksPerAxis(); return vec3i(vec3u(i % b, (i / b) % b, i / (b * b))); }
fn brickIndex(b: vec3i) -> u32 { let n = i32(bricksPerAxis()); return u32(b.x + n * (b.y + n * b.z)); }
fn groupsFor(count: u32) -> u32 { return (count + WORKGROUP - 1u) / WORKGROUP; }
${DISPATCH_ROWS}
${QEF}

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

// Slots in a list for a workgroup, taken with one atomic on the list's count: each invocation adds its own count to
// the workgroup's (zero at its start), lane 0 takes them all, and each gets the list's base plus what the lanes
// before it took.
var<workgroup> taken: array<atomic<u32>, 2>;
var<workgroup> takenBase: array<u32, 2>;

// Each workgroup takes a live block of the level and lists those of its 4x4x4 children the surface can reach: the
// child's centre lies within its half-diagonal of the surface, times the field's Lipschitz bound. The children of
// level 1 are bricks of 4x4x4 cells, listed at level 0 for scanBricks. Exact for a distance field, as a block holding
// surface lies in a parent holding it.
@compute @workgroup_size(4, 4, 4)
fn refineBlocks(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_id) local: vec3u) {
  let parent = dispatchedGroup(group);
  if (parent >= atomicLoad(&counts.blocks[level.level])) { return; }
  let side = 1 << (2u * (level.level - 1u));
  let corner = brickAt(blocks[level.parents + parent]) + vec3i(local) * side;
  if (any(corner >= vec3i(i32(bricksPerAxis())))) { return; }
  let span = f32(side * BRICK) * grid.spacing;
  let centre = pointAt(corner * BRICK) + vec3f(0.5 * span);
  if (abs(sdf(centre)) > 0.5 * sqrt(3.0) * span * grid.lipschitz) { return; }
  let slot = atomicAdd(&counts.blocks[level.level - 1u], 1u);
  blocks[level.children + slot] = brickIndex(corner);
  if (level.level == 1u) {
    atomicMax(&scanArgs.x, min(slot + 1u, DISPATCH_ROW));
    atomicMax(&scanArgs.y, slot / DISPATCH_ROW + 1u);
  }
}

var<workgroup> brickSamples: array<f32, 125>;
var<workgroup> liveBrickCount: u32;
fn brickSample(local: vec3i) -> f32 { return brickSamples[local.x + 5 * (local.y + 5 * local.z)]; }

// The first crossing to claim a cell in this run wins it; the generation mark spares clearing marks between runs.
fn claimCell(c: vec3i) -> bool {
  return inGrid(c, i32(grid.points) - 1) && atomicMax(&cellGeneration[cellIndex(c)], grid.generation) != grid.generation;
}

// Each live brick's 5x5x5 samples are taken once into the workgroup; each invocation lists the crossings on its
// point's 3 edges, and the cells its owned crossings claim first.
@compute @workgroup_size(4, 4, 4)
fn scanBricks(
  @builtin(workgroup_id) brick: vec3u,
  @builtin(local_invocation_id) local: vec3u,
  @builtin(local_invocation_index) lane: u32,
) {
  if (lane == 0u) { liveBrickCount = atomicLoad(&counts.blocks[0]); }
  let live = dispatchedGroup(brick);
  if (live >= workgroupUniformLoad(&liveBrickCount)) { return; }
  let origin = brickAt(blocks[live]) * BRICK;
  let n = i32(grid.points);
  for (var t = lane; t < 125u; t += 64u) {
    let g = origin + vec3i(vec3u(t % 5u, (t / 5u) % 5u, t / 25u));
    brickSamples[t] = select(1e30, sdf(pointAt(g)), inGrid(g, n));
  }
  workgroupBarrier();

  let here = vec3i(local);
  let g = origin + here;
  let d = brickSample(here);
  var found = array<i32, 3>(-1, -1, -1);
  var crossingCount = 0u;
  var claimed: array<u32, 12>;
  var claimCount = 0u;
  for (var axis = 0; axis < 3; axis++) {
    let next = brickSample(here + AXES[axis]);
    if (!inGrid(g + AXES[axis], n) || (d < 0.0) == (next < 0.0)) { continue; }
    found[crossingCount] = axis;
    crossingCount++;
    if (!owns(g)) { continue; }
    let around = cellsAround(g, axis);
    for (var k = 0; k < 4; k++) {
      if (claimCell(around[k])) { claimed[claimCount] = cellIndex(around[k]); claimCount++; }
    }
  }
  let crossingAt = atomicAdd(&taken[0], crossingCount);
  let claimAt = atomicAdd(&taken[1], claimCount);
  workgroupBarrier();
  if (lane == 0u) {
    let crossingTotal = atomicLoad(&taken[0]);
    let claimTotal = atomicLoad(&taken[1]);
    takenBase[0] = atomicAdd(&counts.crossings, crossingTotal);
    takenBase[1] = atomicAdd(&counts.vertices, claimTotal);
    let crossingEnd = takenBase[0] + crossingTotal;
    let claimEnd = takenBase[1] + claimTotal;
    atomicMax(&listArgs.crossings.x, min(groupsFor(crossingEnd), DISPATCH_ROW));
    atomicMax(&listArgs.crossings.y, (crossingEnd + WORKGROUP * DISPATCH_ROW - 1u) / (WORKGROUP * DISPATCH_ROW));
    atomicMax(&listArgs.cells.x, min(groupsFor(claimEnd), DISPATCH_ROW));
    atomicMax(&listArgs.cells.y, (claimEnd + WORKGROUP * DISPATCH_ROW - 1u) / (WORKGROUP * DISPATCH_ROW));
  }
  let crossingSlot = workgroupUniformLoad(&takenBase[0]) + crossingAt;
  let claimSlot = workgroupUniformLoad(&takenBase[1]) + claimAt;
  for (var k = 0u; k < crossingCount; k++) {
    let axis = found[k];
    let next = brickSample(here + AXES[axis]);
    crossings[crossingSlot + k] = packCrossing(g, axis, d < 0.0);
    crossingSamples[crossingSlot + k] = vec2f(d, next);
  }
  for (var k = 0u; k < claimCount; k++) {
    activeCells[claimSlot + k] = claimed[k];
    vertexOfCell[claimed[k]] = claimSlot + k;
  }
}

// The zero of the field between a and b, whose samples differ in sign: bisected, then interpolated in the last step.
// It stays on the grid edge, where a step along the normal near a sharp edge would land on the field's rounded side.
fn zeroBetween(a: vec3f, b: vec3f, samples: vec2f) -> vec3f {
  var low = vec2f(0.0, samples.x);
  var high = vec2f(1.0, samples.y);
  for (var step = 0u; step < grid.zeroSteps; step++) {
    let middle = 0.5 * (low.x + high.x);
    let d = sdf(mix(a, b, middle));
    if ((d < 0.0) == (low.y < 0.0)) { low = vec2f(middle, d); } else { high = vec2f(middle, d); }
  }
  return mix(a, b, low.x + (high.x - low.x) * low.y / (low.y - high.y));
}

// Each crossing's point is the field's zero on its edge, its normal the field's there, listed with the cells around
// it that are active.
@compute @workgroup_size(64)
fn placeCrossings(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.crossings)) { return; }
  let crossing = crossings[index];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  let p = zeroBetween(pointAt(g), pointAt(g + AXES[axis]), crossingSamples[index]);
  crossingPoints[index] = vec4f(p, 0.0);
  crossingNormals[index] = vec4f(sdfNormal(p, 0.05 * grid.spacing), 0.0);
  let around = cellsAround(g, axis);
  for (var k = 0; k < 4; k++) {
    if (!inGrid(around[k], i32(grid.points) - 1)) { continue; }
    let i = cellIndex(around[k]);
    if (atomicLoad(&cellGeneration[i]) != grid.generation) { continue; }
    cellEdgeCrossings[12u * vertexOfCell[i] + cellEdge(axis, g - around[k])] = index + 1u;
  }
}

// A cell's vertex minimises the squared distance to the tangent planes at its edges' crossings, within the cell.
// Its quadric is kept about it for simplification, locked on the grid's border, which tiles share.
@compute @workgroup_size(64)
fn placeVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  if (index >= atomicLoad(&counts.vertices)) { return; }
  let cell = cellAt(activeCells[index]);
  var points: array<vec3f, 12>;
  var planeNormals: array<vec3f, 12>;
  var count = 0;
  var mean = vec3f(0.0);
  var normalSum = vec3f(0.0);
  for (var edge = 0u; edge < 12u; edge++) {
    let listed = cellEdgeCrossings[12u * index + edge];
    if (listed == 0u) { continue; }
    cellEdgeCrossings[12u * index + edge] = 0u;
    let p = crossingPoints[listed - 1u].xyz;
    let normal = crossingNormals[listed - 1u].xyz;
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
  var cone = 1.0;
  for (var i = 0; i < count; i++) {
    for (var j = i + 1; j < count; j++) { cone = min(cone, dot(planeNormals[i], planeNormals[j])); }
  }
  let sharp = cone < SHARP_COSINE;
  var offset = vec3f(0.0);
  if (grid.placement == PLACE_REGULARISED) {
    let weight = max(grid.regularisation, 1e-4) * f32(count);
    offset = clamp(solveRegularised(ata, atb, weight), low, high);
  } else if (grid.placement >= PLACE_QEF) {
    let free = solveSymmetric(ata, atb).x;
    offset = minimumInBox(ata, atb, btb, low, high, free);
    // A ridge or corner thinner than a cell can stand out of it unsampled: the planes' free minimum is taken there,
    // within the neighbouring cells, when the field finds it nearer the surface than the cell's own minimum by more
    // than a thousandth of a cell.
    let reach = vec3f(grid.spacing);
    let outside = any(free < low) || any(free > high);
    if (grid.fieldChecks != 0u && outside && all(free >= low - reach) && all(free <= high + reach)) {
      if (abs(sdf(mean + free)) < abs(sdf(mean + offset)) - 1e-3 * grid.spacing) { offset = free; }
    }
  }
  var normal = normalize(normalSum);
  if ((grid.placement == PLACE_PROJECTED || grid.placement == PLACE_SURFACE) && !sharp) {
    // kept only while it stays within the cells around
    var onSurface = offset;
    var stepNormal = normal;
    for (var step = 0; step < SURFACE_STEPS; step++) {
      stepNormal = sdfNormal(mean + onSurface, 0.05 * grid.spacing);
      onSurface -= sdf(mean + onSurface) * stepNormal;
    }
    if (all(onSurface >= low - vec3f(grid.spacing)) && all(onSurface <= high + vec3f(grid.spacing))) {
      offset = onSurface;
      normal = stepNormal;
    }
  }
  positions[index] = vec4f(mean + offset, 1.0);
  // w marks a sharp edge or corner, where one normal cannot shade both sides
  normals[index] = vec4f(normal, select(0.0, 1.0, sharp));
  let quadric = movedBy(Quadric(ata, atb, btb, f32(count), onBorder(cell)), offset);
  let parts = quadricParts(quadric);
  for (var k = 0u; k < 3u; k++) { quadrics[3u * index + k] = parts[k]; }
}

// Each owned crossing joins the vertices of its 4 cells in a quad facing out, split along the diagonal whose
// midpoint the field finds nearer the surface, or else the shorter.
@compute @workgroup_size(64)
fn joinQuads(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let index = dispatchedGroup(group) * WORKGROUP + lane;
  let crossing = crossings[min(index, arrayLength(&crossings) - 1u)];
  let g = crossingStart(crossing);
  let axis = crossingAxis(crossing);
  let joins = index < atomicLoad(&counts.crossings) && owns(g);
  var triangles: array<u32, 6>;
  if (joins) {
    var cells = cellsAround(g, axis);
    if (!crossingLowInside(crossing)) { cells = array<vec3i, 4>(cells[0], cells[3], cells[2], cells[1]); }
    var corner: array<vec3f, 4>;
    var vertex: array<u32, 4>;
    for (var k = 0; k < 4; k++) {
      vertex[k] = vertexOfCell[cellIndex(cells[k])];
      corner[k] = positions[vertex[k]].xyz;
    }
    var split13: bool;
    if (grid.fieldChecks != 0u) {
      split13 = abs(sdf(0.5 * (corner[1] + corner[3]))) < abs(sdf(0.5 * (corner[0] + corner[2])));
    } else {
      split13 = distance(corner[1], corner[3]) < distance(corner[0], corner[2]);
    }
    triangles = array<u32, 6>(vertex[0], vertex[1], vertex[2], vertex[0], vertex[2], vertex[3]);
    if (split13) { triangles = array<u32, 6>(vertex[0], vertex[1], vertex[3], vertex[1], vertex[2], vertex[3]); }
  }
  let at = atomicAdd(&taken[0], select(0u, 6u, joins));
  workgroupBarrier();
  if (lane == 0u) { takenBase[0] = 3u * atomicAdd(&counts.triangles, atomicLoad(&taken[0]) / 3u); }
  let base = workgroupUniformLoad(&takenBase[0]) + at;
  if (joins) { for (var j = 0u; j < 6u; j++) { indices[base + j] = triangles[j]; } }
}
`
