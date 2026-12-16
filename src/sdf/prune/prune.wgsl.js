// Pruning a program per cell on a WebGPU device: the CPU's rules (prune.cpu.js) in one compute pass a level, one
// thread a cell, the cells written straight into the layout cells.js reads and copied into a texture, with no readback.
// A level's threads read their parents from a queue the level before filled; atomic counters reserve records, pool
// entries and queue slots. Past the pool or the records a cell keeps its parent's list and is not split.
// Unlike the CPU it keeps no order-free rule for plain-minimum unions and forgets what an earlier reset kept, so it
// may prune a little less; what it keeps answers the same.
import { OPS } from '../gen/table.js'
import { wgsl } from '../dialect/wgsl.js'
import { LIBRARY } from '../gen/library.wgsl.js'
import { BOUND, BOUND_TEXELS, CUT, FAR, FIRST, REGISTERS } from '../program.js'
import { operations } from '../shader.js'
import { HEADER_TEXELS, WIDTH, bitsOf } from './cells.js'

const THREADS = 64 * 256
const OPEN = 64
const RESETS = 8
const PARENT_BYTES = 32

const kernel = (ops, words) => {
  const { code, dispatch } = operations(wgsl, LIBRARY, ops)
  const isBound = (op) => `(${op} == ${BOUND} || ${op} == ${CUT} || ${op} == ${FIRST})`
  return /* wgsl */ `
// a cell to make children for: its list, its children's first record, and whether its list and children are as they
// were before an edit (patch)
struct Parent { list: u32, count: u32, children: u32, same: u32, low: vec3f, side: f32 }
struct Params { region: vec4f, lipschitz: f32, split: u32, level: u32, depth: u32, records: u32, pool: u32, poolTexel: u32, changes: u32 }
@group(0) @binding(0) var<storage, read> sdfProgram: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> cells: array<u32>;
@group(0) @binding(2) var<storage, read_write> counters: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read> parents: array<Parent>;
@group(0) @binding(4) var<storage, read_write> children: array<Parent>;
@group(0) @binding(5) var<uniform> params: Params;
// the texels an edit changed, sorted (patch)
@group(0) @binding(6) var<storage, read> changed: array<i32>;
// the bounds open around the instruction a centre run is at: each one's texel, the distance so far, whether single,
// and its end
var<private> stack: array<vec4f, ${OPEN}>;
fn openAt(i: i32) -> i32 { return i32(stack[i].x); }
fn sdfTexel(i: i32) -> vec4f { return sdfProgram[i]; }
${code}
fn entry(i: u32) -> i32 { return i32(cells[4u * params.poolTexel + i]); }
// a bound's end: past its header and what it guards
fn past(at: i32) -> i32 { return at + ${BOUND_TEXELS} + i32(sdfTexel(at).z); }
fn boundIndex(at: i32) -> u32 { return u32(sdfTexel(at + 2).x); }
// the bounds pruned over the cell at hand, a bit each
var<private> mask: array<u32, ${words}>;
fn masked(i: u32) -> bool { return ((mask[i / 32u] >> (i % 32u)) & 1u) == 1u; }
fn prune(i: u32) { mask[i / 32u] = mask[i / 32u] | (1u << (i % 32u)); }
fn keep(i: u32) { mask[i / 32u] = mask[i / 32u] & ~(1u << (i % 32u)); }

// the parent's list run at p, setting in the mask each bound pruned over the cell (h_ its half diagonal). One loop
// walks the list's ranges and closes the bounds that end as it passes them, at a pruned first or at the end
fn centre(list: u32, count: u32, p: vec3f, h_: f32) -> f32 {
  var points: array<vec3f, ${REGISTERS}>;
  var distances: array<f32, ${REGISTERS}>;
  points[0] = p;
  var open = 0;
  var other = 0;
  // a bound that did not fit the open stack: no reset may run after it, as it could prune what is still open
  var overflowed = false;
  var resetUnion: array<i32, ${RESETS}>;
  var resetTo: array<i32, ${RESETS}>;
  var resets = 0;
  var at = 0;
  var r = 0u;
  var start = 0;
  var end = 0;
  // whether the range at r is read: its start and end
  var read = false;
  loop {
    if (!read && r < count) {
      start = entry(list + r);
      end = entry(list + r + 1u);
      read = true;
      if (end != 0) { at = max(at, start); }
    }
    let done = r >= count;
    let marker = !done && end == 0;
    // a pruned first already passed by a skip is no more than a range that ends here
    if (marker && start < at) {
      r = r + 2u;
      read = false;
      continue;
    }
    if (!done && !marker && at >= end) {
      r = r + 2u;
      read = false;
      continue;
    }
    let until = select(select(at, start, marker), 1 << 30, done);
    loop {
      if (open == 0 || i32(stack[open - 1].w) > until) { break; }
      open = open - 1;
      let top = stack[open];
      let b = i32(top.x);
      let info = sdfTexel(b + 2);
      if (top.z == 1.0 && distances[other] - info.y * h_ - sdfTexel(b).w > top.y + info.z * h_) { prune(u32(info.x)); }
    }
    if (done) { break; }
    if (marker) {
      distances[i32(sdfTexel(start).y)] = ${wgsl.float(FAR)};
      at = past(start);
      r = r + 2u;
      read = false;
      continue;
    }
    let h = sdfTexel(at);
    let op = i32(h.x);
    if (op == ${FIRST}) {
      at = at + ${BOUND_TEXELS};
      continue;
    }
    if (op == ${BOUND} || op == ${CUT}) {
      let sphere = sdfTexel(at + 1);
      let info = sdfTexel(at + 2);
      let soFar = select(1.0, -1.0, op == ${CUT}) * distances[i32(h.y)];
      if (length(p - sphere.xyz) - sphere.w - h_ - h.w > soFar + info.z * h_) {
        prune(u32(info.x));
        at = past(at);
      } else {
        if (open < ${OPEN}) {
          let next = i32(sdfTexel(at + ${BOUND_TEXELS}).x);
          stack[open] = vec4f(f32(at), soFar, select(1.0, 0.0, next == ${BOUND} || next == ${CUT}), f32(past(at)));
          open = open + 1;
        } else {
          overflowed = true;
        }
        at = at + ${BOUND_TEXELS};
      }
      continue;
    }
    if (op < 0) { r = count; continue; }
    let size = 1 + sdfLength(op);
    let isCombine = ${combines(ops)};
    if (isCombine && open > 0 && !overflowed) {
      let child = openAt(open - 1);
      let info = sdfTexel(child + 2);
      let group = i32(info.w);
      if (group >= 0 && i32(stack[open - 1].w) == at + size &&
          distances[i32(sdfTexel(child).y)] - info.z * h_ - sdfTexel(child).w > distances[i32(h.z)] + info.y * h_) {
        let to = i32(info.x);
        var lowest = group;
        var slot = -1;
        for (var k = 0; k < resets; k = k + 1) {
          if (resetUnion[k] == group) { lowest = max(resetTo[k], group); slot = k; }
        }
        for (var i = lowest; i < to; i = i + 1) { prune(u32(i)); }
        for (var o = 0; o < open; o = o + 1) { keep(boundIndex(openAt(o))); }
        if (slot < 0 && resets < ${RESETS}) { slot = resets; resets = resets + 1; }
        if (slot >= 0) { resetUnion[slot] = group; resetTo[slot] = to; }
      }
    }
    if (isCombine) { other = i32(h.z); }
${dispatch('at').map((l) => `    ${l}`).join('\n')}
    at = at + size;
  }
  return distances[0];
}

// the list being written: its entries so far, where it is written from and whether, and the end of its last range
var<private> listed: u32;
var<private> listFirst: u32;
var<private> writing: bool;
var<private> lastEnd: i32;
fn put(at: u32, value: i32) {
  if (writing) { cells[4u * params.poolTexel + listFirst + at] = u32(value); }
}
// a range of texels, joined to the last when it starts where that ends
fn putRange(start: i32, end: i32) {
  if (start >= end) { return; }
  if (lastEnd == start) {
    put(listed - 1u, end);
  } else {
    put(listed, start);
    put(listed + 1u, end);
    listed = listed + 2u;
  }
  lastEnd = end;
}
fn putFirst(at: i32) {
  put(listed, at);
  put(listed + 1u, 0);
  listed = listed + 2u;
  lastEnd = -1;
}

// the parent's list less what the mask prunes: how many entries, written from first when write is set
fn walk(list: u32, count: u32, write: bool, first: u32) -> u32 {
  listed = 0u;
  listFirst = first;
  writing = write;
  lastEnd = -1;
  var at = 0;
  var r = 0u;
  var kept = 0;
  var end = 0;
  var inRange = false;
  loop {
    if (!inRange) {
      if (r >= count) { break; }
      let start = entry(list + r);
      end = entry(list + r + 1u);
      r = r + 2u;
      if (end == 0) {
        if (start >= at) {
          putFirst(start);
          at = past(start);
        }
      } else {
        at = max(at, start);
        kept = at;
        inRange = true;
      }
    } else if (at >= end) {
      putRange(kept, end);
      inRange = false;
    } else {
      let op = i32(sdfTexel(at).x);
      if (!${isBound('op')}) {
        at = at + 1 + sdfLength(op);
      } else if (!masked(boundIndex(at))) {
        at = at + ${BOUND_TEXELS};
      } else {
        putRange(kept, at);
        if (op == ${FIRST}) { putFirst(at); }
        at = past(at);
        kept = at;
      }
    }
  }
  return listed;
}

fn record(i: u32, distance: f32, list: u32, count: u32, kids: u32) {
  let at = 4u * (${HEADER_TEXELS}u + i);
  cells[at] = bitcast<u32>(distance);
  cells[at + 1u] = list;
  cells[at + 2u] = count;
  cells[at + 3u] = kids;
}

@compute @workgroup_size(64) fn level(@builtin(global_invocation_id) id: vec3u) {
  let s = params.split;
  let total = atomicLoad(&counters[2u + params.level]) * s * s * s;
  for (var t = id.x; t < total; t = t + ${THREADS}u) {
    let parent = parents[t / (s * s * s)];
    let c = t % (s * s * s);
    let side = parent.side / f32(s);
    let low = parent.low + vec3f(f32(c % s), f32((c / s) % s), f32(c / (s * s))) * side;
    let h_ = side * 0.8660254;
    for (var w = 0; w < ${words}; w = w + 1) { mask[w] = 0u; }
    let distance = centre(parent.list, parent.count, low + side * 0.5, h_);
    let at = parent.children + c;
    if (abs(distance) > 2.0 * params.lipschitz * h_) {
      record(at, distance, 0u, 0u, 0u);
      continue;
    }
    let n = walk(parent.list, parent.count, false, 0u);
    let first = atomicAdd(&counters[1], n);
    if (first + n > params.pool) {
      record(at, distance, parent.list, parent.count, 0u);
      continue;
    }
    walk(parent.list, parent.count, true, first);
    var kids = 0u;
    if (params.level < params.depth) {
      let k = atomicAdd(&counters[0], 64u);
      if (k + 64u <= params.records) {
        kids = ${HEADER_TEXELS}u + k;
        children[atomicAdd(&counters[3u + params.level], 1u)] = Parent(first, n, k, 0u, low, side);
      }
    }
    record(at, distance, first, n, kids);
  }
}

// whether a list's ranges hold a texel the edit changed
fn readsChanged(list: u32, count: u32) -> bool {
  for (var r = 0u; r < count; r = r + 2u) {
    let start = entry(list + r);
    let end = entry(list + r + 1u);
    if (end == 0) { continue; }
    var lo = 0u;
    var hi = params.changes;
    while (lo < hi) {
      let m = (lo + hi) / 2u;
      if (changed[m] < start) { lo = m + 1u; } else { hi = m; }
    }
    if (lo < params.changes && changed[lo] < end) { return true; }
  }
  return false;
}

// a level of cells after an edit, in place: a cell whose parent's list is as it was and reads nothing the edit changed
// is as it was, with all below it; any other is run again where its record is, its list kept where it is unchanged
@compute @workgroup_size(64) fn refresh(@builtin(global_invocation_id) id: vec3u) {
  let s = params.split;
  let total = atomicLoad(&counters[2u + params.level]) * s * s * s;
  for (var t = id.x; t < total; t = t + ${THREADS}u) {
    let parent = parents[t / (s * s * s)];
    if (parent.same == 1u && !readsChanged(parent.list, parent.count)) { continue; }
    let c = t % (s * s * s);
    let side = parent.side / f32(s);
    let low = parent.low + vec3f(f32(c % s), f32((c / s) % s), f32(c / (s * s))) * side;
    let h_ = side * 0.8660254;
    for (var w = 0; w < ${words}; w = w + 1) { mask[w] = 0u; }
    let distance = centre(parent.list, parent.count, low + side * 0.5, h_);
    let at = parent.children + c;
    if (abs(distance) > 2.0 * params.lipschitz * h_) {
      record(at, distance, 0u, 0u, 0u);
      continue;
    }
    let was = 4u * (${HEADER_TEXELS}u + at);
    let oldList = cells[was + 1u];
    let oldCount = cells[was + 2u];
    let oldKids = cells[was + 3u];
    let n = walk(parent.list, parent.count, false, 0u);
    let first = atomicAdd(&counters[1], n);
    if (first + n > params.pool) {
      record(at, distance, parent.list, parent.count, 0u);
      continue;
    }
    walk(parent.list, parent.count, true, first);
    var same = n == oldCount;
    for (var i = 0u; same && i < n; i = i + 1u) { same = entry(first + i) == entry(oldList + i); }
    let list = select(first, oldList, same);
    var kids = 0u;
    if (params.level < params.depth) {
      var k = oldKids - ${HEADER_TEXELS}u;
      if (oldKids == 0u) { k = atomicAdd(&counters[0], 64u); }
      if (k + 64u <= params.records) {
        kids = ${HEADER_TEXELS}u + k;
        children[atomicAdd(&counters[3u + params.level], 1u)] = Parent(list, n, k, select(0u, 1u, same && oldKids != 0u), low, side);
      }
    }
    record(at, distance, list, n, kids);
  }
}
`
}

