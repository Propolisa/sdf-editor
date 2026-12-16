// A scene as code to paste into Shadertoy (GLSL) or compute.toys (WGSL): the library functions it uses, the scene, and
// a render setup for the platform. Forms:
//   inlined      the scene as one map(p) of nested calls, readable, with or without material colours
//   specialised  the core's shader for the scene's structure, its numbers in a constant array
//   interpreter  the core's interpreter for any program of the scene's ops, the program in a constant array
// Views, chosen by VIEW at the top: shaded, normals, distance on a slice, march steps.
import { skyCode, worldUniforms } from './world.js'
import { OPS } from './gen/table.js'
import { CATALOGUE } from './catalogue.js'
import { RIGID, affineOf, compile, then } from './program.js'
import { interpreter, specialised } from './shader.js'
import { glsl } from './dialect/glsl.js'
import { wgsl } from './dialect/wgsl.js'
import { LIBRARY as GLSL_LIBRARY } from './gen/library.glsl.js'
import { LIBRARY as WGSL_LIBRARY } from './gen/library.wgsl.js'

export const PLATFORMS = { shadertoy: 'Shadertoy', computetoys: 'compute.toys' }
export const FORMS = { inlined: 'Inlined', colours: 'Inlined with colours', specialised: 'Specialised', interpreter: 'Interpreter' }
export const VIEWS = { shaded: 'Shaded', normals: 'Normals', distance: 'Distance slice', steps: 'Steps' }
// the editor's view: an orbit camera's angles, distance and vertical field of view
export const EDITOR_CAMERA = { target: [0, 0, 0], alpha: Math.PI / 2 + Math.PI / 7, beta: Math.PI / 2, radius: 2, fov: 0.8 }
const WIDTH = 100
const FLOATS = { f32: 1, vec2: 2, vec3: 3, vec4: 4 }

// each language's spelling of what the export writes itself
const LANGUAGES = {
  glsl: {
    target: glsl,
    library: GLSL_LIBRARY,
    type: { f32: 'float', vec2: 'vec2', vec3: 'vec3', vec4: 'vec4', mat3: 'mat3' },
    local: (type, name, value) => `${type} ${name} = ${value};`,
    constant: (type, name, value) => `const ${type} ${name} = ${value};`,
    fn: (name, params, returns, body) => `${returns} ${name}(${params.map(([n, t]) => `${t} ${n}`).join(', ')}) {\n${body}\n}`,
    array: (name, values) => `const vec4 ${name}[${values.length}] = vec4[${values.length}](\n${values.join(',\n')}\n);`,
  },
  wgsl: {
    target: wgsl,
    library: WGSL_LIBRARY,
    type: { f32: 'f32', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f', mat3: 'mat3x3f' },
    local: (type, name, value) => `let ${name} = ${value};`,
    constant: (type, name, value) => `const ${name} = ${value};`,
    fn: (name, params, returns, body) => `fn ${name}(${params.map(([n, t]) => `${n}: ${t}`).join(', ')}) -> ${returns} {\n${body}\n}`,
    array: (name, values) => `var<private> ${name}: array<vec4f, ${values.length}> = array<vec4f, ${values.length}>(\n${values.join(',\n')}\n);`,
  },
}
const LANGUAGE_OF = { shadertoy: 'glsl', computetoys: 'wgsl' }

/** a number as a shader literal, to six significant digits, trailing zeros trimmed (tiny: below it, zero) */
export function num(v, tiny = 0) {
  if (Math.abs(v) < tiny) return '0.0'
  const s = String(Number(v.toPrecision(6)))
  if (s.includes('e')) {
    const [m, e] = s.split('e')
    return `${m.includes('.') ? m : `${m}.0`}e${e.replace('+', '')}`
  }
  return s.includes('.') ? s : `${s}.0`
}
const TIDY = 1e-6
const tidy = (v) => num(v, TIDY)
const vector = (lang, values) => {
  const parts = values.map(tidy)
  if (parts.length === 1) return parts[0]
  const all = parts.every((x) => x === parts[0])
  return `${lang.type[`vec${parts.length}`]}(${all ? parts[0] : parts.join(', ')})`
}

// names: the scene's own where they make an identifier, each used once
const SHADER_WORDS = new Set(
  `map colourAt march normalAt occlusion shadow filmic skyLight skyColour render distanceColour heat mainImage main_image main p q d k
  time mouse custom screen dispatch keyboard nearest bilinear trilinear pass_in pass_out channel0 channel1
  iResolution iTime iTimeDelta iFrame iFrameRate iMouse iDate iSampleRate iChannel0 iChannel1 iChannel2 iChannel3
  int uint float bool int2 int3 int4 uint2 uint3 uint4 float2 float3 float4 bool2 bool3 bool4 float2x2 float3x3 float4x4
  ${Object.keys(OPS).join(' ')}`.split(/\s+/),
)
function namer() {
  const taken = new Map()
  return (base) => {
    const name = /^[a-zA-Z]/.test(base) ? base : `n${base}`
    const n = (taken.get(name) ?? 0) + 1
    taken.set(name, n)
    const own = n === 1 && !SHADER_WORDS.has(name) && !glsl.ident(name).endsWith('_')
    return own ? name : `${name}${n === 1 ? 2 : n}`
  }
}
const words = (node) => (node.name || CATALOGUE[node.op]?.title || node.op).replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
const camel = (ws) => ws.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w[0].toLowerCase() + w.slice(1))).join('')
const pascal = (ws) => ws.map((w) => w[0].toUpperCase() + w.slice(1)).join('')

