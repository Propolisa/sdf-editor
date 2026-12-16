// The SDF dialect's front end: shader functions written in JS syntax (vectors with operators, swizzles, GLSL's
// builtins), typed once and printed by a target (wgsl.js, glsl.js, js.js), so a function is written once for every
// backend. A parameter's type is its default (`p = vec3`); a literal is a float; `c ? a : b` picks (both sides are
// evaluated on the GPU). Types: f32, vec2, vec3, vec4, bool, and mat4 (column-major, as GLSL's: mat4(16 numbers) * vec4).
// Loops count in floats: for (let i = 0.0; i < n; i += 1.0), with break. A function made elsewhere (a scene's
// sdfDistance) is declared by its types: const sdfDistance = external(f32, vec3).
// Runs at build time only.
import { parse } from '@babel/parser'

export const SIZE = { f32: 1, bool: 1, vec2: 2, vec3: 3, vec4: 4, mat4: 16 }
const VECTOR = { 2: 'vec2', 3: 'vec3', 4: 'vec4' }
const LANES = 'xyzw'
export const vectorOf = (n) => (n === 1 ? 'f32' : VECTOR[n])
export const isVector = (t) => SIZE[t] > 1 && t !== 'mat4'

// builtins by kind: lanewise ones take and give the widest argument's type (scalars spread over a vector's lanes)
const LANEWISE = new Set(['abs', 'sign', 'sqrt', 'sin', 'cos', 'acos', 'round', 'floor', 'fract', 'exp', 'log', 'min', 'max', 'clamp', 'mix', 'step', 'pow'])
const REDUCE = { length: 'f32', dot: 'f32', distance: 'f32' }
const KEEP = { normalize: 0, cross: 0 }

class DialectError extends Error {}
const fail = (node, message) => {
  throw new DialectError(`${message} (line ${node.loc?.start.line})`)
}

/** The module's functions in dependency order, each { name, params: [{ name, type }], returns, body, uses }, and
 * its constants { name, value }. */
export function readModule(source) {
  const ast = parse(source, { sourceType: 'module' }).program
  const functions = new Map()
  const constants = new Map()
  for (const node of ast.body) {
    const decl = node.type === 'ExportNamedDeclaration' ? node.declaration : node
    if (decl?.type === 'FunctionDeclaration') {
      const params = decl.params.map((p) => {
        if (p.type !== 'AssignmentPattern' || !(p.right.name in SIZE)) fail(p, `parameter needs a type default, as p = vec3`)
        return { name: p.left.name, type: p.right.name }
      })
      functions.set(decl.id.name, { name: decl.id.name, params, node: decl, exported: node !== decl })
    } else if (decl?.type === 'VariableDeclaration') {
      for (const d of decl.declarations) {
        if (d.init?.type === 'CallExpression' && d.init.callee.name === 'external') {
          const [returns, ...params] = d.init.arguments.map((a) => a.name)
          functions.set(d.id.name, { name: d.id.name, params: params.map((type, i) => ({ name: `a${i}`, type })), returns, external: true, uses: new Set() })
          continue
        }
        if (d.init?.type !== 'NumericLiteral' && !(d.init?.type === 'UnaryExpression' && d.init.argument.type === 'NumericLiteral'))
          fail(d, 'a module constant is a number')
        constants.set(d.id.name, { name: d.id.name, value: d.init.type === 'NumericLiteral' ? d.init.value : -d.init.argument.value })
      }
    }
  }
  const typed = new Map()
  const visit = (name, path = []) => {
    if (typed.has(name)) return
    if (functions.get(name).external) return typed.set(name, functions.get(name))
    if (path.includes(name)) throw new DialectError(`recursion through ${[...path, name].join(' > ')}`)
    const fn = functions.get(name)
    fn.uses = new Set()
    typeFunction(fn, { functions, constants, typed, need: (callee) => (visit(callee, [...path, name]), functions.get(callee).external || fn.uses.add(callee)) })
    typed.set(name, fn)
  }
  for (const name of functions.keys()) visit(name)
  return { functions: [...typed.values()].filter((f) => !f.external), constants: [...constants.values()] }
}

// ---- typing: every expression node gets .t, every function its locals and return type

