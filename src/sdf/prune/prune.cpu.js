// Pruning a program per cell of an octree on the CPU, the reference the GPU's pass is checked against.
// A cell runs its parent's list once at its centre c and prunes what cannot change the distance anywhere in it, h
// its half diagonal, from the values there: a child's least is its value at c less its Lipschitz constant times h,
// the distance so far's most its value at c plus its constant times h.
//   A union's child (or a cutter) is pruned where its least, less the margin k, clears the most so far (its sphere's
//   distance less h bounds it before it is run; the centre runs every child that bound keeps, as a point would skip
//   it, so that its value can prune it).
//   Where a union's child, plus k, is below the least so far, everything before it in the union is pruned: its first
//   child leaves FAR, so the child's combination answers the child alone.
//   In a union taking the plain minimum (no blend), whose order cannot matter, a child is pruned where its least clears
//   the most of any other child.
// A blend's weight is then exactly 0 or 1 at every point of the cell, so the cell answers as the whole program does,
// bit for bit. A bound whose constants are unknown is never pruned, nor anything it guards.
import { decode } from '../evaluate.js'
import { FAR, LIPSCHITZ_UNKNOWN, REGISTERS } from '../program.js'
import { HEADER_TEXELS, WIDTH, bitsOf, noCells } from './cells.js'

/** program: compile()'s; region: a sphere [x, y, z, r] whose cube holds n cells a side, each splitting into split
 * cells a side, depth times over where it may hold the surface → cells.js's, at most `rows` texels of WIDTH tall: past
 * that a near cell keeps its parent's list and is not split.
 * A program whose Lipschitz constant is unknown is not pruned. */
export function pruneCells(program, options = {}) {
  let cells
  for (cells of pruneLevels(program, options));
  return cells
}

/** pruneCells' cells after each level in turn, coarsest first, each whole in itself */
export function* pruneLevels(program, { region = program.bound, n = 4, split = 4, depth = 3, rows = 8192 } = {}) {
  const lipschitz = program.lipschitz
  if (!region || lipschitz >= LIPSCHITZ_UNKNOWN) return yield noCells(program.length)
  const steps = decode(program)
  const run = centreRun(steps)
  const mask = new Uint32Array(Math.ceil(program.bounds / 32))
  const records = []
  const pool = [0, program.length]
  // whether the texture would overflow: the records made and to make, this level's and the children planned
  let planned = 0
  const full = (entries = 0) => HEADER_TEXELS + records.length + planned + (pool.length + entries) / 4 > WIDTH * rows - 1
  const packed = () => {
    const poolTexel = HEADER_TEXELS + records.length
    const cells = new Uint32Array(4 * WIDTH * Math.ceil((poolTexel + pool.length / 4) / WIDTH))
    region.forEach((v, i) => (cells[i] = bitsOf(v)))
    cells.set([n, split, bitsOf(lipschitz), poolTexel], 4)
    records.forEach((r, i) => cells.set(r, 4 * (HEADER_TEXELS + i)))
    cells.set(pool, 4 * poolTexel)
    return cells
  }
  // each cell to make: its parent's list, its low corner and side
  let level = []
  const [x0, y0, z0, half] = region.map(Math.fround)
  const top = (2 * half) / n
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) level.push({ list: [0, program.length], first: 0, low: [x0 - half + x * top, y0 - half + y * top, z0 - half + z * top], side: top })
  for (let d = 0; level.length; d++) {
    const next = []
    planned = level.length
    for (const cell of level) {
      planned--
      const record = records.length
      const h = (cell.side * Math.sqrt(3)) / 2
      const centre = cell.side / 2
      mask.fill(0)
      const distance = run(cell.list, cell.low[0] + centre, cell.low[1] + centre, cell.low[2] + centre, h, mask)
      const far = Math.abs(distance) > 2 * lipschitz * h
      const list = far ? [] : pruned(steps, cell.list, mask)
      if (far) records.push([bitsOf(distance), 0, 0, 0])
      else if (full(list.length)) records.push([bitsOf(distance), cell.first, cell.list.length, 0])
      else {
        records.push([bitsOf(distance), pool.length, list.length, 0])
        for (const e of list) pool.push(e)
        if (d < depth && !full()) {
          next.push({ ...cell, record, list, first: pool.length - list.length })
          planned += split ** 3
        }
      }
    }
    yield packed()
    level = []
    for (const parent of next) {
      records[parent.record][3] = HEADER_TEXELS + records.length + level.length
      const side = parent.side / split
      for (let z = 0; z < split; z++)
        for (let y = 0; y < split; y++)
          for (let x = 0; x < split; x++) level.push({ list: parent.list, first: parent.first, low: [parent.low[0] + x * side, parent.low[1] + y * side, parent.low[2] + z * side], side })
    }
  }
}

const has = (mask, index) => (mask[index >> 5] >>> (index & 31)) & 1

