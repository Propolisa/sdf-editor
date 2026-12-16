// A scene's world, as Blender's: the sky behind it, one sun, the ambient light and an optional fog. The schema below is
// the source of truth: worldOf fills what a scene leaves out with its defaults and repairs what does not fit, so a scene
// from before worlds loads as Studio grey. Presets are plain data on the same schema.

const rgb = (r, g, b) => ({ r, g, b })
const DEGREES = Math.PI / 180

export const SKY_KINDS = ['solid', 'gradient', 'sky']

// the schema: each leaf a default, with its range or its choices
const SCHEMA = {
  sky: {
    kind: { default: 'solid', choices: SKY_KINDS },
    zenith: { default: rgb(0.28, 0.29, 0.31) },
    horizon: { default: rgb(0.28, 0.29, 0.31) },
    ground: { default: rgb(0.28, 0.29, 0.31) },
  },
  sun: {
    // degrees above the horizon, and round from +z towards +x
    elevation: { default: 50, min: -90, max: 90 },
    azimuth: { default: 135, min: -360, max: 360 },
    colour: { default: rgb(1, 1, 1) },
    strength: { default: 1, min: 0, max: 20 },
    // the disc's angular diameter in degrees
    size: { default: 0.53, min: 0, max: 30 },
    visible: { default: false },
  },
  ambient: { default: 0.3, min: 0, max: 2 },
  fog: {
    colour: { default: rgb(0.28, 0.29, 0.31) },
    // per metre: 0 is none
    density: { default: 0, min: 0, max: 1 },
  },
}

const isLeaf = (s) => 'default' in s
const isColour = (v) => v && typeof v === 'object' && 'r' in v

function repair(schema, value) {
  if (!isLeaf(schema)) return Object.fromEntries(Object.entries(schema).map(([k, s]) => [k, repair(s, value?.[k])]))
  const d = schema.default
  if (schema.choices) return schema.choices.includes(value) ? value : d
  if (typeof d === 'boolean') return typeof value === 'boolean' ? value : d
  if (isColour(d)) return isColour(value) ? { r: num(value.r, d.r), g: num(value.g, d.g), b: num(value.b, d.b) } : { ...d }
  return Math.min(schema.max, Math.max(schema.min, num(value, d)))
}
const num = (v, d) => (Number.isFinite(v) ? v : d)

/** a scene's world with every field there and in range */
export const worldOf = (world) => repair(SCHEMA, world)

// the ground below a horizon, as Blender's sky gives it: the horizon's colour, mostly greyed and darker
export const groundUnder = ({ r, g, b }) => {
  const grey = 0.2126 * r + 0.7152 * g + 0.0722 * b
  const tint = (c) => +(0.45 * (grey + 0.4 * (c - grey))).toFixed(3)
  return rgb(tint(r), tint(g), tint(b))
}
const sky = (kind, zenith, horizon) => ({ kind, zenith, horizon, ground: groundUnder(horizon) })

/** the looks to start from: { key: { title, world } } */
export const WORLD_PRESETS = {
  studio: { title: 'Studio grey', world: worldOf({}) },
  clearDay: {
    title: 'Clear day',
    world: worldOf({
      sky: sky('sky', rgb(0.18, 0.42, 0.85), rgb(0.7, 0.82, 0.95)),
      sun: { elevation: 45, azimuth: 150, colour: rgb(1, 0.96, 0.88), strength: 1.2, size: 2, visible: true },
      ambient: 0.35,
      fog: { colour: rgb(0.7, 0.82, 0.95), density: 0 },
    }),
  },
  sunset: {
    title: 'Sunset',
    world: worldOf({
      sky: sky('sky', rgb(0.16, 0.18, 0.42), rgb(0.98, 0.55, 0.28)),
      sun: { elevation: 6, azimuth: 200, colour: rgb(1, 0.62, 0.34), strength: 1.1, size: 3, visible: true },
      ambient: 0.25,
      fog: { colour: rgb(0.9, 0.55, 0.38), density: 0.01 },
    }),
  },
  overcast: {
    title: 'Overcast',
    world: worldOf({
      sky: sky('gradient', rgb(0.62, 0.65, 0.68), rgb(0.78, 0.8, 0.82)),
      sun: { elevation: 70, azimuth: 120, colour: rgb(0.92, 0.94, 1), strength: 0.45, size: 0, visible: false },
      ambient: 0.65,
      fog: { colour: rgb(0.78, 0.8, 0.82), density: 0.02 },
    }),
  },
  night: {
    title: 'Night',
    world: worldOf({
      sky: sky('gradient', rgb(0.01, 0.02, 0.06), rgb(0.06, 0.09, 0.18)),
      sun: { elevation: 35, azimuth: 230, colour: rgb(0.62, 0.72, 1), strength: 0.5, size: 1.5, visible: true },
      ambient: 0.12,
    }),
  },
}

