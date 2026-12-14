// Ports the test scenes of Lipschitz Pruning (JSON trees) and Sphere Carving (C++ functions, rebuilt here as trees)
// to the editor's scene format, one module each under src/lib/scenes/imported, with index.js exporting IMPORTED.
// node scripts/import-scenes.mjs <LipschitzPruning clone> <SphereCarvingRelease clone>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [lpDir, scDir] = process.argv.slice(2)
if (!lpDir || !scDir) throw new Error('usage: node scripts/import-scenes.mjs <LipschitzPruning> <SphereCarvingRelease>')
const outDir = resolve(import.meta.dirname, '../src/lib/scenes/imported')
mkdirSync(outDir, { recursive: true })

const f32 = Math.fround
const shape = (op, args, material, modifiers = []) => ({ op, args, material, modifiers })
const combine = (op, args, children, modifiers = []) => ({ op, args, material: {}, modifiers, children })
const rgb = ([r, g, b]) => ({ r, g, b, a: 1 })

// Lipschitz Pruning: binary trees with a world-to-local matrix (rows of 3x4) on every node

const OPS = { union: ['opUnion', 'opSmoothUnion'], sub: ['opSubtract', 'opSmoothSubtract'], inter: ['opIntersect', 'opSmoothIntersect'] }
const IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]

// a times b, both rows of 3x4 affine maps
const times = (a, b) =>
  [0, 1, 2].flatMap((r) =>
    [0, 1, 2, 3].map((c) => f32(a[4 * r] * b[c] + a[4 * r + 1] * b[4 + c] + a[4 * r + 2] * b[8 + c] + (c === 3 ? a[4 * r + 3] : 0))),
  )

// the blend radius as the source packs it, its three low bits cleared
function packedK(k) {
  const view = new DataView(new ArrayBuffer(4))
  view.setFloat32(0, k)
  view.setUint32(0, view.getUint32(0) & ~7)
  return view.getFloat32(0)
}

// a box's corner radii through the source's 8-bit packing and unpacking
function corners(sides, bevel) {
  const encode = f32(Math.max(f32(sides[0]), f32(sides[2])) * 2)
  let bits = 0
  bevel.forEach((c, i) => (bits = (bits | (Math.trunc(f32(f32(f32(f32(c) * 255) * 2) / encode)) << (8 * i))) >>> 0))
  const half = sides.map((s) => f32(f32(s) * 0.5))
  const decode = f32(Math.max(half[0], half[2]) * 2)
  return [0, 1, 2, 3].map((i) => f32(f32(f32(((bits >>> (8 * i)) & 0xff) * decode) / 255) / 2))
}

function placement(m) {
  if (m.every((v, i) => v === IDENTITY[i])) return []
  if ([0, 1, 2, 4, 5, 6, 8, 9, 10].every((i) => m[i] === IDENTITY[i])) return [{ op: 'opTranslate', args: { t: [-m[3], -m[7], -m[11]] } }]
  return [{ op: 'opTransform', args: { transform: [m[0], m[4], m[8], 0, m[1], m[5], m[9], 0, m[2], m[6], m[10], 0, m[3], m[7], m[11], 1] } }]
}

function primitive(j, m) {
  const material = rgb(j.color)
  const modifiers = placement(m)
  if (j.primitiveType === 'sphere') return shape('sdSphere', { r: f32(j.radius) }, material, modifiers)
  if (j.primitiveType === 'cylinder') return shape('sdVerticalCylinder', { h: f32(f32(j.height) / 2), r: f32(j.radius) }, material, modifiers)
  if (j.primitiveType === 'cone') return shape('sdLpCone', { r: f32(j.radius), h: f32(f32(j.height) * 0.5) }, material, modifiers)
  if (j.primitiveType === 'box') {
    const b = j.sides.map((s) => f32(f32(s) * 0.5))
    return shape('sdLpBox', { b, r: corners(j.sides, j.bevel), e: [f32(j.round_x), f32(j.round_y)] }, material, modifiers)
  }
  throw new Error(`no primitive ${j.primitiveType}`)
}

// a chain of one operation with one blend, nested on the left, is that operation folded across its children
function lpTree(j, parent = IDENTITY) {
  const m = times(parent, j.matrix.map(f32))
  if (j.nodeType === 'primitive') return primitive(j, m)
  const k = packedK(j.blendRadius)
  const op = OPS[j.blendMode][k === 0 ? 0 : 1]
  const left = lpTree(j.leftChild, m)
  const right = lpTree(j.rightChild, m)
  const args = k === 0 ? {} : { k }
  const folds = left.op === op && left.args.k === args.k && !left.modifiers.length
  return combine(op, args, [...(folds ? left.children : [left]), right])
}

// Sphere Carving: its shapes in src/code/src/sdf.cpp, as trees of the same operations