/** a list less what the mask prunes: its ranges cut around each pruned bound, a pruned first left as [first, 0] */
export function pruned(steps, list, mask) {
  const out = []
  const range = (start, end) => {
    if (start >= end) return
    if (out.length && out[out.length - 1] === start) out[out.length - 1] = end
    else out.push(start, end)
  }
  let at = 0
  for (let r = 0; r < list.length; r += 2) {
    const from = steps.byTexel[list[r]]
    if (list[r + 1] === 0) {
      if (from >= at) {
        out.push(list[r], 0)
        at = steps[from].past
      }
      continue
    }
    const end = steps.byTexel[list[r + 1]]
    at = Math.max(at, from)
    let start = at
    while (at < end) {
      const s = steps[at]
      if (s.kind === 'bound' && has(mask, s.index)) {
        if (start < at) range(steps[start].texel, s.texel)
        if (s.first) out.push(s.texel, 0)
        at = start = s.past
      } else at++
    }
    if (start < end) range(steps[start].texel, list[r + 1])
  }
  return out
}

const [BOUNDING, FIRSTING, WARP, SHAPE, COMBINE, MODIFY] = [0, 1, 2, 3, 4, 5]
const KINDS = { warp: WARP, shape: SHAPE, combine: COMBINE }

/** the program's steps at a cell's centre x, y, z along a list, setting in mask each bound pruned over the cell (h its
 * half diagonal); answers the centre's distance */