// a call, printed on one line when it fits and else one argument a line
const call = (fn, args, suffix = '') => ({ fn, args, suffix })
const flat = (e) => (typeof e === 'string' ? e : `${e.fn}(${e.args.map(flat).join(', ')})${e.suffix}`)
// (indent: the line's; lead: what stands before e on it)
function print(e, indent, lead = 0) {
  const line = flat(e)
  if (typeof e === 'string' || indent + lead + line.length <= WIDTH) return line
  const pad = ' '.repeat(indent + 2)
  return `${e.fn}(\n${e.args.map((a) => pad + print(a, indent + 2)).join(',\n')}\n${' '.repeat(indent)})${e.suffix}`
}

// an op's arguments as literals, by its parameters' types
function literals(lang, op, args = {}) {
  return OPS[op].params.map(([name, type]) => {
    const v = args[name] ?? 0
    return vector(lang, (Array.isArray(v) ? v : [v]).slice(0, FLOATS[type]))
  })
}

/** the scene as readable code: map(p), the tree as nested calls, a local only where a point feeds several children or
 * passes a warp; with colours, the tree returns (distance, colour) and map its distance. Mirrors compile(): rigid moves
 * fold into one affine per run, a shape's distance and a blend's width scale by the moves above them */
export function inlined(scene, language, { colours = false } = {}) {
  const lang = LANGUAGES[language]
  const T = lang.type
  const name = namer()
  const constants = []
  const statements = []
  const ops = new Set()
  const colourNames = new Map()
  const modifyColours = new Set()
  const isIdentifier = (e) => /^[a-zA-Z_]\w*$/.test(e)
  const local = (base, value) => {
    const id = name(base)
    statements.push(lang.local(T.vec3, id, value))
    return id
  }

  // a point after an affine run, as p - c, a rotation, a scale, or for a shear a matrix and an offset
  function moved(p, { m, scale }, node) {
    const rows = [0, 1, 2].map((r) => m.slice(4 * r, 4 * r + 3))
    const offset = [m[3], m[7], m[11]]
    const k = 1 / scale
    const rotation = rows.map((row) => row.map((v) => v / k))
    const orthonormal = [0, 1, 2].every((i) => [0, 1, 2].every((j) => Math.abs(rotation[i].reduce((s, _, c) => s + rotation[i][c] * rotation[j][c], 0) - (i === j ? 1 : 0)) < 1e-5))
    const identity = (rs) => rs.every((row, i) => row.every((v, j) => Math.abs(v - (i === j ? 1 : 0)) < TIDY))
    const matrix = (base, rs) => {
      const id = name(`${camel(words(node))}${base}`)
      const columns = [0, 1, 2].map((c) => rs.map((row) => tidy(row[c])).join(', '))
      constants.push(lang.constant(T.mat3, id, `${T.mat3}(\n  ${columns.join(',\n  ')}\n)`))
      return id
    }
    if (!orthonormal) {
      const at = offset.every((v) => Math.abs(v) < TIDY) ? '' : ` + ${vector(lang, offset)}`
      return `${matrix('Transform', rows)} * ${p}${at}`
    }
    // centre c: where the move takes the origin from, as rotation * (p - c) / s
    const c = [0, 1, 2].map((i) => -(rotation[0][i] * offset[0] + rotation[1][i] * offset[1] + rotation[2][i] * offset[2]) / k)
    const centred = c.every((v) => Math.abs(v) < TIDY) ? p : `${p} - ${vector(lang, c)}`
    const turned = identity(rotation) ? centred : `${matrix('Rotation', rotation)} * ${centred === p ? p : `(${centred})`}`
    if (Math.abs(k - 1) <= TIDY) return turned
    return `${turned === centred && centred !== p ? `(${centred})` : turned} / ${tidy(1 / k)}`
  }
  const colourOf = (node) => {
    const { r = 1, g = 1, b = 1 } = node.material ?? {}
    const value = vector(lang, [r, g, b])
    if (!colourNames.has(value)) {
      const id = name(`${camel(words(node))}Colour`)
      colourNames.set(value, id)
      constants.push(lang.constant(T.vec3, id, value))
    }
    return colourNames.get(value)
  }

  // a node's expression at point p (an expression), under moves scaling distance by scale
  function node(n, p, scale) {
    let run = null
    const settle = () => {
      if (!run) return
      p = moved(p, run, n)
      scale *= run.scale
      run = null
    }
    for (const m of n.modifiers ?? []) {
      if (RIGID.has(m.op)) run = run ? then(run, affineOf(m.op, m.args)) : { ...affineOf(m.op, m.args), folded: true }
      else if (OPS[m.op]?.kind === 'warp') {
        settle()
        ops.add(m.op)
        p = local(`p${pascal(words(n))}`, flat(call(m.op, [p, ...literals(lang, m.op, m.args)])))
      }
    }
    settle()
    const kind = OPS[n.op]?.kind
    // the distance modifiers, their widths scaled as the distance is (suffix: their forms on a (distance, colour))
    const modifiers = (n.modifiers ?? []).filter((m) => OPS[m.op]?.kind === 'modify')
    const modify = (e, suffix = '') =>
      modifiers.reduce((e, m) => {
        ops.add(m.op)
        if (suffix) modifyColours.add(m.op)
        return call(`${m.op}${suffix}`, [e, ...OPS[m.op].params.map(([name]) => tidy((m.args?.[name] ?? 0) * scale))])
      }, e)
    if (kind === 'shape') {
      ops.add(n.op)
      const d = modify(call(n.op, [p, ...literals(lang, n.op, n.args)], Math.abs(scale - 1) > TIDY ? ` * ${tidy(scale)}` : ''))
      return colours ? call(T.vec4, [d, colourOf(n)]) : d
    }
    if (kind !== 'combine' || !n.children?.length) throw new Error(`no shape or combination ${n.op}`)
    if (n.children.length > 1) ops.add(n.op)
    if (n.children.length > 1 && !isIdentifier(p)) p = local(`p${pascal(words(n))}`, p)
    const [param] = OPS[n.op].params
    const k = param ? [tidy((n.args?.[param[0]] ?? 0) * scale)] : []
    const fn = colours ? `${n.op}Colour` : n.op
    return modify(n.children.map((c) => node(c, p, scale)).reduce((a, b) => call(fn, [a, b, ...k])), colours ? 'Colour' : '')
  }

  const tree = node(scene, 'p', 1)
  const body = [...statements, `return ${print(tree, 0, 9)};`].map((l) => l.replace(/^/gm, '  ')).join('\n')
  const combines = [...ops].filter((o) => OPS[o].kind === 'combine')
  const used = [...ops, ...(colours ? combines.map((o) => `${o}Share`) : [])]
  const scene_ = colours
    ? [
        ...combines.map((o) => colourCombine(lang, o)),
        ...[...modifyColours].map((o) => colourModify(lang, o)),
        lang.fn('scene', [['p', T.vec3]], T.vec4, body),
        lang.fn('map', [['p', T.vec3]], T.f32, '  return scene(p).x;'),
        lang.fn('colourAt', [['p', T.vec3]], T.vec3, '  return scene(p).yzw;'),
      ]
    : [lang.fn('map', [['p', T.vec3]], T.f32, body), lang.fn('colourAt', [['p', T.vec3]], T.vec3, `  return ${T.vec3}(0.9);`)]
  return { library: libraryOf(lang, used), scene: [constants.join('\n'), ...scene_].filter(Boolean).join('\n\n') }
}

