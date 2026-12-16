// A program pruned per cell of an octree over a region (Barbier et al. 2025, "Lipschitz pruning"), read alike on the
// CPU, in WGSL and in GLSL. Everything is one array of u32 texels (4 lanes each), uploaded whole as a texture:
//   texel 0   the region's cube as a sphere [x, y, z, half side] (f32 bits)
//   texel 1   [cells a side at the top, cells a side a cell splits into, Lipschitz constant (f32 bits), pool texel]
//   texel 2.. cells, the top's n³ first (x fastest), then blocks of a split cell's children: [its centre's distance
//             (f32 bits), first entry of its list in the pool, entries in its list, texel of its children or 0]
//   the pool  lists of entries in pairs: [start, end) a range of the program's texels to run, or [first, 0] where the
//             union's first child at that texel is pruned, which leaves FAR in its register
// A cell's list runs the program but for what is pruned there, answering the same as the whole program, bit for
// bit, at every point of the cell. A far cell, whose surface is beyond twice the reach of its half diagonal, has an
// empty list and answers a bound instead: its centre's distance less (in size) the Lipschitz constant times the way
// from the centre, which keeps the sign and is never further from the surface than the truth.
// Entry 0 of the pool is the whole program, [0, length), for points outside the region.
export const HEADER_TEXELS = 2
export const WIDTH = 1024

const floats = new Float32Array(1)
const words = new Uint32Array(floats.buffer)
export const bitsOf = (f) => ((floats[0] = f), words[0])
export const floatOf = (u) => ((words[0] = u), floats[0])

/** the cell holding x, y, z: { record (its texel, -1 outside the region), low (its low corner), side (its width) } */
export function cellOf(cells, x, y, z) {
  const n = cells[4]
  const half = floatOf(cells[3])
  let side = (2 * half) / n
  const low = [0, 1, 2].map((i) => floatOf(cells[i]) - half)
  const p = [x, y, z]
  let at = p.map((v, i) => Math.floor((v - low[i]) / side))
  if (!n || at.some((c) => c < 0 || c >= n)) return { record: -1, low, side: 0 }
  let record = HEADER_TEXELS + at[0] + n * (at[1] + n * at[2])
  const split = cells[5]
  while (cells[4 * record + 3]) {
    at.forEach((c, i) => (low[i] += c * side))
    side /= split
    at = p.map((v, i) => Math.min(split - 1, Math.max(0, Math.floor((v - low[i]) / side))))
    record = cells[4 * record + 3] + at[0] + split * (at[1] + split * at[2])
  }
  return { record, low: low.map((v, i) => v + at[i] * side), side }
}

/** a far cell's bound at x, y, z */
export function farBound(cells, { record, low, side }, x, y, z) {
  const centre = floatOf(cells[4 * record])
  const reach = floatOf(cells[6]) * Math.hypot(x - low[0] - side / 2, y - low[1] - side / 2, z - low[2] - side / 2)
  return centre > 0 ? centre - reach : centre + reach
}

/** a cell's list in the pool: [first entry, entries] (the whole program's for record -1) */
export const listOf = (cells, record) => (record < 0 ? [0, 2] : [cells[4 * record + 1], cells[4 * record + 2]])
/** a pool entry */
export const entryOf = (cells, entry) => cells[4 * cells[7] + entry]