/** the unit vector towards the sun, y up */
export function sunDirection({ elevation, azimuth }) {
  const e = elevation * DEGREES, a = azimuth * DEGREES
  return [Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)]
}

/** the sun's elevation and azimuth seen from the origin towards a point */
export function sunToward([x, y, z]) {
  const l = Math.hypot(x, y, z) || 1
  return { elevation: Math.asin(y / l) / DEGREES, azimuth: Math.atan2(x, z) / DEGREES }
}

const vec = ({ r, g, b }, s = 1) => [r * s, g * s, b * s]

/**
 * The world as one flat block that the march's lighting and the background both read, so every renderer and export
 * agrees. Colours are linear RGB; sunColour is already times strength. skyKind: 0 solid, 1 gradient, 2 sky.
 */
export function worldUniforms(world) {
  const w = worldOf(world)
  return {
    skyKind: SKY_KINDS.indexOf(w.sky.kind),
    zenith: vec(w.sky.zenith),
    horizon: vec(w.sky.horizon),
    ground: vec(w.sky.ground),
    sunDirection: sunDirection(w.sun),
    sunColour: vec(w.sun.colour, w.sun.strength),
    // cosine of the disc's angular radius, 1 when the disc is hidden
    sunDisc: w.sun.visible && w.sun.size > 0 ? Math.cos((w.sun.size / 2) * DEGREES) : 1,
    ambient: w.ambient,
    fogColour: vec(w.fog.colour),
    fogDensity: w.fog.density,
  }
}

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const smooth = (t) => t * t * (3 - 2 * t)

/** the background seen along a unit direction, with the sun's disc unless disc is false (light from the sky): the
 * reference every shader port follows */
export function skyColour(u, [x, y, z], { disc = true } = {}) {
  if (u.skyKind === 0) return u.horizon
  const up = Math.max(-1, Math.min(1, y))
  let colour = up >= 0 ? mix(u.horizon, u.zenith, u.skyKind === 2 ? Math.sqrt(up) : smooth(up)) : mix(u.horizon, u.ground, smooth(Math.min(1, -up * 4)))
  if (u.skyKind === 2 && up >= 0) {
    // a glow round the sun, wider near the horizon
    const toward = Math.max(0, x * u.sunDirection[0] + y * u.sunDirection[1] + z * u.sunDirection[2])
    colour = colour.map((v, i) => v + u.sunColour[i] * 0.25 * toward ** 8)
  }
  const cos = x * u.sunDirection[0] + y * u.sunDirection[1] + z * u.sunDirection[2]
  if (disc && u.sunDisc < 1 && cos > u.sunDisc) return u.sunColour.map((v) => Math.max(v, 1))
  return colour
}