export function centreRun(steps) {
  const count = steps.length
  const kinds = new Uint8Array(count)
  // each step's function with its arguments bound, so a run passes no spread
  const calls = new Array(count).fill(null)
  for (let i = 0; i < count; i++) {
    const s = steps[i]
    kinds[i] = s.kind === 'bound' ? (s.first ? FIRSTING : BOUNDING) : (KINDS[s.kind] ?? MODIFY)
    const v = s.args ?? []
    if (s.kind === 'shape') {
      const [a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15] = v
      const { fn, scale } = s
      calls[i] = (x, y, z) => fn(x, y, z, a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15) * scale
    } else if (s.kind === 'warp') {
      const [a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15] = v
      const { fn } = s
      calls[i] = (out, x, y, z) => fn(out, x, y, z, a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15)
    } else if (s.kind === 'combine') {
      const { fn, c } = s
      calls[i] = s.takesK ? (d1, d2) => fn(d1, d2, c) : (d1, d2) => fn(d1, d2)
    } else if (s.kind !== 'bound') {
      const [a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15] = v
      const { fn } = s
      calls[i] = (d) => fn(d, a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15)
    }
  }
  // each step's fields as flat arrays, read without a lookup on objects of many shapes
  const field = (name, Type = Float64Array) => Type.from(steps, (s) => s[name] ?? 0)
  const [A, B, past, index, union] = ['a', 'b', 'past', 'index', 'union'].map((name) => field(name, Int32Array))
  const [C, sign, lipschitz, soFarSlope] = ['c', 'sign', 'lipschitz', 'soFar'].map((name) => field(name))
  // combinations taking the plain minimum, exact in any order
  const minimum = Uint8Array.from(steps, (s) => s.name === 'opUnion' || (s.name === 'opSmoothUnion' && s.c === 0))
  const sphere = Float64Array.from(steps.flatMap((s) => (s.kind === 'bound' ? s.args : [0, 0, 0, 0])))
  const point = new Float64Array(3 * REGISTERS)
  const distance = new Float64Array(REGISTERS)
  const out = new Float64Array(3)
  // the bounds open around the step being run: each one's step and the distance so far before it
  const openStep = new Int32Array(count)
  const openSoFar = new Float64Array(count)
  const openSingle = new Uint8Array(count)
  // each union's reset so far: the bound index its range reaches, and the open bounds it kept
  const bounds = steps.reduce((n, s) => (s.kind === 'bound' ? Math.max(n, s.index + 1) : n), 0)
  const resetTo = new Int32Array(bounds).fill(-1)
  const kept = Array.from({ length: bounds }, () => [])
  const touched = []
  // each child of a minimum union run here: its union, bound index, least and most over the cell
  const childUnion = new Int32Array(bounds)
  const childIndex = new Int32Array(bounds)
  const childLeast = new Float64Array(bounds)
  const childMost = new Float64Array(bounds)
  const minimumUnion = new Uint8Array(bounds)
  // each union's lowest and next lowest most among its children, and which child is lowest
  const [lowest, next] = [new Float64Array(bounds), new Float64Array(bounds)]
  const lowestAt = new Int32Array(bounds)
  const seen = new Int32Array(bounds)
  let runs = 0
  return (list, x, y, z, h, mask) => {
    point[0] = x
    point[1] = y
    point[2] = z
    let open = 0
    let other = 0
    let children = 0
    const child = (u, i, value) => {
      childUnion[children] = u
      childIndex[children] = index[i]
      childLeast[children] = value - lipschitz[i] * h
      childMost[children++] = value + lipschitz[i] * h
    }
    for (const u of touched) resetTo[u] = -1
    touched.length = 0
    const prune = (index) => (mask[index >> 5] |= 1 << (index & 31))
    const keep = (index) => (mask[index >> 5] &= ~(1 << (index & 31)))
    const closeTo = (at) => {
      while (open && past[openStep[open - 1]] <= at) {
        open--
        const i = openStep[open]
        if (kinds[i] === FIRSTING) {
          child(index[i], i, distance[A[i]])
          continue
        }
        if (openSingle[open] && distance[other] - lipschitz[i] * h - C[i] > openSoFar[open] + soFarSlope[i] * h) prune(index[i])
      }
    }
    // whether the child whose region ends at this combination is below all before it, throughout
    const resets = (at, b) => {
      if (!open) return false
      const i = openStep[open - 1]
      if (union[i] < 0 || past[i] !== at + 1) return false
      return distance[A[i]] - soFarSlope[i] * h - C[i] > distance[b] + lipschitz[i] * h
    }
    // prunes a union's bounds before index but those open now; a later reset extends the range of an earlier one
    const reset = (first, to) => {
      let from = resetTo[first]
      if (from < 0) {
        from = first
        kept[first].length = 0
        touched.push(first)
      }
      for (let i = from; i < to; i++) prune(i)
      for (const k of kept[first]) prune(k)
      resetTo[first] = to
      kept[first].length = 0
      for (let o = 0; o < open; o++) {
        const i = index[openStep[o]]
        keep(i)
        if (i >= first && i < to) kept[first].push(i)
      }
    }
    // each minimum union's children whose least clears another child's most
    const pruneMinimumUnions = (count) => {
      runs++
      for (let c = 0; c < count; c++) {
        const u = childUnion[c]
        if (seen[u] !== runs) [seen[u], lowest[u], next[u], lowestAt[u]] = [runs, Infinity, Infinity, -1]
        if (childMost[c] < lowest[u]) [next[u], lowest[u], lowestAt[u]] = [lowest[u], childMost[c], c]
        else if (childMost[c] < next[u]) next[u] = childMost[c]
      }
      for (let c = 0; c < count; c++) {
        const u = childUnion[c]
        if (minimumUnion[u] && childLeast[c] > (c === lowestAt[u] ? next[u] : lowest[u])) prune(childIndex[c])
      }
    }
    let at = 0
    for (let r = 0; r < list.length; r += 2) {
      const from = steps.byTexel[list[r]]
      if (list[r + 1] === 0) {
        if (from >= at) {
          closeTo(from)
          minimumUnion[index[from]] = 1
          distance[A[from]] = FAR
          at = past[from]
        }
        continue
      }
      const end = steps.byTexel[list[r + 1]]
      for (at = Math.max(at, from); at < end; ) {
        closeTo(at)
        const kind = kinds[at]
        if (kind === FIRSTING) {
          minimumUnion[index[at]] = 1
          openStep[open] = at
          openSingle[open++] = 0
          at++
        } else if (kind === BOUNDING) {
          const soFar = sign[at] * distance[A[at]]
          const dx = x - sphere[4 * at]
          const dy = y - sphere[4 * at + 1]
          const dz = z - sphere[4 * at + 2]
          if (Math.sqrt(dx * dx + dy * dy + dz * dz) - sphere[4 * at + 3] - h - C[at] > soFar + soFarSlope[at] * h) {
            prune(index[at])
            at = past[at]
          } else {
            openStep[open] = at
            openSoFar[open] = soFar
            openSingle[open] = kinds[at + 1] === BOUNDING ? 0 : 1
            open++
            at++
          }
        } else {
          const a = A[at]
          const b = B[at]
          if (kind === SHAPE) distance[a] = calls[at](point[3 * b], point[3 * b + 1], point[3 * b + 2])
          else if (kind === WARP) {
            calls[at](out, point[3 * b], point[3 * b + 1], point[3 * b + 2])
            point[3 * a] = out[0]
            point[3 * a + 1] = out[1]
            point[3 * a + 2] = out[2]
          } else if (kind === COMBINE) {
            if (resets(at, b)) {
              const i = openStep[open - 1]
              reset(union[i], index[i])
            }
            const i = open ? openStep[open - 1] : -1
            if (i >= 0 && union[i] >= 0 && past[i] === at + 1) {
              if (minimum[at]) child(union[i], i, distance[b])
              else minimumUnion[union[i]] = 0
            }
            distance[a] = calls[at](distance[a], distance[b])
            other = b
          } else distance[a] = calls[at](distance[a])
          at++
        }
      }
    }
    closeTo(Infinity)
    pruneMinimumUnions(children)
    return distance[0]
  }
}