// each target's reads of the cells: sdfCellOf(p) (a cell's texel, or -1), sdfEntry(i) (an entry of the pool) and
// sdfReach(p, dir), which answers the least distance in p's cell (-1 where unknown) and how far along dir p leaves it
const reads = {
  wgsl: (width) => `fn sdfCellTexel(i: i32) -> vec4u { return textureLoad(sdfCells, vec2i(i % ${width}, i / ${width}), 0); }
fn sdfEntry(i: i32) -> i32 {
  let at = i32(sdfCellTexel(1).w) * 4 + i;
  return i32(sdfCellTexel(at / 4)[at % 4]);
}
// the cell holding p and its low corner and side, or a record of -1 outside the region
struct SdfCell { record: i32, low: vec3f, side: f32 }
fn sdfCellAt(p: vec3f) -> SdfCell {
  let region = bitcast<vec4f>(sdfCellTexel(0));
  let grid = sdfCellTexel(1);
  var side = 2.0 * region.w / f32(grid.x);
  var low = region.xyz - region.w;
  var at = vec3i(floor((p - low) / side));
  let n = i32(grid.x);
  if (n == 0 || any(at < vec3i(0)) || any(at >= vec3i(n))) { return SdfCell(-1, low, side); }
  var record = ${HEADER_TEXELS} + at.x + n * (at.y + n * at.z);
  let split = i32(grid.y);
  loop {
    let children = i32(sdfCellTexel(record).w);
    if (children == 0) { break; }
    low = low + vec3f(at) * side;
    side = side / f32(split);
    at = clamp(vec3i(floor((p - low) / side)), vec3i(0), vec3i(split - 1));
    record = children + at.x + split * (at.y + split * at.z);
  }
  return SdfCell(record, low + vec3f(at) * side, side);
}
fn sdfCellOf(p: vec3f) -> i32 { return sdfCellAt(p).record; }
fn sdfFarBound(cell: SdfCell, p: vec3f) -> f32 {
  let centre = bitcast<f32>(sdfCellTexel(cell.record).x);
  let reach = bitcast<f32>(sdfCellTexel(1).z) * length(p - cell.low - 0.5 * cell.side);
  return select(centre + reach, centre - reach, centre > 0.0);
}
fn sdfReach(p: vec3f, dir: vec3f) -> vec2f {
  let cell = sdfCellAt(p);
  if (cell.record < 0) { return vec2f(-1.0, 0.0); }
  let exits = (select(cell.low, cell.low + cell.side, dir > vec3f(0.0)) - p) / dir;
  let exit = min(min(exits.x, exits.y), exits.z);
  let least = bitcast<f32>(sdfCellTexel(cell.record).x) - bitcast<f32>(sdfCellTexel(1).z) * cell.side * 0.8660254;
  return vec2f(least, max(exit, 0.0) + cell.side * 1e-3);
}`,
  glsl: (width) => `uniform highp usampler2D sdfCells;
uvec4 sdfCellTexel(int i) { return texelFetch(sdfCells, ivec2(i % ${width}, i / ${width}), 0); }
int sdfEntry(int i) {
  int at = int(sdfCellTexel(1).w) * 4 + i;
  // a component picked by comparison: some mobile drivers misread a vector indexed by a variable
  uvec4 t = sdfCellTexel(at / 4);
  int k = at % 4;
  return int(k == 0 ? t.x : k == 1 ? t.y : k == 2 ? t.z : t.w);
}
struct SdfCell { int record; vec3 low; float side; };
SdfCell sdfCellAt(vec3 p) {
  vec4 region = uintBitsToFloat(sdfCellTexel(0));
  uvec4 grid = sdfCellTexel(1);
  float side = 2.0 * region.w / float(grid.x);
  vec3 low = region.xyz - region.w;
  ivec3 at = ivec3(floor((p - low) / side));
  int n = int(grid.x);
  if (n == 0 || any(lessThan(at, ivec3(0))) || any(greaterThanEqual(at, ivec3(n)))) { return SdfCell(-1, low, side); }
  int record = ${HEADER_TEXELS} + at.x + n * (at.y + n * at.z);
  int split = int(grid.y);
  while (true) {
    int children = int(sdfCellTexel(record).w);
    if (children == 0) { break; }
    low = low + vec3(at) * side;
    side = side / float(split);
    at = clamp(ivec3(floor((p - low) / side)), ivec3(0), ivec3(split - 1));
    record = children + at.x + split * (at.y + split * at.z);
  }
  return SdfCell(record, low + vec3(at) * side, side);
}
int sdfCellOf(vec3 p) { return sdfCellAt(p).record; }
float sdfFarBound(SdfCell cell, vec3 p) {
  float centre = uintBitsToFloat(sdfCellTexel(cell.record).x);
  float reach = uintBitsToFloat(sdfCellTexel(1).z) * length(p - cell.low - 0.5 * cell.side);
  return centre > 0.0 ? centre - reach : centre + reach;
}
vec2 sdfReach(vec3 p, vec3 dir) {
  SdfCell cell = sdfCellAt(p);
  if (cell.record < 0) { return vec2(-1.0, 0.0); }
  vec3 exits = (mix(cell.low, cell.low + cell.side, greaterThan(dir, vec3(0.0))) - p) / dir;
  float exit = min(min(exits.x, exits.y), exits.z);
  float least = uintBitsToFloat(sdfCellTexel(cell.record).x) - uintBitsToFloat(sdfCellTexel(1).z) * cell.side * 0.8660254;
  return vec2(least, max(exit, 0.0) + cell.side * 1e-3);
}`,
}

/** the cells' reads in WGSL or GLSL; WGSL leaves the texture's declaration (var sdfCells: texture_2d<u32>) to its user */
export const cellReads = (language) => reads[language](WIDTH)

/** cells pruning nothing, for a program not yet pruned: every point runs the whole program */
export function noCells(length) {
  const cells = new Uint32Array(4 * WIDTH)
  cells.set([0, 0, 0, 0, 0, 0, 0, HEADER_TEXELS, 0, length])
  return cells
}
