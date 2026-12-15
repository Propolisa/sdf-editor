// Prints the SDF op library (src/sdf/ops, written once in the dialect) and the gradients of those safe for collision
// (src/sdf/gradients) to WGSL, GLSL, scalar JS and C# in src/sdf/gen.
// node scripts/build-sdf.mjs [--check] (--check fails when a generated file is stale)
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { readModule, printModule } from '../src/sdf/dialect/compile.js'
import { wgsl } from '../src/sdf/dialect/wgsl.js'
import { glsl } from '../src/sdf/dialect/glsl.js'
import { printJsModule, printScalarModule } from '../src/sdf/dialect/js.js'
import { CS } from '../src/sdf/dialect/cs.js'

const root = resolve(import.meta.dirname, '..')
const opsDir = join(root, 'src/sdf/ops')
const gradientsDir = join(root, 'src/sdf/gradients')
const genDir = join(root, 'src/sdf/gen')
const check = process.argv.includes('--check')
const header = (from) => `// Generated from src/sdf/${from} by scripts/build-sdf.mjs: do not edit.\n`
let stale = []

const write = (file, text) => {
  const path = join(genDir, file)
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== text) stale.push(file)
  } else writeFileSync(path, text)
}

const table = []
const sources = [
  ...readdirSync(opsDir).filter((f) => f.endsWith('.js')).map((f) => [opsDir, f, f.replace(/\.js$/, ''), true]),
  ...readdirSync(gradientsDir).filter((f) => f.endsWith('.js')).map((f) => [gradientsDir, f, `${f.replace(/\.js$/, '')}-gradients`, false]),
]
for (const [dir, file, name, ops] of sources) {
  const module = readModule(readFileSync(join(dir, file), 'utf8'))
  const from = `${ops ? 'ops' : 'gradients'}/${file}`
  const source = (print) => {
    const { constants, functions } = print(module)
    const entries = module.functions.map((f, i) => `  ${f.name}: { code: ${JSON.stringify(functions[i])}, uses: ${JSON.stringify([...f.uses])} },`)
    return `${header(from)}export const CONSTANTS = ${JSON.stringify(constants.join('\n'))}\nexport const FUNCTIONS = {\n${entries.join('\n')}\n}\n`
  }
  write(`${name}.wgsl.js`, source((m) => printModule(m, wgsl)))
  write(`${name}.glsl.js`, source((m) => printModule(m, glsl)))
  write(`${name}.cs.js`, source((m) => printScalarModule(m, CS)))
  write(`${name}.cpu.js`, `${header(from)}${printJsModule(module)}\n`)
  const signatures = module.functions
    .filter((f) => f.exported)
    .map((f) => `  ${f.name}: { params: ${JSON.stringify(f.params)}, returns: '${f.returns}' },`)
  if (ops) for (const f of module.functions.filter((f) => f.exported && !f.name.endsWith('Share'))) table.push({ ...f, file: name })
  write(`${name}.types.js`, `${header(from)}export const TYPES = {\n${signatures.join('\n')}\n}\n`)
}

// every op file's code for a target, for an interpreter of any op
const opFiles = sources.map(([, , name]) => name)
for (const target of ['wgsl', 'glsl', 'cs', 'cpu']) {
  const imports = opFiles.map((f, i) => `import * as m${i} from './${f}.${target}.js'`).join('\n')
  const value = target === 'cpu' ? `{ ${opFiles.map((_, i) => `...m${i}`).join(', ')} }` : `[${opFiles.map((_, i) => `m${i}`).join(', ')}]`
  write(`library.${target}.js`, `${header('ops/*')}${imports}\nexport const LIBRARY = ${value}\n`)
}

// drawing (src/sdf/render): for the GPU only
const renderDir = join(root, 'src/sdf/render')
for (const file of readdirSync(renderDir).filter((f) => f.endsWith('.js'))) {
  const module = readModule(readFileSync(join(renderDir, file), 'utf8'))
  const name = file.replace(/\.js$/, '')
  for (const [target, printer] of [['wgsl', wgsl], ['glsl', glsl]]) {
    const { constants, functions } = printModule(module, printer)
    write(`${name}.${target}.js`, `${header(`render/${file}`)}export const CODE = ${JSON.stringify([...constants, ...functions].join('\n'))}\n`)
  }
}

// each op's kind by its signature: a shape and a warp take p, a combination two distances, a modifier one
const kindOf = (f) =>
  f.params[0].name === 'p' ? (f.returns === 'vec3' ? 'warp' : 'shape') : f.params[0].name === 'd1' ? 'combine' : 'modify'
const rows = table.map((f, code) => {
  const params = f.params.slice(kindOf(f) === 'combine' ? 2 : 1)
  return `  ${f.name}: { code: ${code}, kind: '${kindOf(f)}', file: '${f.file}', params: ${JSON.stringify(params.map((p) => [p.name, p.type]))} },`
})
write('table.js', `// Generated from src/sdf/ops by scripts/build-sdf.mjs: do not edit.\n// Every op by name: its opcode in a program, its kind and the arguments a program stores for it.\nexport const OPS = {\n${rows.join('\n')}\n}\n`)

if (stale.length) throw new Error(`stale: ${stale.join(', ')}: run node scripts/build-sdf.mjs`)
console.log(check ? 'sdf: generated files current' : 'sdf: generated')