function typeFunction(fn, ctx) {
  const scope = [new Map(fn.params.map((p) => [p.name, { type: p.type, param: true }]))]
  const lookup = (name, node) => {
    for (let i = scope.length - 1; i >= 0; i--) if (scope[i].has(name)) return scope[i].get(name)
    if (ctx.constants.has(name)) return { type: 'f32', constant: true }
    fail(node, `unknown name ${name}`)
  }
  fn.returns = null
  const block = (body) => {
    scope.push(new Map())
    for (const s of body) statement(s)
    scope.pop()
  }
  const statement = (s) => {
    switch (s.type) {
      case 'VariableDeclaration':
        for (const d of s.declarations) {
          if (!d.init) fail(d, `${d.id.name} needs a value`)
          const type = expr(d.init)
          scope.at(-1).set(d.id.name, { type, mutable: s.kind === 'let' })
          d.t = type
        }
        return
      case 'ExpressionStatement': {
        const e = s.expression
        if (e.type !== 'AssignmentExpression') fail(s, 'a statement is a declaration, an assignment, if or return')
        const target = e.left.type === 'Identifier' ? lookup(e.left.name, e.left) : null
        if (target && !target.mutable) fail(e, `${e.left.name} is const`)
        if (e.left.type === 'MemberExpression' && !lookup(e.left.object.name, e.left).mutable) fail(e, `${e.left.object.name} is const`)
        const left = expr(e.left)
        const right = expr(e.right)
        const result = e.operator === '=' ? right : arithmetic(e.operator.slice(0, -1), left, right, e)
        if (result !== left) fail(e, `cannot assign ${result} to ${left}`)
        e.t = left
        return
      }
      case 'IfStatement':
        if (expr(s.test) !== 'bool') fail(s.test, 'a condition is a comparison')
        block(s.consequent.type === 'BlockStatement' ? s.consequent.body : [s.consequent])
        if (s.alternate) block(s.alternate.type === 'BlockStatement' ? s.alternate.body : [s.alternate])
        return
      case 'ReturnStatement': {
        const type = expr(s.argument)
        if (fn.returns && fn.returns !== type) fail(s, `returns ${type} where ${fn.returns} was returned before`)
        fn.returns = type
        return
      }
      case 'BlockStatement':
        return block(s.body)
      case 'ForStatement': {
        scope.push(new Map())
        statement(s.init)
        if (expr(s.test) !== 'bool') fail(s.test, 'a loop runs while a comparison holds')
        statement({ type: 'ExpressionStatement', expression: s.update, loc: s.loc })
        block(s.body.type === 'BlockStatement' ? s.body.body : [s.body])
        scope.pop()
        return
      }
      case 'BreakStatement':
        return
      default:
        fail(s, `${s.type} is not in the dialect`)
    }
  }
  const expr = (e) => (e.t = exprType(e))
  const exprType = (e) => {
    switch (e.type) {
      case 'NumericLiteral':
        return 'f32'
      case 'BooleanLiteral':
        return 'bool'
      case 'Identifier':
        return lookup(e.name, e).type
      case 'UnaryExpression':
        if (e.operator === '-') return expr(e.argument)
        if (e.operator === '!' && expr(e.argument) === 'bool') return 'bool'
        return fail(e, `unary ${e.operator}`)
      case 'BinaryExpression': {
        const a = expr(e.left)
        const b = expr(e.right)
        if (['<', '>', '<=', '>=', '==', '!=', '===', '!=='].includes(e.operator)) {
          if (a !== 'f32' || b !== 'f32') fail(e, 'comparisons are of scalars')
          return 'bool'
        }
        return arithmetic(e.operator, a, b, e)
      }
      case 'LogicalExpression':
        if (expr(e.left) !== 'bool' || expr(e.right) !== 'bool') fail(e, `${e.operator} joins conditions`)
        return 'bool'
      case 'ConditionalExpression': {
        if (expr(e.test) !== 'bool') fail(e.test, 'a condition is a comparison')
        const a = expr(e.consequent)
        const b = expr(e.alternate)
        if (a !== b) fail(e, `both sides of ?: are one type, not ${a} and ${b}`)
        return a
      }
      case 'MemberExpression': {
        const t = expr(e.object)
        if (!isVector(t)) fail(e, 'only vectors have lanes')
        const lanes = e.computed ? (e.property.type === 'NumericLiteral' ? LANES[e.property.value] : null) : e.property.name
        if (!lanes || [...lanes].some((c) => LANES.indexOf(c) < 0 || LANES.indexOf(c) >= SIZE[t]) || lanes.length > 4)
          fail(e, `no lanes ${lanes ?? '?'} in ${t}`)
        e.lanes = [...lanes].map((c) => LANES.indexOf(c))
        return vectorOf(e.lanes.length)
      }
      case 'CallExpression':
        return call(e)
      default:
        return fail(e, `${e.type} is not in the dialect`)
    }
  }
  const call = (e) => {
    const name = e.callee.name
    const args = e.arguments.map(expr)
    if (name in SIZE && name !== 'bool') {
      const n = args.reduce((s, t) => s + SIZE[t], 0)
      if (!(n === SIZE[name] || (n === 1 && args.length === 1))) fail(e, `${name} of ${n} lanes`)
      e.kind = 'construct'
      return name
    }
    if (LANEWISE.has(name)) {
      const widest = args.reduce((w, t) => (SIZE[t] > SIZE[w] ? t : w), 'f32')
      if (args.some((t) => t !== 'f32' && t !== widest)) fail(e, `${name} of ${args.join(', ')}`)
      e.kind = 'lanewise'
      return widest
    }
    if (name in REDUCE || name in KEEP) {
      if (args.some((t) => t !== args[0]) || !isVector(args[0])) fail(e, `${name} of ${args.join(', ')}`)
      if (name === 'cross' && args[0] !== 'vec3') fail(e, 'cross is of vec3s')
      e.kind = name in REDUCE ? 'reduce' : 'keep'
      return REDUCE[name] ?? args[0]
    }
    const fn = ctx.functions.get(name)
    if (!fn) fail(e, `unknown function ${name}`)
    ctx.need(name)
    const callee = ctx.typed.get(name)
    if (callee.params.length !== args.length || callee.params.some((p, i) => p.type !== args[i]))
      fail(e, `${name}(${callee.params.map((p) => p.type).join(', ')}) given (${args.join(', ')})`)
    e.kind = 'user'
    return callee.returns
  }
  block(fn.node.body.body)
  if (!fn.returns) fail(fn.node, `${fn.name} returns nothing`)
}