// the shader's sky, as skyColour: skyLight(d) without the sun's disc, skyColour(d) with it
const SKY_CODE = {
  glsl: {
    v: (a) => `vec3(${a.map((n) => n.toFixed(4)).join(', ')})`,
    constant: (type, name, value) => `const ${{ v: 'vec3', f: 'float' }[type]} ${name} = ${value};`,
    light: (body) => `vec3 skyLight(vec3 d) {\n${body}\n}`,
    colour: (disc) => `vec3 skyColour(vec3 d) {\n  vec3 c = skyLight(d);\n${disc}  return c;\n}`,
    if: (cond, then) => `  if (${cond}) ${then};\n`,
    up: 'float up = clamp(d.y, -1.0, 1.0);',
    blend: (h, z, g, sky) => `vec3 c = up >= 0.0 ? mix(${h}, ${z}, ${sky ? 'sqrt(up)' : 'smoothstep(0.0, 1.0, up)'}) : mix(${h}, ${g}, smoothstep(0.0, 1.0, min(1.0, -up * 4.0)));`,
    max1: 'max(SUN_COLOUR, vec3(1.0))',
  },
  wgsl: {
    v: (a) => `vec3f(${a.map((n) => n.toFixed(4)).join(', ')})`,
    constant: (_, name, value) => `const ${name} = ${value};`,
    light: (body) => `fn skyLight(d: vec3f) -> vec3f {\n${body}\n}`,
    colour: (disc) => `fn skyColour(d: vec3f) -> vec3f {\n  var c = skyLight(d);\n${disc}  return c;\n}`,
    if: (cond, then) => `  if (${cond}) { ${then}; }\n`,
    up: 'let up = clamp(d.y, -1.0, 1.0);',
    blend: (h, z, g, sky) => `var c = select(mix(${h}, ${g}, smoothstep(0.0, 1.0, min(1.0, -up * 4.0))), mix(${h}, ${z}, ${sky ? 'sqrt(max(up, 0.0))' : 'smoothstep(0.0, 1.0, up)'}), up >= 0.0);`,
    max1: 'max(SUN_COLOUR, vec3f(1.0))',
  },
}

// linear light to the display's: the ACES filmic curve (Narkowicz's fit) on luminance, so bright light rolls off rather
// than clips and a colour keeps its hue, then the display's gamma. (The floor keeps pow off tiny values, which ANGLE's
// D3D turns to NaN.)
export const FILMIC_CODE = {
  wgsl: `fn filmic(c: vec3f) -> vec3f {
  let l = max(dot(c, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
  let curve = l * (2.51 * l + 0.03) / (l * (2.43 * l + 0.59) + 0.14);
  return pow(clamp(c * (curve / l), vec3f(1e-9), vec3f(1.0)), vec3f(1.0 / 2.2));
}`,
  glsl: `vec3 filmic(vec3 c) {
  float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
  float curve = l * (2.51 * l + 0.03) / (l * (2.43 * l + 0.59) + 0.14);
  return pow(clamp(c * (curve / l), 1e-9, 1.0), vec3(1.0 / 2.2));
}`,
}

/** the world as shader code in 'glsl' or 'wgsl', its values baked in: SUN_DIR, SUN_COLOUR, AMBIENT, FOG_COLOUR,
 * FOG_DENSITY, skyLight(d), skyColour(d) and filmic(c), for exports */
export function skyCode(language, u) {
  const L = SKY_CODE[language], v = L.v
  const constants = [
    L.constant('v', 'SUN_DIR', v(u.sunDirection)),
    L.constant('v', 'SUN_COLOUR', v(u.sunColour)),
    L.constant('f', 'AMBIENT', u.ambient.toFixed(4)),
    L.constant('v', 'FOG_COLOUR', v(u.fogColour)),
    L.constant('f', 'FOG_DENSITY', u.fogDensity.toFixed(5)),
  ]
  const light =
    u.skyKind === 0
      ? `  return ${v(u.horizon)};`
      : [`  ${L.up}`, `  ${L.blend(v(u.horizon), v(u.zenith), v(u.ground), u.skyKind === 2)}`, u.skyKind === 2 ? L.if('up >= 0.0', 'c += SUN_COLOUR * 0.25 * pow(max(dot(d, SUN_DIR), 0.0), 8.0)').trimEnd() : '', '  return c;']
          .filter(Boolean)
          .join('\n')
  const disc = u.sunDisc < 1 ? L.if(`dot(d, SUN_DIR) > ${u.sunDisc.toFixed(6)}`, `c = ${L.max1}`) : ''
  return [...constants, L.light(light), L.colour(disc), FILMIC_CODE[language]].join('\n')
}