// a combination of (distance, colour) pairs: its distance, and the colours mixed by the share it takes of each
function colourCombine(lang, op) {
  const T = lang.type
  const k = OPS[op].params.length ? ['k'] : []
  const share = `${op}Share(a.x, b.x, ${k[0] ?? '0.0'})`
  const body = [lang.local(T.f32, 'share', share), `  return ${T.vec4}(${op}(a.x, b.x${k.map((x) => `, ${x}`).join('')}), mix(b.yzw, a.yzw, share));`]
  return lang.fn(`${op}Colour`, [['a', T.vec4], ['b', T.vec4], ...k.map((x) => [x, T.f32])], T.vec4, [`  ${body[0]}`, body[1]].join('\n'))
}

// a modifier of a (distance, colour) pair's distance
function colourModify(lang, op) {
  const T = lang.type
  const params = OPS[op].params.map(([name]) => name)
  return lang.fn(`${op}Colour`, [['a', T.vec4], ...params.map((x) => [x, T.f32])], T.vec4, `  return ${T.vec4}(${op}(a.x, ${params.join(', ')}), a.yzw);`)
}

// the library functions these names need and what they call, each once, callee first
function libraryOf(lang, names) {
  const all = Object.assign({}, ...lang.library.map((m) => m.FUNCTIONS))
  const seen = new Set()
  const add = (n) => {
    if (seen.has(n) || !all[n]) return
    all[n].uses.forEach(add)
    seen.add(n)
  }
  names.forEach(add)
  return [...lang.library.map((m) => m.CONSTANTS).filter(Boolean), ...[...seen].map((n) => all[n].code)].join('\n\n')
}

