// C# for the SDF dialect: the op library lowered to scalars (js.js's lowering, printed as C#), and a target for
// shader.js whose program reads the float array sdfProgram, 4 floats a texel. The code is the members of a static
// class (C# 9, safe code: Unity and .NET); PRELUDE holds the math and the small vectors the glue passes between ops.
// A function returning a vector gives its lanes through out parameters; each op taking or giving vectors also has an
// overload over Vec2, Vec3 and Vec4. Registers are spans on the stack: no garbage, and safe to run on many threads.
import { float } from './reserved.js'

const KEYWORDS = new Set(
  'abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using virtual void volatile while'.split(' '),
)
const ident = (name) => (KEYWORDS.has(name) ? `@${name}` : name)
const TYPE = { f32: 'float', bool: 'bool', vec2: 'Vec2', vec3: 'Vec3', vec4: 'Vec4', i32: 'int' }
const typeOf = (t) => TYPE[t] ?? t
const SIZE = { vec2: 2, vec3: 3, vec4: 4 }
const lanesOf = (t) => [...'xyzw'.slice(0, SIZE[t] ?? 1)]
const literal = (v) => `${v}f`
// the glue's float literals, which shader.js writes as GLSL's
const floats = (line) => line.replace(/(?<![\w.])(\d+\.\d*(?:e[+-]?\d+)?)(?![\w.])/g, '$1f')

const M = 'System.MathF'
export const PRELUDE = `public struct Vec2 { public float x, y; public Vec2(float x, float y) { this.x = x; this.y = y; } }
public struct Vec3 {
  public float x, y, z;
  public Vec3(float x, float y, float z) { this.x = x; this.y = y; this.z = z; }
  public static Vec3 operator -(Vec3 a, Vec3 b) => new Vec3(a.x - b.x, a.y - b.y, a.z - b.z);
}
public struct Vec4 {
  public float x, y, z, w;
  public Vec4(float x, float y, float z, float w) { this.x = x; this.y = y; this.z = z; this.w = w; }
  public Vec2 xy => new Vec2(x, y);
  public Vec2 yz => new Vec2(y, z);
  public Vec2 zw => new Vec2(z, w);
  public Vec3 xyz => new Vec3(x, y, z);
  public Vec3 yzw => new Vec3(y, z, w);
  public static Vec4 operator +(Vec4 a, Vec4 b) => new Vec4(a.x + b.x, a.y + b.y, a.z + b.z, a.w + b.w);
  public static Vec4 operator *(Vec4 a, float s) => new Vec4(a.x * s, a.y * s, a.z * s, a.w * s);
}
static float length(Vec3 v) => ${M}.Sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
static float dot(Vec3 a, Vec3 b) => a.x * b.x + a.y * b.y + a.z * b.z;
static int max(int a, int b) => a > b ? a : b;
static float abs(float x) => ${M}.Abs(x);
static float sign(float x) => x > 0f ? 1f : x < 0f ? -1f : 0f;
static float sqrt(float x) => ${M}.Sqrt(x);
static float sin(float x) => ${M}.Sin(x);
static float cos(float x) => ${M}.Cos(x);
static float acos(float x) => ${M}.Acos(x);
static float round(float x) => ${M}.Floor(x + 0.5f);
static float floor(float x) => ${M}.Floor(x);
static float fract(float x) => x - ${M}.Floor(x);
static float exp(float x) => ${M}.Exp(x);
static float log(float x) => ${M}.Log(x);
static float pow(float x, float y) => ${M}.Pow(x, y);
static float min(float a, float b) => ${M}.Min(a, b);
static float max(float a, float b) => ${M}.Max(a, b);
static float clamp(float x, float a, float b) => ${M}.Min(${M}.Max(x, a), b);
static float mix(float a, float b, float t) => a * (1f - t) + b * t;
static float step(float e, float x) => x < e ? 0f : 1f;`

// an op over vectors, calling its scalar form
function overload(fn) {
  if (!fn.exported || ![fn.returns, ...fn.params.map((p) => p.type)].some((t) => SIZE[t])) return ''
  const params = fn.params.map((p) => `${typeOf(p.type)} ${ident(p.name)}`).join(', ')
  const args = fn.params.flatMap((p) => (SIZE[p.type] ? lanesOf(p.type).map((l) => `${ident(p.name)}.${l}`) : [ident(p.name)]))
  const head = `\npublic static ${typeOf(fn.returns)} ${fn.name}(${params})`
  if (!SIZE[fn.returns]) return `${head} => ${fn.name}(${args.join(', ')});`
  const outs = lanesOf(fn.returns).map((l) => `_${l}`)
  return `${head} { ${fn.name}(${[...outs.map((o) => `out float ${o}`), ...args].join(', ')}); return new ${typeOf(fn.returns)}(${outs.join(', ')}); }`
}