// whether the op at hand combines two distances
const combines = (ops) => [...ops].filter((n) => OPS[n]?.kind === 'combine').map((n) => `op == ${OPS[n].code}`).join(' || ') || 'false'

/**
 * Builds a program's cells on the device: build(program) records the passes and copies into the texture it answers,
 * rgba32uint, WIDTH texels wide, in cells.js's layout. rows: the texture's height, which bounds records and pool; n:
 * the top level's cells a side, each split 4 a side depth times. The top level starts at 16 rather than 4 cells a
 * side: its cells each run the whole program, and 64 threads alone leave the device mostly idle.
 */
export function createPruner(device, { rows = 4096, n = 16, depth = 2 } = {}) {
  const pipelines = new Map()
  const pipelineOf = (ops, words) => {
    const key = [...ops].sort().join() + words
    if (!pipelines.has(key)) {
      const module = device.createShaderModule({ code: kernel(ops, words) })
      const made = (entryPoint) => device.createComputePipeline({ layout: 'auto', compute: { module, entryPoint } })
      pipelines.set(key, { module, pipeline: made('level'), patching: made('refresh') })
    }
    return pipelines.get(key)
  }
  const texels = WIDTH * rows
  const records = Math.floor((texels - HEADER_TEXELS) / 5 / 64) * 64
  const poolTexel = HEADER_TEXELS + records
  const pool = 4 * (texels - poolTexel)
  const usage = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
  const cells = device.createBuffer({ size: 16 * texels, usage })
  const counters = device.createBuffer({ size: 16 * 4, usage })
  const queues = [0, 1].map(() => device.createBuffer({ size: (records / 64 + 1) * PARENT_BYTES, usage }))
  const texture = device.createTexture({ size: [WIDTH, rows], format: 'rgba32uint', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC })
  let programBuffer = null
  const params = Array.from({ length: depth + 1 }, () => device.createBuffer({ size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }))
  let changedBuffer = null
  const upload = (program) => {
    if (!programBuffer || programBuffer.size < program.texels.byteLength) {
      programBuffer?.destroy()
      programBuffer = device.createBuffer({ size: program.texels.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST })
    }
    device.queue.writeBuffer(programBuffer, 0, program.texels)
  }
  // a pass a level, from the root's queue down, copied into the texture and submitted
  const levels = (program, region, pipeline, into, encoder, changes = 0) => {
    for (let level = 0; level <= depth; level++) {
      const p = new ArrayBuffer(48)
      new Float32Array(p, 0, 5).set([...region, program.lipschitz])
      new Uint32Array(p, 20, 7).set([level ? 4 : n, level, depth, records, pool, poolTexel, changes])
      device.queue.writeBuffer(params[level], 0, p)
      const pass = encoder.beginComputePass()
      pass.setPipeline(pipeline)
      const resources = [programBuffer, cells, counters, queues[level % 2], queues[(level + 1) % 2], params[level], ...(changes ? [changedBuffer] : [])]
      pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: resources.map((r, binding) => ({ binding, resource: { buffer: r } })) }))
      pass.dispatchWorkgroups(THREADS / 64)
      pass.end()
    }
    encoder.copyBufferToTexture({ buffer: cells, bytesPerRow: 16 * WIDTH }, { texture: into }, [WIDTH, rows])
    device.queue.submit([encoder.finish()])
    return into
  }
  const rootOf = ([x, y, z, half], same) => {
    const root = new ArrayBuffer(PARENT_BYTES)
    new Uint32Array(root, 0, 4).set([0, 2, 0, same])
    new Float32Array(root, 16, 4).set([x - half, y - half, z - half, 2 * half])
    return root
  }

  /** program: compile()'s; region: its cube's sphere; into: a texture like this one's to fill. Answers the texture. */
  function build(program, { region = program.bound, into = texture, encoder = device.createCommandEncoder() } = {}) {
    upload(program)
    device.queue.writeBuffer(cells, 0, Uint32Array.from([...region.map(bitsOf), n, 4, bitsOf(program.lipschitz), poolTexel]))
    device.queue.writeBuffer(cells, 16 * poolTexel, Uint32Array.from([0, program.length]))
    device.queue.writeBuffer(counters, 0, Uint32Array.from([n ** 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
    device.queue.writeBuffer(queues[0], 0, rootOf(region, 0))
    return levels(program, region, pipelineOf(program.ops, Math.max(1, Math.ceil(program.bounds / 32))).pipeline, into, encoder)
  }
  /** the last build's cells after an edit that kept its program's structure, region and Lipschitz constant, in place:
   * changed, the texels whose values changed (sorted). The cells it reaches are made again, at the end of the room the
   * build left; needed() says when that room ran out. Answers the texture. */
  function patch(program, changed, { region = program.bound, into = texture, encoder = device.createCommandEncoder() } = {}) {
    if (!changed.length) return into
    upload(program)
    if (!changedBuffer || changedBuffer.size < changed.byteLength) {
      changedBuffer?.destroy()
      changedBuffer = device.createBuffer({ size: Math.max(256, 2 * changed.byteLength), usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST })
    }
    device.queue.writeBuffer(changedBuffer, 0, changed)
    // the records and pool entries made so far are kept: only the queues start again
    device.queue.writeBuffer(counters, 8, Uint32Array.from([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
    device.queue.writeBuffer(queues[0], 0, rootOf(region, 1))
    return levels(program, region, pipelineOf(program.ops, Math.max(1, Math.ceil(program.bounds / 32))).patching, into, encoder, changed.length)
  }
  // how much more room than it has the last build needed, read back: 1 or less when it held every cell it split
  async function needed() {
    const read = device.createBuffer({ size: 8, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ })
    const encoder = device.createCommandEncoder()
    encoder.copyBufferToBuffer(counters, 0, read, 0, 8)
    device.queue.submit([encoder.finish()])
    await read.mapAsync(GPUMapMode.READ)
    const [used, entries] = new Uint32Array(read.getMappedRange())
    read.destroy()
    return Math.max(used / records, entries / pool)
  }
  function destroy() {
    for (const b of [cells, counters, ...queues, ...params, programBuffer, changedBuffer]) b?.destroy()
    texture.destroy()
  }
  return { build, patch, needed, destroy, rows, depth, texture, cells, counters, compilation: (program) => pipelineOf(program.ops, Math.max(1, Math.ceil(program.bounds / 32))).module.getCompilationInfo() }
}
