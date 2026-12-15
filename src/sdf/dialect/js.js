// Scalar JS for the SDF dialect: every vector becomes a local a lane, so a function runs on the CPU without making an
// object. A function returning a vector writes it into its first argument, out, and returns that.
import { SIZE, isVector } from './compile.js'

const LANES = 'xyzw'
export const PRELUDE = `const clamp = (x, a, b) => Math.min(Math.max(x, a), b)
const mix = (a, b, t) => a * (1 - t) + b * t
const step = (e, x) => (x < e ? 0 : 1)
const fract = (x) => x - Math.floor(x)
const { abs, sign, sqrt, sin, cos, acos, round, floor, exp, log, min, max, pow } = Math`

/** A module's functions as one JS module's source. */
export function printJsModule(module, names = null) {
  const scratch = []
  const constants = module.constants.map((c) => `const ${c.name} = ${c.value}`)
  const functions = module.functions.filter((f) => !names || names.has(f.name)).map((f) => printJsFunction(f, scratch))
  return [PRELUDE, ...constants, ...scratch, ...functions].join('\n')
}

function printJsFunction(fn, scratch) {
  const lanes = new Map()
  const params = fn.params.flatMap((p) => {
    lanes.set(p.name, p.type)
    return isVector(p.type) ? laneNames(p.name, p.type) : [p.name]
  })
  const vectorOut = isVector(fn.returns)
  const state = { temps: 0, lanes, scratch, out: vectorOut }
  const body = statements(fn.node.body.body, state, 1)
  return `export function ${fn.name}(${[...(vectorOut ? ['out'] : []), ...params].join(', ')}) {\n${body.join('\n')}\n}`
}

const laneNames = (name, type) => Array.from({ length: SIZE[type] }, (_, i) => `${name}_${LANES[i] ?? i}`)

function statements(list, state, depth) {
  const pad = '  '.repeat(depth)
  const out = []
  const emit = (line) => out.push(pad + line)
  for (const s of list) {
    switch (s.type) {
      case 'VariableDeclaration':
        for (const d of s.declarations) {
          const v = value(d.init, state, emit)
          state.lanes.set(d.id.name, d.t)
          const names = isVector(d.t) ? laneNames(d.id.name, d.t) : [d.id.name]
          emit(`${s.kind === 'let' ? 'let' : 'const'} ${names.map((n, i) => `${n} = ${v[i]}`).join(', ')}`)
        }
        break
      case 'ExpressionStatement': {
        const e = s.expression
        const target = e.left.type === 'Identifier' ? e.left : e.left.object
        const type = state.lanes.get(target.name)
        const all = isVector(type) ? laneNames(target.name, type) : [target.name]
        const names = e.left.type === 'Identifier' ? all : e.left.lanes.map((i) => all[i])
        const rhs = e.operator === '=' ? e.right : { ...e, type: 'BinaryExpression', operator: e.operator.slice(0, -1) }
        // (the right side made whole before any lane is written: q = q.yzx)
        const v = hoist(value(rhs, state, emit), state, emit, names.length > 1)
        names.forEach((n, i) => emit(`${n} = ${v[i]}`))
        break
      }
      case 'IfStatement': {
        const [test] = value(s.test, state, emit)
        const body = (b) => statements(b.type === 'BlockStatement' ? b.body : [b], state, depth + 1).join('\n')
        out.push(`${pad}if (${test}) {\n${body(s.consequent)}\n${pad}}${s.alternate ? ` else {\n${body(s.alternate)}\n${pad}}` : ''}`)
        break
      }
      case 'ReturnStatement': {
        const v = value(s.argument, state, emit)
        if (state.out) {
          v.forEach((c, i) => emit(`out[${i}] = ${c}`))
          emit('return out')
        } else emit(`return ${v[0]}`)
        break
      }
      case 'BlockStatement':
        out.push(...statements(s.body, state, depth))
        break
    }
  }
  return out
}

// (a vector's lanes made locals unless each is a name or a number already)
const simple = (c) => /^-?[\w.]+$/.test(c)
function hoist(v, state, emit, always = false) {
  if (v.length === 1 && !always) return v
  if (!always && v.every(simple)) return v
  const t = `t${state.temps++}`
  const names = v.map((_, i) => `${t}_${LANES[i]}`)
  emit(`const ${names.map((n, i) => `${n} = ${v[i]}`).join(', ')}`)
  return names
}