/** the language js.js's printScalarModule prints the op library in */
export const CS = {
  literal,
  ident,
  end: ';',
  unique: true,
  equals: (op) => op.replace(/^===$/, '==').replace(/^!==$/, '!='),
  constant: (name, value) => `public const float ${ident(name)} = ${literal(value)};`,
  declare: (mutable, names, values) => names.map((n, i) => `var ${n} = ${values[i]};`).join(' '),
  function: (fn, params, body) => {
    const outs = SIZE[fn.returns] ? lanesOf(fn.returns).map((l) => `out float out_${l}`) : []
    const returns = SIZE[fn.returns] ? 'void' : typeOf(fn.returns)
    const signature = [...outs, ...params.map((p) => `float ${p}`)].join(', ')
    return `public static ${returns} ${fn.name}(${signature}) {\n${body.join('\n')}\n}${overload(fn)}`
  },
  returnLanes: (v) => [...v.map((c, i) => `out_${'xyzw'[i]} = ${c};`), 'return;'],
  callVector: (name, args, n, { state, emit }) => {
    const names = [...'xyzw'.slice(0, n)].map((l) => `t${state.temps}_${l}`)
    state.temps++
    emit(`${name}(${[...names.map((o) => `out float ${o}`), ...args].join(', ')});`)
    return names
  },
}

const lines = (header, body, indent = '  ') => [header, ...body.map((l) => `${indent}${l}`)]

/** the target shader.js prints a program's evaluation with: sdfDistance(px, py, pz) and sdfSurface(px, py, pz) */
export const cs = {
  language: 'cs',
  type: typeOf,
  ident,
  float: (v) => `${float(v)}f`,
  constant: CS.constant,
  declare: (mutable, name, t, value) => `${typeOf(t)} ${ident(name)} = ${value};`,
  pick: (test, a, b) => `(${test} ? ${a} : ${b})`,
  construct: (t, args) => `new ${typeOf(t)}(${args.join(', ')})`,
  call: (name, args) => `${name}(${args.join(', ')})`,
  define: (name, params, returns, body) => {
    const flat = params.flatMap(([n, t]) => (SIZE[t] ? lanesOf(t).map((l) => `float ${n}${l}`) : [`${typeOf(t)} ${n}`]))
    const vectors = params.filter(([, t]) => SIZE[t]).map(([n, t]) => `  var ${n} = new ${typeOf(t)}(${lanesOf(t).map((l) => n + l).join(', ')});`)
    return `public static ${typeOf(returns)} ${name}(${flat.join(', ')}) {\n${[...vectors, ...body.map(floats)].join('\n')}\n}`
  },
  global: (t, name) => `public static ${typeOf(t)} ${name};`,
  int: (e) => `(int)(${e})`,
  array: (t, name, n) => `System.Span<${typeOf(t)}> ${name} = stackalloc ${typeOf(t)}[${n}];`,
  struct: (name, fields) => {
    const params = fields.map(([n, t]) => `${typeOf(t)} ${n}`).join(', ')
    return `public struct ${name} { ${fields.map(([n, t]) => `public ${typeOf(t)} ${n};`).join(' ')} public ${name}(${params}) { ${fields.map(([n]) => `this.${n} = ${n};`).join(' ')} } }`
  },
  until: (test, body) => [...lines(`while (!(${test})) {`, body), '}'],
  choose: (e, cases) => [`switch (${e}) {`, ...cases.flatMap(([n, body]) => [...lines(`  case ${n}: {`, body, '    '), '    break;', '  }']), '  default: break;', '}'],
  texels: (name) => [PRELUDE, `public static float[] ${name};`, `static Vec4 sdfTexel(int i) => new Vec4(${name}[4 * i], ${name}[4 * i + 1], ${name}[4 * i + 2], ${name}[4 * i + 3]);`],
  loop: (name, t, init, test, step) => `for (${typeOf(t)} ${name} = ${init}; ${test}; ${step})`,
}