const GREY = { r: 0.8, g: 0.8, b: 0.8, a: 1 }
const at = (t) => ({ op: 'opTranslate', args: { t } })
const z = [0, 0, 1]
const sphere = (c, r) => shape('sdSphere', { r }, GREY, c ? [at(c)] : [])
const box = (b, c) => shape('sdBox', { b }, GREY, c ? [at(c)] : [])
const cylinderZ = (a, r, l) => shape('sdCylinder', { a, b: a.map((v, i) => f32(f32(v) + f32(z[i] * l))), r }, GREY)
// a torus about z through c: the source's ring is in the plane normal to its axis
const torusZ = (c, R, r) => shape('sdTorus', { R, r }, GREY, [at(c), { op: 'op90RotateX', args: {} }])
const affine = (r0, r1, r2) => ({ op: 'opAffine', args: { r0, r1, r2 } })
const plane = (n, h) => shape('sdPlane', { n, h }, GREY)
const torus = (R, r, map) => shape('sdTorus', { R, r }, GREY, [map])
const smin = (k, ...children) => combine('opScSmoothUnion', { k }, children)
const smax = (k, ...children) => combine('opScSmoothIntersect', { k }, children)
const ssub = (k, ...children) => combine('opScSmoothSubtract', { k }, children)
const polar = { op: 'opScPolarFold', args: {} }
const s5 = f32(Math.sqrt(0.5))

function cad1() {
  // q = (p.z, p.x, p.y)
  const q = { op: 'opTransform', args: { transform: [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1] } }
  const hole = (t, h, r) => shape('sdVerticalCylinder', { h, r }, GREY, t ? [q, at(t)] : [q])
  return combine('opSubtract', {}, [
    box([0.3, 0.6, 1]),
    box([0.3, 0.6, 0.1], [0.2, -0.4, 0]),
    hole(null, 0.4, 0.5),
    hole([-0.85, 0, -0.45], 4, 0.1),
    hole([0.85, 0, -0.45], 0.4, 0.1),
    hole([-0.85, 0, 0.45], 0.4, 0.1),
    hole([0.85, 0, 0.45], 0.4, 0.1),
  ])
}

function cad2() {
  const cylinders = (a, l, ri, re, e) => shape('sdScCylinders', { a, axis: z, l, ri, re, e }, GREY, [polar])
  const tubular = (a, mr, ht, l) => shape('sdScTubular', { a, axis: z, mr, ht, l }, GREY)
  const A = combine('opSubtract', {}, [cylinderZ([0, 0, -0.8], 9, 6.1), torusZ([0, 0, 5], 9, 5)])
  const sub4 = shape('sdScTriangleExtrusion', { a: [3.4641, 2], b: [12.4641, 2], c: [7.9641, 9.79423], z0: 0.7, h: 3.1, g: 0.7 }, GREY, [polar])
  const sub2 = shape('sdScHub', { z0: -0.8, h: 0.8, R: 9, c: [7.79423, 4.5], r: 1.4, k: 1.4 }, GREY)
  const capsule = shape('sdCapsule', { a: [0, 0, -2], b: [0, 0, 7], r: 2 }, GREY)
  const body = combine('opSubtract', {}, [
    combine('opUnion', {}, [combine('opSubtract', {}, [A, sub4]), cylinderZ([0, 0, -1.4], 8, 1.4), sub2]),
    capsule,
  ])
  const rim = combine('opSubtract', {}, [
    combine('opUnion', {}, [tubular([0, 0, 4.8], 3.65, 0.65, 0.5), tubular([0, 0, 5.3], 4.7, 0.8, 0.5)]),
    torusZ([0, 0, 5.4], 3.7, 0.1),
  ])
  return combine(
    'opSubtract',
    {},
    [combine('opUnion', {}, [body, rim]), cylinders([4.8, 0, 5.6], 0.3, 0.2, 0.3, 0.2), cylinders([7.79423, 4.5, -0.4], 0.5, 0.3, 0.4, 0.2)],
    [{ op: 'opScale', args: { s: 1 / 6 } }],
  )
}

function teapot() {
  const nose = smax(
    0.075,
    smax(0.1, shape('sdScWaveShell', { r: 0.3, a: -0.18, f: 1.6, ph: 0.5, t: 0.05 }, GREY), plane([0, -1, 0], -1)),
    plane([0, 1, 0], -0.85),
  )
  nose.modifiers = [affine([1, 0, 0, 0], [0, s5, s5, -1.6], [0, -s5, s5, -1.1]), { op: 'opScWaveZ', args: { o: 0.8, f: 3.6, a: 0.15 } }]
  const slab = plane([0, 1, 0], -1)
  slab.modifiers = [{ op: 'opSymmetryY', args: {} }]
  let v = smax(0.3, shape('sdScWave', { r: 1.2, a: 0.4, f: 1.5, ph: 2 }, GREY), slab)
  v = smin(0.25, v, torus(0.8, 0.1, affine([0, 1.2, 0.3, 0.2], [0.75, 0, 0, 0], [0, 0.2, 1, 1.25])))
  v = smin(0.32, v, sphere([0, 1.1, -1.8], 0.05))
  v = smin(0.2, v, nose)
  v = ssub(0.1, v, ssub(0.2, shape('sdScWave', { r: 0.95, a: 0.5, f: 1.4, ph: 2 }, GREY), plane([0, 1, 0], 0.8)))
  v = ssub(0.1, v, sphere([0, -0.15, 1.5], 0.12))
  v = smin(0.1, v, torus(0.9, 0.075, at([0, 0.95, 0])))
  v = smin(0.15, v, torus(1.15, 0.05, at([0, -1.05, 0])))
  let lid = sphere([0, 0.55, 0], 1.4)
  lid = smin(0.1, lid, torus(0.2, 0.08, affine([0, 1, 0, -2], [1, 0, 0, 0], [0, 0, 1, 0])))
  lid = ssub(0.1, lid, sphere([0, 0.55, 0], 1.3))
  lid = smax(0.1, lid, sphere([0, 2.5, 0], 1.3))
  lid = ssub(0.05, lid, shape('sdInfiniteCylinder', { c: [0.25, 0.35, 0.05] }, GREY))
  lid = smin(0.2, lid, torus(0.72, 0.065, affine([1, 0, 0, 0], [0, 0.75, 0, -1.45 * 0.75], [0, 0, 1, 0])))
  lid.modifiers = [at([0, 0.06, 0])]
  // the source's p = (x, z, y) / 0.5 and distance * 0.5 * 0.8: (x, z, y) * 0.8, then a scale of 0.4
  return combine('opUnion', {}, [v, lid], [affine([0.8, 0, 0, 0], [0, 0, 0.8, 0], [0, 0.8, 0, 0]), { op: 'opScale', args: { s: 0.4 } }])
}