/** the core's shader for the scene (specialised or interpreter) reading its program from a constant array */
export function programmed(scene, language, form) {
  const lang = LANGUAGES[language]
  const program = compile(scene)
  const texels = []
  for (let i = 0; i < program.texels.length; i += 4) texels.push(`  ${lang.type.vec4}(${[...program.texels.subarray(i, i + 4)].map((v) => num(v)).join(', ')})`)
  const target = {
    ...lang.target,
    texels: () => [lang.array('sdfProgramTexels', texels), lang.fn('sdfTexel', [['i', language === 'glsl' ? 'int' : 'i32']], lang.type.vec4, '  return sdfProgramTexels[i];')],
  }
  const code = form === 'interpreter' ? interpreter(target, lang.library, program.ops) : specialised(target, lang.library, program)
  const T = lang.type
  const glue = [lang.fn('map', [['p', T.vec3]], T.f32, '  return sdfDistance(p);'), lang.fn('colourAt', [['p', T.vec3]], T.vec3, '  return sdfSurface(p).colour.rgb;')]
  return { library: code, scene: glue.join('\n\n') }
}

/** the camera an export opens with: the one given, else the editor's angles framing the program's bound */
export function framing(program, camera) {
  if (camera) return { ...EDITOR_CAMERA, ...camera }
  const bound = program.bound
  if (!bound) return EDITOR_CAMERA
  return { ...EDITOR_CAMERA, target: bound.slice(0, 3), radius: (1.15 * bound[3]) / Math.sin(EDITOR_CAMERA.fov / 2) }
}

