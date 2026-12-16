// Each scene's program pruned per cell (src/sdf/prune) answers as the whole program does, bit for bit: distance,
// colour and id, at random points of its region and points near its surface, wherever a cell may hold the surface.
// A far cell's bound keeps the sign and is no further from the surface.
import { compile, keptBounds } from '../src/sdf/program.js'
import { decode, pointEvaluator } from '../src/sdf/evaluate.js'
import { patchCells, pruneCells } from '../src/sdf/prune/prune.cpu.js'
import { cellOf, listOf } from '../src/sdf/prune/cells.js'
import { SCENES } from '../src/lib/scenes.js'
import { IMPORTED } from '../src/lib/scenes/imported/index.js'

const UNBOUNDED_REGION = [0, 0, 0, 5]
const only = process.argv[2]
let seed = 5
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
let failed = 0
for (const [name, scene] of Object.entries({ ...SCENES, ...IMPORTED })) {
  if (only && name !== only) continue
  const program = compile(scene)
  const region = program.bound ?? UNBOUNDED_REGION
  const t0 = performance.now()
  const cells = pruneCells(program, { region })
  const ms = performance.now() - t0
  const whole = pointEvaluator(program, { colours: true })
  const pruned = pointEvaluator(program, { colours: true, cells })
  const points = []
  while (points.length < 4000) {
    const p = [0, 1, 2].map((i) => region[i] + (2 * random() - 1) * region[3])
    if (points.length < 2000 || Math.abs(whole(...p)) < 0.02 * region[3]) points.push(p)
  }
  let differ = 0
  let beyond = 0
  for (const p of points) {
    const d = whole(...p)
    const colour = [...whole.colour]
    const bound = pruned(...p)
    if (!listOf(cells, cellOf(cells, ...p).record)[1]) {
      if (Math.sign(bound) !== Math.sign(d) || Math.abs(bound) > Math.abs(d)) beyond++
    } else if (bound !== d || pruned.colour.some((v, i) => v !== colour[i])) differ++
  }
  if (differ || beyond) failed++
  const records = cells[7] - 2
  const { mean, most } = nodesPerCell(program, cells)
  console.log(`${differ || beyond ? 'FAIL' : 'ok  '} ${name.padEnd(11)} ${differ} of ${points.length} points differ, ${beyond} far bounds beyond; ${records} cells, ${(cells.length / 4 - cells[7]) * 4} pool entries; ${ms.toFixed(0)} ms; nodes a near leaf ${mean.toFixed(2)} mean, ${most} most`)
}

// cells patched after a move, cell for cell as cells pruned anew: the Axes' Z arrow moved twice, the first widening the
// region (pruned anew), the second patched
{
  const tree = structuredClone(SCENES.Axis3D)
  const moved = (n) => n.modifiers?.find((m) => m.op === 'opTranslate')?.args.t ?? n.children?.map(moved).find(Boolean)
  const t = moved(tree)
  let program = compile(tree)
  t[0] += 0.004 * program.bound[3]
  program = keptBounds(compile(tree), program)
  const cells = pruneCells(program)
  t[0] += 0.004 * program.bound[3]
  const next = keptBounds(compile(tree), program)
  const changed = Int32Array.from({ length: next.length }, (_, i) => i).filter((i) => [0, 1, 2, 3].some((k) => next.texels[4 * i + k] !== program.texels[4 * i + k]))
  const patched = patchCells(cells.slice(), next, changed)
  const difference = patched ? cellsDiffer(pruneCells(next), patched) : 'pruned anew'
  if (difference) failed++
  console.log(`${difference ? 'FAIL' : 'ok  '} patched     ${changed.length} texels changed${difference ? `: ${difference}` : ', as pruned anew'}`)
}
if (failed) process.exit(1)

// where two cells' trees first differ, cell for cell (their records and lists may lie anywhere), or ''
function cellsDiffer(a, b) {
  const [n, split] = a.subarray(4, 6)
  const walk = (ta, tb, path) => {
    const ra = a.subarray(4 * ta, 4 * ta + 4), rb = b.subarray(4 * tb, 4 * tb + 4)
    if (ra[0] !== rb[0] || ra[2] !== rb[2]) return `cell ${path}`
    for (let i = 0; i < ra[2]; i++) if (a[4 * a[7] + ra[1] + i] !== b[4 * b[7] + rb[1] + i]) return `cell ${path}'s list`
    if (!ra[3] !== !rb[3]) return `cell ${path}'s children`
    for (let i = 0; ra[3] && i < split ** 3; i++) {
      const d = walk(ra[3] + i, rb[3] + i, `${path}/${i}`)
      if (d) return d
    }
    return ''
  }
  for (let i = 0; i < n ** 3; i++) {
    const d = walk(2 + i, 2 + i, String(i))
    if (d) return d
  }
  return ''
}

// shapes and combinations in each near leaf's list (a leaf whose list is not empty and that has no children)
function nodesPerCell(program, cells) {
  const steps = decode(program)
  let total = 0
  let leaves = 0
  let most = 0
  for (let record = 2; record < cells[7]; record++) {
    const [, first, count, children] = cells.subarray(4 * record, 4 * record + 4)
    if (!count || children) continue
    const list = cells.subarray(4 * cells[7] + first, 4 * cells[7] + first + count)
    let nodes = 0
    for (let r = 0; r < list.length; r += 2) {
      if (!list[r + 1]) continue
      for (let at = steps.byTexel[list[r]]; at < steps.byTexel[list[r + 1]]; at++) nodes += steps[at].kind === 'shape' || steps[at].kind === 'combine' ? 1 : 0
    }
    total += nodes
    leaves++
    most = Math.max(most, nodes)
  }
  return { mean: leaves ? total / leaves : 0, most }
}
