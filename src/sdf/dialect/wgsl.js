// WGSL for the SDF dialect
import { ident, float } from './reserved.js'

const TYPE = { f32: 'f32', bool: 'bool', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f', mat4: 'mat4x4f' }
export const wgsl = {
  type: (t) => TYPE[t],
  ident,
  float,
  constant: (name, value) => `const ${ident(name)}: f32 = ${float(value)};`,
  declare: (mutable, name, t, value) => `${mutable ? 'var' : 'let'} ${ident(name)}: ${TYPE[t]} = ${value};`,
  pick: (test, a, b) => `select(${b}, ${a}, ${test})`,
  construct: (t, args) => `${TYPE[t]}(${args.join(', ')})`,
  call: (name, args) => `${name}(${args.join(', ')})`,
  fn: (fn, body) =>
    `fn ${ident(fn.name)}(${fn.params.map((p) => `${ident(p.name)}: ${TYPE[p.type]}`).join(', ')}) -> ${TYPE[fn.returns]} {\n${body(fn.node.body.body, 1).join('\n')}\n}`,
}