/** the code for a platform: { platform: shadertoy | computetoys, form (FORMS), view (VIEWS), camera, title } */
export function exportScene(scene, { platform = 'shadertoy', form = 'colours', view = 'shaded', camera, title, world } = {}) {
  const language = LANGUAGE_OF[platform]
  const parts = form === 'inlined' || form === 'colours' ? inlined(scene, language, { colours: form === 'colours' }) : programmed(scene, language, form)
  const program = compile(scene)
  const settings = { ...framing(program, camera), bound: program.bound, view: Object.keys(VIEWS).indexOf(view) }
  const heading = `// ${title ?? 'A scene'} from the SDF Editor: ${FORMS[form]}, for ${PLATFORMS[platform]}.`
  const sky = `// the world: the sky behind the scene, its sun, ambient light and fog\n${skyCode(language, worldUniforms(world))}`
  return [heading, viewSwitch(language, settings.view), section('Library'), parts.library, section('Scene'), parts.scene, section('World'), sky, section('Render'), RENDER[language](settings)].join('\n\n') + '\n'
}
const section = (name) => `// ---- ${name} ${'-'.repeat(Math.max(0, 108 - name.length))}`
const viewSwitch = (language, view) =>
  `// The view: 0 shaded, 1 normals, 2 distance on a slice (the mouse moves it), 3 march steps\n${language === 'glsl' ? `#define VIEW ${view}` : `const VIEW = ${view};`}`

// the render setup's numbers
function settingsOf(lang, { target, alpha, beta, radius, fov, bound }) {
  const T = lang.type
  const [size, sphere] = bound ? [bound[3], [...bound.slice(0, 3), bound[3] + EPS]] : [1, [0, 0, 0, FAR]]
  return [
    '// the camera orbits TARGET at RADIUS from it; drag the mouse to turn it',
    lang.constant(T.vec3, 'TARGET', vector(lang, target)),
    lang.constant(T.f32, 'RADIUS', tidy(radius)),
    lang.constant(T.vec2, 'ANGLES', vector(lang, [alpha, beta])),
    lang.constant(T.f32, 'FOV', tidy(fov)),
    '// a sphere holding the scene, where the march starts and ends, and its size',
    lang.constant(T.vec4, 'BOUND', vector(lang, sphere)),
    lang.constant(T.f32, 'SIZE', tidy(size)),
    lang.constant(lang === LANGUAGES.glsl ? 'int' : 'i32', 'MAX_STEPS', String(STEPS)),
    lang.constant(T.f32, 'EPS', tidy(EPS)),
    lang.constant(T.f32, 'FAR', tidy(FAR)),
    lang.constant(lang === LANGUAGES.glsl ? 'int' : 'i32', 'SHADOW_STEPS', String(SHADOW_STEPS)),
  ].join('\n')
}
// the editor's march: its steps, surface distance and reach
const STEPS = 70
const EPS = 0.005
const FAR = 300
// the steps of the march toward the sun, as Rendered's
const SHADOW_STEPS = 32