const SC_SPHERES = [
  [[0.2, 0.3, 0.5], 0.15],
  [[0.3, -0.3, 0.1], 0.1],
  [[-0.2, 0, -0.4], 0.2],
  [[-0.4, -0.6, -0.2], 0.05],
]

const MIT = (who) =>
  `Licence: MIT. Copyright ${who}.\n` +
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated\n' +
  'documentation files (the "Software"), to deal in the Software without restriction, including without limitation the\n' +
  'rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit\n' +
  'persons to whom the Software is furnished to do so, subject to the following conditions:\n' +
  'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the\n' +
  'Software.\n' +
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE\n' +
  'WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR\n' +
  'COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR\n' +
  'OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.'
const LP_REPO = 'Lipschitz Pruning (github.com/wbrbr/LipschitzPruning)'
const SC_REPO = 'Sphere Carving (github.com/H-Schott/SphereCarvingRelease), shape in src/code/src/sdf.cpp'
const CC_BY = (file) =>
  `Scene ${file} of ${LP_REPO}, by Élie Michel.\n` +
  'Licence: CC-BY 4.0 (creativecommons.org/licenses/by/4.0). Changed: converted to this editor\'s scene format.'
const lpScene = (file) => ({ tree: lpTree(JSON.parse(readFileSync(join(lpDir, 'scenes', file), 'utf8'))), source: file })

const SCENES = {
  LpTest: { ...lpScene('test.json'), header: `Scene test.json of ${LP_REPO}.\n${MIT('2025 Wilhem Barbier')}` },
  LpTrees: { ...lpScene('trees.json'), header: CC_BY('trees.json') },
  LpMonument: { ...lpScene('monument.json'), header: CC_BY('monument.json') },
  LpMolecule: {
    ...lpScene('molecule.json'),
    header:
      `Scene molecule.json of ${LP_REPO}, borrowed there from Segment Tracing Using Local Lipschitz Bounds\n` +
      '(Galin, Guérin, Paris, Peytavie, Computer Graphics Forum 39(2), 2020). The source states no licence for it.',
  },
  ScSphere: { tree: sphere(null, 1) },
  ScSpheres: { tree: combine('opUnion', {}, SC_SPHERES.map(([c, r]) => sphere(c, r))) },
  ScBox: { tree: box([0.3, 0.6, 1]) },
  ScCylinder: { tree: shape('sdVerticalCylinder', { h: 1, r: 0.3 }, GREY) },
  ScCad1: { tree: cad1() },
  ScCad2: { tree: cad2() },
  ScTeapot: { tree: teapot() },
}
for (const [name, s] of Object.entries(SCENES)) if (name.startsWith('Sc')) s.header = `${name.slice(2)} of ${SC_REPO}.\n${MIT('(c) 2023 Schott')}`

if (!existsSync(join(scDir, 'src/code/src/sdf.cpp'))) throw new Error(`no Sphere Carving sources in ${scDir}`)
const comment = (text) => text.split('\n').map((l) => `// ${l}`.trimEnd()).join('\n')
for (const [name, { tree, header }] of Object.entries(SCENES)) {
  writeFileSync(join(outDir, `${name}.js`), `${comment(header)}\n// Written by scripts/import-scenes.mjs.\nexport const ${name} = ${JSON.stringify(tree)}\n`)
}
const names = Object.keys(SCENES)
writeFileSync(
  join(outDir, 'index.js'),
  `// Scenes ported from Lipschitz Pruning and Sphere Carving by scripts/import-scenes.mjs: licences in each module.\n` +
    names.map((n) => `import { ${n} } from './${n}.js'`).join('\n') +
    `\n\nexport const IMPORTED = { ${names.join(', ')} }\n`,
)
console.log(`imported ${names.length} scenes to ${outDir}`)
