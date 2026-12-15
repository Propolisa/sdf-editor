// WGSL for the SDF dialect
import { ident, float } from './reserved.js'

const TYPE = { f32: 'f32', bool: 'bool', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f', mat4: 'mat4x4f', i32: 'i32' }
export const wgsl = {
  language: 'wgsl',
  type: (t) => TYPE[t],
  ident,
  float,
  constant: (name, value) => `const ${ident(name)}: f32 = ${float(value)};`,
  declare: (mutable, name, t, value) => `${mutable ? 'var' : 'let'} ${ident(name)}: ${TYPE[t] ?? t} = ${value};`,
  pick: (test, a, b) => `select(${b}, ${a}, ${test})`,
  construct: (t, args) => `${TYPE[t] ?? t}(${args.join(', ')})`,
  call: (name, args) => `${name}(${args.join(', ')})`,
  fn: (fn, body) =>
    `fn ${ident(fn.name)}(${fn.params.map((p) => `${ident(p.name)}: ${TYPE[p.type]}`).join(', ')}) -> ${TYPE[fn.returns]} {\n${body(fn.node.body.body, 1).join('\n')}\n}`,
  define: (name, params, returns, lines) =>
    `fn ${name}(${params.map(([n, t]) => `${n}: ${TYPE[t] ?? t}`).join(', ')}) -> ${TYPE[returns] ?? returns} {\n${lines.join('\n')}\n}`,
  global: (t, name) => `var<private> ${name}: ${TYPE[t]};`,
  int: (e) => `i32(${e})`,
  array: (t, name, n) => `var ${name}: array<${TYPE[t]}, ${n}>;`,
  struct: (name, fields) => `struct ${name} { ${fields.map(([n, t]) => `${n}: ${TYPE[t]}`).join(', ')} }`,
  until: (test, lines) => ['loop {', `  if (${test}) { break; }`, ...lines.map((l) => `  ${l}`), '}'],
  choose: (e, cases) => [`switch (${e}) {`, ...cases.flatMap(([n, lines]) => [`  case ${n}: {`, ...lines.map((l) => `    ${l}`), '  }']), '  default: {}', '}'],
  texels: (name, width) => [
    `fn sdfTexel(i: i32) -> vec4f { return textureLoad(${name}, vec2i(i % ${width}, i / ${width}), 0); }`,
  ],
  loop: (name, t, init, test, step) => `for (var ${name}: ${TYPE[t]} = ${init}; ${test}; ${step})`,
}