const RENDER = {
  glsl: (s) => `${settingsOf(LANGUAGES.glsl, s)}

// the march from ro along rd within BOUND: (distance travelled, steps taken), the distance -1 on a miss. A hit is
// nearer than EPS or the pixel's cone, which widens by spread a unit
vec2 march(vec3 ro, vec3 rd, float spread) {
  vec3 oc = ro - BOUND.xyz;
  float b = dot(oc, rd);
  float h = b * b - dot(oc, oc) + BOUND.w * BOUND.w;
  if (h < 0.0) return vec2(-1.0, 0.0);
  float t = max(-b - sqrt(h), 0.0);
  float end = min(-b + sqrt(h), FAR);
  for (int i = 0; i < MAX_STEPS; i++) {
    float d = map(ro + rd * t);
    if (d < max(EPS, spread * t)) return vec2(t, float(i + 1));
    t += d;
    if (t > end) return vec2(-1.0, float(i + 1));
  }
  return vec2(-1.0, float(MAX_STEPS));
}

// the normal from four taps on a tetrahedron's corners
vec3 normalAt(vec3 p) {
  const float h = 0.001;
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * map(p + k.xyy * h) + k.yyx * map(p + k.yyx * h) + k.yxy * map(p + k.yxy * h) + k.xxx * map(p + k.xxx * h));
}

// how open the surface is: steps out along the normal, each counting by how much nearer the surface lies than it
float occlusion(vec3 p, vec3 n) {
  // measured from the surface: the march stops short of it by as much as its tolerance, unevenly, which would band
  float shortfall = map(p);
  float closed = 0.0;
  float total = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 16; i++) {
    float reach = 0.1 * float(i) / 16.0;
    closed += clamp((reach - (map(p + n * reach) - shortfall)) / reach, 0.0, 1.0) * weight;
    total += weight;
    weight *= 0.85;
  }
  return clamp(1.0 - closed / total, 0.0, 1.0);
}

// the share of the sun reaching p: a march toward it keeping the least of 8 times each distance over the way gone
// (Quilez's soft shadow)
float shadow(vec3 p, vec3 n) {
  float lit = 1.0;
  float along = 0.02;
  for (int i = 0; i < SHADOW_STEPS; i++) {
    float d = map(p + n * 0.01 + SUN_DIR * along);
    lit = min(lit, 8.0 * d / along);
    along += clamp(d, 0.02, 0.5);
    if (lit < 0.01 || along > FAR) break;
  }
  return clamp(lit, 0.0, 1.0);
}

// distance as Quilez colours it: orange outside, blue inside, rings a step apart, white at the surface
vec3 distanceColour(float d) {
  vec3 col = d > 0.0 ? vec3(0.9, 0.6, 0.3) : vec3(0.65, 0.85, 1.0);
  col *= 1.0 - exp(-6.0 * abs(d));
  col *= 0.8 + 0.2 * cos(150.0 * d);
  return mix(col, vec3(1.0), 1.0 - smoothstep(0.0, 0.01, abs(d)));
}

// a count from 0 to 1 on a log scale, black through blue, green and yellow to red
vec3 heat(float steps) {
  float t = clamp(log2(1.0 + steps) / log2(1.0 + float(MAX_STEPS)), 0.0, 1.0);
  return clamp(vec3(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), 0.0, 1.0) * min(1.0, 4.0 * t);
}

vec3 render(vec2 fragCoord, vec2 size, vec2 mouse) {
  vec2 angles = VIEW == 2 ? ANGLES : ANGLES - (mouse - 0.5) * vec2(6.2831853, 3.1415927);
  angles.y = clamp(angles.y, 0.01, 3.13);
  vec3 ro = TARGET + RADIUS * vec3(cos(angles.x) * sin(angles.y), cos(angles.y), sin(angles.x) * sin(angles.y));
  vec3 forward = normalize(TARGET - ro);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 up = cross(forward, right);
  vec2 uv = (2.0 * fragCoord - size) / size.y;
  vec3 rd = normalize(forward + tan(FOV / 2.0) * (uv.x * right + uv.y * up));
  if (VIEW == 2) {
    // a plane facing the view through TARGET, moved nearer or further by the mouse
    float depth = RADIUS + (mouse.x - 0.5) * 2.0 * SIZE;
    return distanceColour(map(ro + rd * depth / dot(rd, forward)) / SIZE);
  }
  float c = dot(rd, forward);
  vec2 hit = march(ro, rd, tan(FOV / 2.0) / size.y * c * c);
  if (VIEW == 3) return heat(hit.y);
  if (hit.x < 0.0) return filmic(skyColour(rd));
  vec3 p = ro + rd * hit.x;
  vec3 n = normalAt(p);
  if (VIEW == 1) return n * 0.5 + 0.5;
  // in linear light: the sun under its soft shadow, the sky's light by how open the surface is, then the fog
  vec3 lit = pow(max(colourAt(p), 0.0), vec3(2.2)) * (SUN_COLOUR * max(dot(n, SUN_DIR), 0.0) * shadow(p, n) + AMBIENT * skyLight(n) * occlusion(p, n));
  return filmic(mix(FOG_COLOUR, lit, exp(-FOG_DENSITY * hit.x)));
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 mouse = iMouse.xy == vec2(0.0) ? vec2(0.5) : iMouse.xy / iResolution.xy;
  fragColor = vec4(render(fragCoord, iResolution.xy, mouse), 1.0);
}`,
  wgsl: (s) => `${settingsOf(LANGUAGES.wgsl, s)}

// the march from ro along rd within BOUND: (distance travelled, steps taken), the distance -1 on a miss. A hit is
// nearer than EPS or the pixel's cone, which widens by spread a unit
fn march(ro: vec3f, rd: vec3f, spread: f32) -> vec2f {
  let oc = ro - BOUND.xyz;
  let b = dot(oc, rd);
  let h = b * b - dot(oc, oc) + BOUND.w * BOUND.w;
  if (h < 0.0) { return vec2f(-1.0, 0.0); }
  var t = max(-b - sqrt(h), 0.0);
  let end = min(-b + sqrt(h), FAR);
  for (var i = 0; i < MAX_STEPS; i++) {
    let d = map(ro + rd * t);
    if (d < max(EPS, spread * t)) { return vec2f(t, f32(i + 1)); }
    t += d;
    if (t > end) { return vec2f(-1.0, f32(i + 1)); }
  }
  return vec2f(-1.0, f32(MAX_STEPS));
}

// the normal from four taps on a tetrahedron's corners
fn normalAt(p: vec3f) -> vec3f {
  let h = 0.001;
  let k = vec2f(1.0, -1.0);
  return normalize(k.xyy * map(p + k.xyy * h) + k.yyx * map(p + k.yyx * h) + k.yxy * map(p + k.yxy * h) + k.xxx * map(p + k.xxx * h));
}

// how open the surface is: steps out along the normal, each counting by how much nearer the surface lies than it
fn occlusion(p: vec3f, n: vec3f) -> f32 {
  // measured from the surface: the march stops short of it by as much as its tolerance, unevenly, which would band
  let shortfall = map(p);
  var closed = 0.0;
  var total = 0.0;
  var weight = 1.0;
  for (var i = 1; i <= 16; i++) {
    let reach = 0.1 * f32(i) / 16.0;
    closed += clamp((reach - (map(p + n * reach) - shortfall)) / reach, 0.0, 1.0) * weight;
    total += weight;
    weight *= 0.85;
  }
  return clamp(1.0 - closed / total, 0.0, 1.0);
}

// the share of the sun reaching p: a march toward it keeping the least of 8 times each distance over the way gone
// (Quilez's soft shadow)
fn shadow(p: vec3f, n: vec3f) -> f32 {
  var lit = 1.0;
  var along = 0.02;
  for (var i = 0; i < SHADOW_STEPS; i++) {
    let d = map(p + n * 0.01 + SUN_DIR * along);
    lit = min(lit, 8.0 * d / along);
    along += clamp(d, 0.02, 0.5);
    if (lit < 0.01 || along > FAR) { break; }
  }
  return clamp(lit, 0.0, 1.0);
}

// distance as Quilez colours it: orange outside, blue inside, rings a step apart, white at the surface
fn distanceColour(d: f32) -> vec3f {
  var col = select(vec3f(0.65, 0.85, 1.0), vec3f(0.9, 0.6, 0.3), d > 0.0);
  col *= 1.0 - exp(-6.0 * abs(d));
  col *= 0.8 + 0.2 * cos(150.0 * d);
  return mix(col, vec3f(1.0), 1.0 - smoothstep(0.0, 0.01, abs(d)));
}

// a count from 0 to 1 on a log scale, black through blue, green and yellow to red
fn heat(steps: f32) -> vec3f {
  let t = clamp(log2(1.0 + steps) / log2(1.0 + f32(MAX_STEPS)), 0.0, 1.0);
  return clamp(vec3f(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), vec3f(0.0), vec3f(1.0)) * min(1.0, 4.0 * t);
}

fn render(fragCoord: vec2f, size: vec2f, turn: vec2f) -> vec3f {
  var angles = ANGLES;
  if (VIEW != 2) { angles -= (turn - 0.5) * vec2f(6.2831853, 3.1415927); }
  angles.y = clamp(angles.y, 0.01, 3.13);
  let ro = TARGET + RADIUS * vec3f(cos(angles.x) * sin(angles.y), cos(angles.y), sin(angles.x) * sin(angles.y));
  let forward = normalize(TARGET - ro);
  let right = normalize(cross(vec3f(0.0, 1.0, 0.0), forward));
  let up = cross(forward, right);
  let uv = (2.0 * fragCoord - size) / size.y;
  let rd = normalize(forward + tan(FOV / 2.0) * (uv.x * right + uv.y * up));
  if (VIEW == 2) {
    // a plane facing the view through TARGET, moved nearer or further by the mouse
    let depth = RADIUS + (turn.x - 0.5) * 2.0 * SIZE;
    return distanceColour(map(ro + rd * depth / dot(rd, forward)) / SIZE);
  }
  let c = dot(rd, forward);
  let hit = march(ro, rd, tan(FOV / 2.0) / size.y * c * c);
  if (VIEW == 3) { return heat(hit.y); }
  if (hit.x < 0.0) { return filmic(skyColour(rd)); }
  let p = ro + rd * hit.x;
  let n = normalAt(p);
  if (VIEW == 1) { return n * 0.5 + 0.5; }
  // in linear light: the sun under its soft shadow, the sky's light by how open the surface is, then the fog
  let lit = pow(max(colourAt(p), vec3f(0.0)), vec3f(2.2)) * (SUN_COLOUR * max(dot(n, SUN_DIR), 0.0) * shadow(p, n) + AMBIENT * skyLight(n) * occlusion(p, n));
  return filmic(mix(FOG_COLOUR, lit, exp(-FOG_DENSITY * hit.x)));
}

@compute @workgroup_size(16, 16)
fn main_image(@builtin(global_invocation_id) id: vec3u) {
  let screen_size = textureDimensions(screen);
  if (id.x >= screen_size.x || id.y >= screen_size.y) { return; }
  let size = vec2f(screen_size);
  let fragCoord = vec2f(f32(id.x) + 0.5, size.y - f32(id.y) - 0.5);
  let pointer = vec2f(mouse.pos);
  let turn = select(vec2f(pointer.x, size.y - pointer.y) / size, vec2f(0.5), all(pointer == vec2f(0.0)));
  // compute.toys shows linear colour
  textureStore(screen, id.xy, vec4f(pow(render(fragCoord, size, turn), vec3f(2.2)), 1.0));
}`,
}
