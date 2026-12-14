// GLSL ES 3.00 for the SDF dialect
import { ident, float } from './reserved.js'

const TYPE = { f32: 'float', bool: 'bool', vec2: 'vec2', vec3: 'vec3', vec4: 'vec4', mat4: 'mat4' }
export const glsl = {
  type: (t) => TYPE[t],
  ident,
  float,
  constant: (name, value) => `const float ${ident(name)} = ${float(value)};`,
  declare: (mutable, name, t, value) => `${TYPE[t]} ${ident(name)} = ${value};`,
  pick: (test, a, b) => `(${test} ? ${a} : ${b})`,
  construct: (t, args) => `${TYPE[t]}(${args.join(', ')})`,
  call: (name, args) => `${name}(${args.join(', ')})`,
  fn: (fn, body) =>
    `${TYPE[fn.returns]} ${ident(fn.name)}(${fn.params.map((p) => `${TYPE[p.type]} ${ident(p.name)}`).join(', ')}) {\n${body(fn.node.body.body, 1).join('\n')}\n}`,
}