const BINARY = new Set(['+', '-', '*', '/'])

/** The lanes of an expression's value, as JS expressions (a scalar's one). */
function value(e, state, emit) {
  const v = (x) => value(x, state, emit)
  const vec = (x) => hoist(v(x), state, emit)
  const n = SIZE[e.t] ?? 1
  const spread = (x, k) => (x.length === 1 ? Array(k).fill(x[0]) : x)
  switch (e.type) {
    case 'NumericLiteral':
      return [String(e.value)]
    case 'BooleanLiteral':
      return [String(e.value)]
    case 'Identifier': {
      const type = state.lanes.get(e.name)
      return type && isVector(type) ? laneNames(e.name, type) : [e.name]
    }
    case 'UnaryExpression':
      return v(e.argument).map((c) => `${e.operator}${simple(c) ? c : `(${c})`}`)
    case 'BinaryExpression': {
      if (!BINARY.has(e.operator)) {
        const op = e.operator.replace(/^==$/, '===').replace(/^!=$/, '!==')
        return [`(${v(e.left)[0]} ${op} ${v(e.right)[0]})`]
      }
      if (e.left.t === 'mat4') {
        const m = v(e.left)
        const x = vec(e.right)
        return hoist([0, 1, 2, 3].map((i) => `(${x.map((c, j) => `${m[4 * j + i]} * ${c}`).join(' + ')})`), state, emit)
      }
      const a = spread(v(e.left), n)
      const b = spread(v(e.right), n)
      return hoist(a.map((c, i) => `(${c} ${e.operator} ${b[i]})`), state, emit)
    }
    case 'LogicalExpression':
      return [`(${v(e.left)[0]} ${e.operator} ${v(e.right)[0]})`]
    case 'ConditionalExpression': {
      const [test] = hoist(v(e.test), state, emit, n > 1)
      const a = v(e.consequent)
      const b = v(e.alternate)
      return hoist(a.map((c, i) => `(${test} ? ${c} : ${b[i]})`), state, emit)
    }
    case 'MemberExpression': {
      const o = vec(e.object)
      return e.lanes.map((i) => o[i])
    }
    case 'CallExpression':
      return callValue(e, state, emit, v, vec, spread, n)
  }
  throw new Error(`cannot lower ${e.type}`)
}

function callValue(e, state, emit, v, vec, spread, n) {
  const name = e.callee.name
  if (e.kind === 'construct') {
    const flat = e.arguments.flatMap((a) => v(a))
    return e.t === 'mat4' ? flat : hoist(spread(flat, n), state, emit)
  }
  if (e.kind === 'lanewise') {
    const args = e.arguments.map((a) => spread(v(a), n))
    return hoist(Array.from({ length: n }, (_, i) => `${name}(${args.map((a) => a[i]).join(', ')})`), state, emit)
  }
  if (e.kind === 'reduce') {
    const [a, b] = e.arguments.map(vec)
    if (name === 'length') return [`sqrt(${a.map((c) => `${c} * ${c}`).join(' + ')})`]
    if (name === 'dot') return [`(${a.map((c, i) => `${c} * ${b[i]}`).join(' + ')})`]
    return [`sqrt(${a.map((c, i) => `(${c} - ${b[i]}) * (${c} - ${b[i]})`).join(' + ')})`]
  }
  if (e.kind === 'keep') {
    const [a, b] = e.arguments.map(vec)
    if (name === 'cross') return hoist([`${a[1]} * ${b[2]} - ${a[2]} * ${b[1]}`, `${a[2]} * ${b[0]} - ${a[0]} * ${b[2]}`, `${a[0]} * ${b[1]} - ${a[1]} * ${b[0]}`], state, emit)
    const [l] = hoist([`sqrt(${a.map((c) => `${c} * ${c}`).join(' + ')})`], state, emit, true)
    return hoist(a.map((c) => `${c} / ${l}`), state, emit)
  }
  const args = e.arguments.flatMap((a) => v(a))
  if (!isVector(e.t)) return [`${name}(${args.join(', ')})`]
  const s = `_s${state.scratch.length}`
  state.scratch.push(`const ${s} = new Float64Array(${n})`)
  emit(`${name}(${[s, ...args].join(', ')})`)
  return hoist(Array.from({ length: n }, (_, i) => `${s}[${i}]`), state, emit, true)
}