function arithmetic(op, a, b, node) {
  if (!['+', '-', '*', '/'].includes(op)) fail(node, `operator ${op}`)
  if (a === 'mat4' && b === 'vec4' && op === '*') return 'vec4'
  if (a === 'mat4' || b === 'mat4') fail(node, `${a} ${op} ${b}`)
  if (a === 'bool' || b === 'bool') fail(node, `${op} of a condition`)
  if (a === b || b === 'f32') return a
  if (a === 'f32') return b
  return fail(node, `${a} ${op} ${b}`)
}

// ---- printing: a target names types, literals, declarations and the few constructs that differ

/** Every function of the module (or those named and what they use), printed by target. */
export function printModule(module, target, names = null) {
  const wanted = names ? closure(module, names) : null
  const constants = module.constants.map((c) => target.constant(c.name, c.value))
  const functions = module.functions.filter((f) => !wanted || wanted.has(f.name)).map((f) => printFunction(f, target))
  return { constants, functions }
}

/** The names given and every function they call. */
export function closure(module, names) {
  const byName = new Map(module.functions.map((f) => [f.name, f]))
  const out = new Set()
  const add = (n) => {
    if (out.has(n)) return
    out.add(n)
    for (const u of byName.get(n).uses) add(u)
  }
  names.forEach(add)
  return out
}

export function printFunction(fn, target) {
  return target.fn(fn, (s, depth) => printStatements(s, target, depth))
}

