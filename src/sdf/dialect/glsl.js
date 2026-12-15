// GLSL ES 3.00 for the SDF dialect
import { ident, float } from './reserved.js'

const TYPE = { f32: 'float', bool: 'bool', vec2: 'vec2', vec3: 'vec3', vec4: 'vec4', mat4: 'mat4', i32: 'int' }
export const glsl = {
  language: 'glsl',
  type: (t) => TYPE[t],
  ident,
  float,
  constant: (name, value) => `const float ${ident(name)} = ${float(value)};`,
  declare: (mutable, name, t, value) => `${TYPE[t] ?? t} ${ident(name)} = ${value};`,
  pick: (test, a, b) => `(${test} ? ${a} : ${b})`,
  construct: (t, args) => `${TYPE[t] ?? t}(${args.join(', ')})`,
  call: (name, args) => `${name}(${args.join(', ')})`,
  fn: (fn, body) =>
    `${TYPE[fn.returns]} ${ident(fn.name)}(${fn.params.map((p) => `${TYPE[p.type]} ${ident(p.name)}`).join(', ')}) {\n${body(fn.node.body.body, 1).join('\n')}\n}`,
  define: (name, params, returns, lines) =>
    `${TYPE[returns] ?? returns} ${name}(${params.map(([n, t]) => `${TYPE[t] ?? t} ${n}`).join(', ')}) {\n${lines.join('\n')}\n}`,
  global: (t, name) => `${TYPE[t]} ${name};`,
  int: (e) => `int(${e})`,
  array: (t, name, n) => `${TYPE[t]} ${name}[${n}];`,
  struct: (name, fields) => `struct ${name} { ${fields.map(([n, t]) => `${TYPE[t]} ${n};`).join(' ')} };`,
  until: (test, lines) => [`while (!(${test})) {`, ...lines.map((l) => `  ${l}`), '}'],
  choose: (e, cases) => [`switch (${e}) {`, ...cases.flatMap(([n, lines]) => [`  case ${n}: {`, ...lines.map((l) => `    ${l}`), '    break;', '  }']), '  default: break;', '}'],
  texels: (name, width) => [
    `uniform highp sampler2D ${name};`,
    `vec4 sdfTexel(int i) { return texelFetch(${name}, ivec2(i % ${width}, i / ${width}), 0); }`,
  ],
  loop: (name, t, init, test, step) => `for (${TYPE[t]} ${name} = ${init}; ${test}; ${step})`,
}
