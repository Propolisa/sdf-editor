// Mesh simplification on WebGPU by parallel edge collapse with Garland and Heckbert's quadric error metric (1997).
// Each round takes the cheapest half of the edges left, or of the collapses still wanted to reach a target count,
// by a histogram of their errors, and up to half again past them, as meshoptimizer's passes do; of those, an edge collapses where its key is the least over both its ends'
// rings' triangles, which locks them, as PaMO does (Wu et al. 2025, arXiv 2509.05595). The cheapest edge always wins, so a
// round always makes progress, and collapses never share a triangle. A collapse is vetoed if it would fold a
// triangle, thin one, or pinch the surface (the link condition), and its edge then waits until an end changes.
// Each vertex carries its quadric about itself. Locked vertices never move, so tiles keep their shared borders.
import { QEF } from './qef.wgsl.js'
import { DISPATCH_ROWS } from './dual-contouring.wgsl.js'

export const SIMPLIFY = /* wgsl */ `
${QEF}
${DISPATCH_ROWS}

struct Params {
  // the mean squared error a collapse may reach
  tolerance2: f32,
  // the least cosine between a triangle's normal before and after a collapse
  minCosine: f32,
  // the bits of a lock key holding the edge's index: the rest hold its error's bin
  idBits: u32,
  // one edge in 2^sampleBits is counted in the histogram, enough to find its middle without crowding its atomics
  sampleBits: u32,
  // the triangles to stop at, or 0 to stop only at the tolerance
  stopAt: u32,
}

@group(0) @binding(0) var<uniform> params: Params;
// [vertices, triangles] of the mesh
@group(0) @binding(1) var<storage, read_write> counts: array<atomic<u32>, 2>;
// dispatches over the triangles, then over the vertices
@group(0) @binding(2) var<storage, read_write> args: array<u32, 6>;
@group(0) @binding(3) var<storage, read_write> positions: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> normals: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> indices: array<u32>;
@group(0) @binding(6) var<storage, read_write> quadrics: array<vec4f>;
// each vertex's votes, as atomics where invocations meet at one, else plainly, as an atomic load is a full
// read-modify-write on some backends; an entry point uses one view
@group(0) @binding(7) var<storage, read_write> votes: array<atomic<u32>>;
@group(0) @binding(7) var<storage, read_write> plainVotes: array<u32>;
// a collapse's point, kept by its lower vertex
@group(0) @binding(8) var<storage, read_write> targets: array<vec4f>;
// each vertex's survivor: itself while it lives; after compaction, its new index
@group(0) @binding(9) var<storage, read_write> remap: array<u32>;
@group(0) @binding(10) var<storage, read_write> edgeKeys: array<u32>;
@group(0) @binding(11) var<storage, read_write> outPositions: array<vec4f>;
@group(0) @binding(12) var<storage, read_write> outNormals: array<vec4f>;
@group(0) @binding(13) var<storage, read_write> outIndices: array<u32>;
@group(0) @binding(14) var<storage, read_write> outCounts: array<atomic<u32>, 2>;
// a chosen collapse's upper end's neighbours, listed by its lower end
@group(0) @binding(15) var<storage, read_write> links: array<u32>;
// how many edges fall in each bin of error this round, then the bin past the round's last allowed (0: none), then
// the collapses made since the triangles were last counted
@group(0) @binding(16) var<storage, read_write> histogram: array<atomic<u32>, BINS + 2u>;
const ALLOWED = BINS;
const COLLAPSED = BINS + 1u;

const WORKGROUP = 64u;
const NONE = 0xffffffffu;
// how strongly a collapse's point is pulled toward its edge's middle, a share of its planes: where they leave it free
// (a flat or a ridge) it stays there
const PULL = 1e-3;
// a collapse may not leave a triangle less compact than this (4 sqrt 3 area over its sides squared: 1 equilateral),
// unless it was already
const LEAST_COMPACTNESS = 0.15;
// the error's bins, by its float's bits: 128 an octave over the 32 octaves below the tolerance
const BINS = 4096u;
const BIN_BITS = 12u;
const OCTAVE_BINS = 128;
// a round allows edges up to 1.5 times the error of its cheapest half (log2 1.5 octaves past)
const PAST_HALF = 75u;
// each vertex's votes in a round: the least lock key of its edges, whether that edge lost the lock, whether a
// triangle around it is changed by a chosen collapse, its mate in a chosen collapse, and kept by a collapse's lower end: its veto, how many of the upper end's
// neighbours it listed, and the least and greatest vertex opposite the collapsing edge
const VOTES = 8u;
// and, kept across rounds until the vertex moves, the last two partners whose collapse with it was vetoed, so it
// turns to its next cheapest edge instead of choosing a vetoed one again
const BANNED = 8u;
// and whether the vertex moved, merged or changed its bans since its edges were last ranked
const CHANGED = 10u;
const SLOTS = 11u;
const OFFER = 0u;
const LOST = 1u;
const TAKEN = 2u;
const MATE = 3u;
const VETO = 4u;
const LINKED = 5u;
const OPPOSITE_LOW = 6u;
const OPPOSITE_HIGH = 7u;
// the most neighbours listed for a collapse (each twice, from its two triangles): more vetoes it
const LINKS = 24u;

fn vote(v: u32, slot: u32) -> u32 { return SLOTS * v + slot; }
fn banned(a: u32, b: u32) -> bool {
  return voteOf(a, BANNED) == b || voteOf(a, BANNED + 1u) == b || voteOf(b, BANNED) == a || voteOf(b, BANNED + 1u) == a;
}
fn ban(v: u32, partner: u32) {
  setVote(v, BANNED + 1u, voteOf(v, BANNED));
  setVote(v, BANNED, partner);
}
fn unban(v: u32) {
  setVote(v, BANNED, NONE);
  setVote(v, BANNED + 1u, NONE);
}
fn voteOf(v: u32, slot: u32) -> u32 { return plainVotes[vote(v, slot)]; }
fn setVote(v: u32, slot: u32, value: u32) { plainVotes[vote(v, slot)] = value; }
fn sharedOf(v: u32, slot: u32) -> u32 { return atomicLoad(&votes[vote(v, slot)]); }
fn vetoShared(pair: u32) { atomicStore(&votes[vote(pair, VETO)], 1u); }
fn groupsFor(count: u32) -> u32 { return (count + WORKGROUP - 1u) / WORKGROUP; }
fn quadricAt(v: u32) -> Quadric { return quadricOf(quadrics[3u * v], quadrics[3u * v + 1u], quadrics[3u * v + 2u]); }
fn triangleAt(t: u32) -> vec3u { return vec3u(indices[3u * t], indices[3u * t + 1u], indices[3u * t + 2u]); }
fn degenerate(t: vec3u) -> bool { return t.x == t.y || t.y == t.z || t.z == t.x; }
fn compactness(a: vec3f, b: vec3f, c: vec3f) -> f32 {
  let sides = dot(b - a, b - a) + dot(c - b, c - b) + dot(a - c, a - c);
  return 2.0 * sqrt(3.0) * length(cross(b - a, c - a)) / max(sides, 1e-30);
}
fn veto(pair: u32) { setVote(pair, VETO, 1u); }
fn binOf(rank: u32) -> u32 {
  let low = bitcast<i32>(params.tolerance2) - (32 << 23u);
  return u32(clamp((bitcast<i32>(rank) - low) >> (28u - BIN_BITS), 0, i32(BINS) - 1));
}
fn mixed(x: u32) -> u32 {
  var h = x * 0x9e3779b1u;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  return h;
}
// an edge, by the triangle corner it starts at, is taken from its lower vertex to its higher once
fn canonical(triangle: vec3u, k: u32) -> bool { return triangle[k] < triangle[(k + 1u) % 3u]; }

struct Collapse {
  at: vec3f,
  // its rank: its mean squared error's bits, NONE where not allowed
  rank: u32,
}

// An edge collapses into the point minimising its ends' summed quadrics, pulled gently toward its middle, where
// that lies within the cube about its middle as wide as the edge is long, or else the best of that point clamped to
// the cube, the edge's ends and its middle (Garland and Heckbert's fallback). It ranks by its error alone: a share of
// the edge's length added to it spent detail on even triangles. None where an end is locked or the error is past
// the tolerance.
fn collapseOf(one: u32, other: u32) -> Collapse {
  let a = min(one, other);
  let b = max(one, other);
  let pa = positions[a].xyz;
  let pb = positions[b].xyz;
  let middle = 0.5 * (pa + pb);
  let qa = movedBy(quadricAt(a), middle - pa);
  let qb = movedBy(quadricAt(b), middle - pb);
  let qa2 = qa.a + qb.a;
  let qb2 = qa.b + qb.b;
  let qc2 = qa.c + qb.c;
  let half = vec3f(0.5 * distance(pa, pb));
  let free = solveRegularised(qa2, qb2, PULL * (qa.planes + qb.planes));
  var x = free;
  var least = quadricError(qa2, qb2, qc2, free);
  if (any(abs(free) > half)) {
    let candidates = array<vec3f, 4>(clamp(free, -half, half), pa - middle, pb - middle, vec3f(0.0));
    least = 3.4e38;
    for (var i = 0; i < 4; i++) {
      let error = quadricError(qa2, qb2, qc2, candidates[i]);
      if (error < least) { least = error; x = candidates[i]; }
    }
  }
  let error = max(least, 0.0) / (qa.planes + qb.planes);
  let allowed = !qa.locked && !qb.locked && error <= params.tolerance2;
  let rank = bitcast<u32>(error);
  return Collapse(middle + x, select(NONE, rank, allowed));
}

// the dispatches for the mesh's counts
@compute @workgroup_size(1)
fn prepare() {
  let triangles = groupsFor(atomicLoad(&counts[1]));
  let vertices = groupsFor(atomicLoad(&counts[0]));
  args = array<u32, 6>(min(triangles, DISPATCH_ROW), (triangles + DISPATCH_ROW - 1u) / DISPATCH_ROW, 1u,
    min(vertices, DISPATCH_ROW), (vertices + DISPATCH_ROW - 1u) / DISPATCH_ROW, 1u);
}

fn clearVotes(v: u32) {
  for (var slot = 0u; slot < VOTES; slot++) {
    let empty = slot == LOST || slot == TAKEN || slot == VETO || slot == LINKED || slot == OPPOSITE_HIGH;
    setVote(v, slot, select(NONE, 0u, empty));
  }
}

@compute @workgroup_size(64)
fn startVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  if (v >= atomicLoad(&counts[0])) { return; }
  clearVotes(v);
  unban(v);
  setVote(v, CHANGED, 1u);
  remap[v] = v;
}

// Each edge's rank, kept by its triangle and found anew only where an end changed, counted in its bin if sampled.
@compute @workgroup_size(64)
fn rankEdges(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  for (var k = 0u; k < 3u; k++) {
    let a = triangle[k];
    let b = triangle[(k + 1u) % 3u];
    var rank = NONE;
    if (!degenerate(triangle) && canonical(triangle, k)) {
      rank = edgeKeys[3u * t + k];
      if (voteOf(a, CHANGED) != 0u || voteOf(b, CHANGED) != 0u) {
        rank = NONE;
        if (!banned(a, b)) { rank = collapseOf(a, b).rank; }
      }
      let sampled = (mixed(3u * t + k) & ((1u << params.sampleBits) - 1u)) == 0u;
      if (rank != NONE && sampled) { atomicAdd(&histogram[binOf(rank)], 1u); }
    }
    edgeKeys[3u * t + k] = rank;
  }
}

// The round's last bin allowed: past the bin where the cheapest half of the edges ends, or of the collapses still
// wanted, found by a prefix sum over the threads' runs of bins (Hillis and Steele). The histogram empties.
const SCAN = 256u;
var<workgroup> sums: array<u32, SCAN>;
@compute @workgroup_size(256)
fn chooseBins(@builtin(local_invocation_index) lane: u32) {
  let per = BINS / SCAN;
  var own = 0u;
  for (var i = 0u; i < per; i++) { own += atomicLoad(&histogram[lane * per + i]); }
  sums[lane] = own;
  workgroupBarrier();
  for (var step = 1u; step < SCAN; step *= 2u) {
    let before = select(0u, sums[max(lane, step) - step], lane >= step);
    workgroupBarrier();
    sums[lane] += before;
    workgroupBarrier();
  }
  var half = (sums[SCAN - 1u] + 1u) / 2u;
  if (params.stopAt > 0u) {
    // a collapse takes two triangles; the histogram counts one edge in 2^sampleBits
    let live = atomicLoad(&counts[1]) - min(atomicLoad(&counts[1]), 2u * atomicLoad(&histogram[COLLAPSED]));
    let wanted = select(0u, (live - params.stopAt) / 2u, live > params.stopAt);
    half = min(half, max(select(0u, 1u, wanted > 0u), (wanted / 2u) >> params.sampleBits));
  }
  let start = select(0u, sums[max(lane, 1u) - 1u], lane > 0u);
  if (start < half && sums[lane] >= half) {
    var seen = start;
    var last = lane * per;
    for (var i = 0u; i < per && seen < half; i++) {
      seen += atomicLoad(&histogram[lane * per + i]);
      last = lane * per + i;
    }
    atomicStore(&histogram[ALLOWED], last + PAST_HALF + 1u);
  }
  if (half == 0u && lane == 0u) { atomicStore(&histogram[ALLOWED], 0u); }
  workgroupBarrier();
  for (var i = 0u; i < per; i++) { atomicStore(&histogram[lane * per + i], 0u); }
}

fn lockKey(t: u32, k: u32) -> u32 {
  let rank = edgeKeys[3u * t + k];
  if (rank == NONE) { return NONE; }
  let bin = binOf(rank);
  if (bin >= atomicLoad(&histogram[ALLOWED])) { return NONE; }
  return (bin << params.idBits) | (3u * t + k);
}

// Each edge allowed, neither end near a collapse already chosen, offers its lock key to its ends.
@compute @workgroup_size(64)
fn offerEdges(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  for (var k = 0u; k < 3u; k++) {
    let key = lockKey(t, k);
    if (key == NONE || sharedOf(triangle[k], TAKEN) != 0u || sharedOf(triangle[(k + 1u) % 3u], TAKEN) != 0u) { continue; }
    atomicMin(&votes[vote(triangle[k], OFFER)], key);
    atomicMin(&votes[vote(triangle[(k + 1u) % 3u], OFFER)], key);
  }
}

// A triangle is locked by the least offer at its vertices, the least key of the edges whose collapse would change
// it; a vertex's offered edge loses where a triangle around the vertex is locked by another.
@compute @workgroup_size(64)
fn claimEdges(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  let offers = vec3u(voteOf(triangle.x, OFFER), voteOf(triangle.y, OFFER), voteOf(triangle.z, OFFER));
  let lock = min(offers.x, min(offers.y, offers.z));
  for (var k = 0u; k < 3u; k++) {
    if (offers[k] != NONE && offers[k] != lock) { setVote(triangle[k], LOST, 1u); }
  }
}

// An edge whose key held at both ends is chosen: each end notes its mate, and the lower keeps the collapse's point.
// The offers then try again where no chosen collapse is near (Luby's rounds), so the chosen set grows toward one no
// other edge can join.
@compute @workgroup_size(64)
fn choosePairs(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  if (v >= atomicLoad(&counts[0])) { return; }
  setVote(v, CHANGED, 0u);
  let key = voteOf(v, OFFER);
  if (key == NONE || voteOf(v, LOST) != 0u) { return; }
  let corner = key & ((1u << params.idBits) - 1u);
  let t = corner / 3u;
  let k = corner % 3u;
  let a = indices[3u * t + k];
  let b = indices[3u * t + (k + 1u) % 3u];
  if (v != a || voteOf(b, OFFER) != key || voteOf(b, LOST) != 0u) { return; }
  setVote(a, MATE, b);
  setVote(b, MATE, a);
  targets[a] = vec4f(collapseOf(a, b).at, 0.0);
}

// Each triangle changed by a chosen collapse marks its vertices taken, and every triangle clears its vertices' offers
// for the next try.
@compute @workgroup_size(64)
fn markTaken(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  let changed = voteOf(triangle.x, MATE) != NONE || voteOf(triangle.y, MATE) != NONE || voteOf(triangle.z, MATE) != NONE;
  for (var k = 0u; k < 3u; k++) {
    if (changed) { setVote(triangle[k], TAKEN, 1u); }
    setVote(triangle[k], OFFER, NONE);
    setVote(triangle[k], LOST, 0u);
  }
}

// Each triangle vetoes a collapse that would fold or thin it, notes the vertex opposite a collapsing edge, and lists
// its other vertices as neighbours of a collapse's upper end.
@compute @workgroup_size(64)
fn checkTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  var pair: array<u32, 3>;
  for (var k = 0u; k < 3u; k++) {
    let mate = sharedOf(triangle[k], MATE);
    pair[k] = select(NONE, min(triangle[k], mate), mate != NONE);
  }
  for (var k = 0u; k < 3u; k++) {
    if (pair[k] == NONE) { continue; }
    let next = pair[(k + 1u) % 3u];
    let last = pair[(k + 2u) % 3u];
    if (next == pair[k]) {
      let opposite = triangle[(k + 2u) % 3u];
      atomicMin(&votes[vote(pair[k], OPPOSITE_LOW)], opposite);
      atomicMax(&votes[vote(pair[k], OPPOSITE_HIGH)], opposite);
    } else if (last != pair[k]) {
      let p0 = positions[triangle.x].xyz;
      let p1 = positions[triangle.y].xyz;
      let p2 = positions[triangle.z].xyz;
      var moved = array<vec3f, 3>(p0, p1, p2);
      moved[k] = targets[pair[k]].xyz;
      let before = cross(p1 - p0, p2 - p0);
      let after = cross(moved[1] - moved[0], moved[2] - moved[0]);
      let folds = dot(before, after) <= params.minCosine * length(before) * length(after);
      let thinned = compactness(moved[0], moved[1], moved[2]) < min(LEAST_COMPACTNESS, compactness(p0, p1, p2));
      if (folds || thinned) { vetoShared(pair[k]); }
      if (triangle[k] != pair[k]) {
        let at = atomicAdd(&votes[vote(pair[k], LINKED)], 2u);
        if (at + 2u <= LINKS) {
          links[LINKS * pair[k] + at] = triangle[(k + 1u) % 3u];
          links[LINKS * pair[k] + at + 1u] = triangle[(k + 2u) % 3u];
        }
      }
    }
  }
}

// The link condition (Dey et al. 1999): the ends of a collapsing edge may share no neighbour but the vertices
// opposite it, or the surface would pinch. Each triangle around the lower end alone looks for its other vertices
// among the upper end's listed neighbours.
@compute @workgroup_size(64)
fn checkLinks(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  let triangle = triangleAt(t);
  if (degenerate(triangle)) { return; }
  for (var k = 0u; k < 3u; k++) {
    let v = triangle[k];
    let mate = voteOf(v, MATE);
    if (mate == NONE || mate < v || mate == triangle[(k + 1u) % 3u] || mate == triangle[(k + 2u) % 3u]) { continue; }
    let listed = voteOf(v, LINKED);
    if (listed > LINKS) { veto(v); continue; }
    for (var j = 1u; j < 3u; j++) {
      let other = triangle[(k + j) % 3u];
      if (other == voteOf(v, OPPOSITE_LOW) || other == voteOf(v, OPPOSITE_HIGH)) { continue; }
      for (var i = 0u; i < listed; i++) {
        if (links[LINKS * v + i] == other) { veto(v); }
      }
    }
  }
}

// Each collapse left unvetoed moves its lower end to its point, with both ends' quadrics, and retires the upper.
// Every vertex clears its votes for the next round.
@compute @workgroup_size(64)
fn collapsePairs(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  if (v >= atomicLoad(&counts[0])) { return; }
  let p = voteOf(v, MATE);
  if (p != NONE && v < p && voteOf(v, VETO) == 0u) {
    let at = targets[v].xyz;
    let qv = movedBy(quadricAt(v), at - positions[v].xyz);
    let qp = movedBy(quadricAt(p), at - positions[p].xyz);
    let merged = Quadric(qv.a + qp.a, qv.b + qp.b, qv.c + qp.c, qv.planes + qp.planes, false);
    let parts = quadricParts(merged);
    for (var k = 0u; k < 3u; k++) { quadrics[3u * v + k] = parts[k]; }
    let nv = normals[v];
    let np = normals[p];
    positions[v] = vec4f(at, 1.0);
    normals[v] = vec4f(normalize(nv.xyz * qv.planes + np.xyz * qp.planes), max(nv.w, np.w));
    remap[p] = v;
    atomicAdd(&histogram[COLLAPSED], 1u);
    unban(v);
    setVote(v, CHANGED, 1u);
  } else if (p != NONE && v < p) {
    ban(v, p);
    ban(p, v);
    setVote(v, CHANGED, 1u);
    setVote(p, CHANGED, 1u);
  }
  clearVotes(v);
}

@compute @workgroup_size(64)
fn remapTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  if (t >= atomicLoad(&counts[1])) { return; }
  for (var k = 0u; k < 3u; k++) { indices[3u * t + k] = remap[indices[3u * t + k]]; }
}

// Compaction takes a workgroup's slots with one atomic on the list's count, as dual contouring does.
var<workgroup> taken: atomic<u32>;
var<workgroup> takenBase: u32;

// Each living vertex moves to the next free slot of the output, remap keeping where.
@compute @workgroup_size(64)
fn compactVertices(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let v = dispatchedGroup(group) * WORKGROUP + lane;
  let lives = v < atomicLoad(&counts[0]) && remap[min(v, arrayLength(&remap) - 1u)] == v;
  let at = atomicAdd(&taken, select(0u, 1u, lives));
  workgroupBarrier();
  if (lane == 0u) { takenBase = atomicAdd(&outCounts[0], atomicLoad(&taken)); }
  let slot = workgroupUniformLoad(&takenBase) + at;
  if (lives) {
    outPositions[slot] = positions[v];
    outNormals[slot] = normals[v];
    remap[v] = slot;
  }
}

@compute @workgroup_size(64)
fn compactTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  let triangle = triangleAt(min(t, arrayLength(&indices) / 3u - 1u));
  let kept = t < atomicLoad(&counts[1]) && !degenerate(triangle);
  let at = atomicAdd(&taken, select(0u, 1u, kept));
  workgroupBarrier();
  if (lane == 0u) { takenBase = atomicAdd(&outCounts[1], atomicLoad(&taken)); }
  let slot = workgroupUniformLoad(&takenBase) + at;
  if (kept) { for (var k = 0u; k < 3u; k++) { outIndices[3u * slot + k] = remap[triangle[k]]; } }
}

// Every few rounds the living triangles gather to the front of the output, to be copied back, so later rounds
// dispatch over only them; their vertices rank their edges anew, as the triangles' slots move.
@compute @workgroup_size(64)
fn gatherTriangles(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let t = dispatchedGroup(group) * WORKGROUP + lane;
  let triangle = triangleAt(min(t, arrayLength(&indices) / 3u - 1u));
  let kept = t < atomicLoad(&counts[1]) && !degenerate(triangle);
  let at = atomicAdd(&taken, select(0u, 1u, kept));
  workgroupBarrier();
  if (lane == 0u) { takenBase = atomicAdd(&outCounts[1], atomicLoad(&taken)); }
  let slot = workgroupUniformLoad(&takenBase) + at;
  if (kept) {
    for (var k = 0u; k < 3u; k++) {
      outIndices[3u * slot + k] = triangle[k];
      setVote(triangle[k], CHANGED, 1u);
    }
  }
}

// The gathered triangles become the mesh's, the collapses count from them, and the dispatches follow their count.
@compute @workgroup_size(1)
fn adoptTriangles() {
  atomicStore(&counts[1], atomicLoad(&outCounts[1]));
  atomicStore(&outCounts[1], 0u);
  atomicStore(&histogram[COLLAPSED], 0u);
  let triangles = groupsFor(atomicLoad(&counts[1]));
  args[0] = min(triangles, DISPATCH_ROW);
  args[1] = (triangles + DISPATCH_ROW - 1u) / DISPATCH_ROW;
}

// the mesh's counts become the output's
@compute @workgroup_size(1)
fn finish() {
  atomicStore(&counts[0], atomicLoad(&outCounts[0]));
  atomicStore(&counts[1], atomicLoad(&outCounts[1]));
}
`