function printStatements(statements, target, depth) {
  const pad = '  '.repeat(depth)
  const out = []
  for (const s of statements) {
    switch (s.type) {
      case 'VariableDeclaration':
        for (const d of s.declarations) out.push(pad + target.declare(s.kind === 'let', d.id.name, d.t, printExpr(d.init, target)))
        break
      case 'ExpressionStatement': {
        const e = s.expression
        out.push(`${pad}${printExpr(e.left, target)} ${e.operator} ${printExpr(e.right, target)};`)
        break
      }
      case 'IfStatement': {
        const body = (b) => printStatements(b.type === 'BlockStatement' ? b.body : [b], target, depth + 1).join('\n')
        out.push(`${pad}if (${printExpr(s.test, target)}) {\n${body(s.consequent)}\n${pad}}`)
        if (s.alternate) out[out.length - 1] += ` else {\n${body(s.alternate)}\n${pad}}`
        break
      }
      case 'ReturnStatement':
        out.push(`${pad}return ${printExpr(s.argument, target)};`)
        break
      case 'BlockStatement':
        out.push(...printStatements(s.body, target, depth))
        break
      case 'ForStatement': {
        const d = s.init.declarations[0]
        const body = printStatements(s.body.type === 'BlockStatement' ? s.body.body : [s.body], target, depth + 1)
        const step = `${printExpr(s.update.left, target)} = ${printExpr(s.update.left, target)} ${s.update.operator.slice(0, -1)} ${printExpr(s.update.right, target)}`
        out.push(`${pad}${target.loop(d.id.name, d.t, printExpr(d.init, target), printExpr(s.test, target), step)} {`, ...body, `${pad}}`)
        break
      }
      case 'BreakStatement':
        out.push(`${pad}break;`)
        break
    }
  }
  return out
}

export function printExpr(e, target) {
  const p = (x) => printExpr(x, target)
  switch (e.type) {
    case 'NumericLiteral':
      return target.float(e.value)
    case 'BooleanLiteral':
      return String(e.value)
    case 'Identifier':
      return target.ident(e.name)
    case 'UnaryExpression':
      return `${e.operator}${wrap(e.argument, p)}`
    case 'BinaryExpression':
    case 'LogicalExpression':
      return `${operand(e.left, e, false, p)} ${e.operator.replace(/===?/, '==').replace(/!==?/, '!=')} ${operand(e.right, e, true, p)}`
    case 'ConditionalExpression':
      return target.pick(p(e.test), p(e.consequent), p(e.alternate), e.t)
    case 'MemberExpression':
      return `${wrap(e.object, p)}.${e.lanes.map((i) => LANES[i]).join('')}`
    case 'CallExpression': {
      const args = e.arguments.map(p)
      if (e.kind === 'construct') return target.construct(e.t, args)
      if (e.kind === 'lanewise' && isVector(e.t))
        return target.call(e.callee.name, e.arguments.map((a, i) => (a.t === 'f32' ? target.construct(e.t, [args[i]]) : args[i])))
      return target.call(e.kind === 'user' ? target.ident(e.callee.name) : e.callee.name, args)
    }
  }
  throw new DialectError(`cannot print ${e.type}`)
}

// binding strength by operator; WGSL takes neither mixed logic nor chained comparisons unbracketed
const PRECEDENCE = { '||': 1, '&&': 2, '==': 3, '!=': 3, '===': 3, '!==': 3, '<': 4, '>': 4, '<=': 4, '>=': 4, '+': 6, '-': 6, '*': 7, '/': 7, '%': 7 }
const binary = (e) => e.type === 'BinaryExpression' || e.type === 'LogicalExpression'
// an operand of a binary expression, bracketed where precedence, order or WGSL needs it
function operand(e, parent, right, p) {
  if (e.type === 'ConditionalExpression') return `(${p(e)})`
  if (!binary(e)) return p(e)
  const [inner, outer] = [PRECEDENCE[e.operator], PRECEDENCE[parent.operator]]
  const mixed = (outer <= 2 && inner <= 2 && inner !== outer) || (outer <= 4 && outer >= 3 && inner >= 3 && inner <= 4)
  return inner < outer || (right && inner === outer) || mixed ? `(${p(e)})` : p(e)
}
const wrap = (e, p) => (['Identifier', 'MemberExpression', 'CallExpression', 'NumericLiteral'].includes(e.type) ? p(e) : `(${p(e)})`)
