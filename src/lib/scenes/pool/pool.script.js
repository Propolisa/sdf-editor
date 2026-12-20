// Pool: after WebGL Water by Evan Wallace (http://madebyevan.com/webgl-water/, MIT), its tricks on the scene's SDF.
// The nodes named Enclosure and Agitator are baked into distance volumes, which the water's caustics, reflections,
// refractions and displacement read, so any SDF works at the same cost. Drag the agitator to move it, drag over the
// water for drops; G toggles gravity, Space pauses. The Pool tab picks the enclosure and the agitator.
export default async (ctx) => {
  const { BABYLON: B, scene, engine, z } = ctx
  const SIM = 256
  const CAUSTICS = 1024
  const MAX_DROPS = 32
  const UA = '#define DISABLE_UNIFORMITY_ANALYSIS\n'
  // the original's light and sphere, mirrored in z: the editor's world is left-handed
  const LIGHT = normalize([2, 2, 1])
  const START = [-0.4, -0.75, -0.2]
  const AGITATOR_RADIUS = 0.25
  const HAIR = 0.002
  const own = ctx.own

  // ---- the shapes the Pool tab offers
  const ENCLOSURE_INNER = [1, 1, 1]
  const RIM = 2 / 12
  const WALL = 0.06
  const CUTAWAY = [[1, 0, 0, 1 + HAIR], [-1, 0, 0, 1 + HAIR], [0, 0, 1, 1 + HAIR], [0, 0, -1, 1 + HAIR], [0, 1, 0, 1 + HAIR], [0, -1, 0, RIM - HAIR]]
  const box = (b, t, extra = {}) => ({ op: 'sdBox', args: { b }, material: {}, modifiers: [{ op: 'opTranslate', args: { t } }], children: [], ...extra })
  const WHITE = { r: 1, g: 1, b: 1, metallic: 0, roughness: 1 }
  const GREY = { r: 0.5, g: 0.5, b: 0.5, metallic: 0, roughness: 1 }
  const ENCLOSURES = {
    BOX: {
      name: 'Box',
      description: "The original's open box",
      json: () => ({
        op: 'opSubtract', args: {}, material: WHITE, modifiers: [],
        children: [box([1 + WALL, (RIM + 1 + WALL) / 2, 1 + WALL], [0, (RIM - 1 - WALL) / 2, 0], { material: WHITE }), box([1, 1, 1], [0, 0, 0], { material: WHITE })],
      }),
    },
  }
  const AGITATORS = {
    SPHERE: { name: 'Sphere', description: "The original's ball", json: () => ({ op: 'sdSphere', args: { r: AGITATOR_RADIUS }, material: GREY, modifiers: [], children: [] }) },
  }
  const enclosureOf = (kind) => ({ ...ENCLOSURES[kind].json(), name: 'Enclosure' })
  const agitatorOf = (kind, t) => ({ op: 'opUnion', args: {}, name: 'Agitator', material: GREY, modifiers: [{ op: 'opTranslate', args: { t } }], children: [AGITATORS[kind].json()] })
  const meta = (table, description) => ({ description, names: map(table, (v) => v.name), descriptions: map(table, (v) => v.description) })

  const props = ctx.properties(
    z.object({
      enclosure: z.enum(Object.keys(ENCLOSURES)).default('BOX').meta(meta(ENCLOSURES, 'What holds the water')),
      agitator: z.enum(Object.keys(AGITATORS)).default('SPHERE').meta(meta(AGITATORS, 'What moves in the water')),
      gravity: z.boolean().default(false).meta({ description: 'The agitator falls and floats (G)' }),
      paused: z.boolean().default(false).meta({ description: 'Time stands still (Space)' }),
    }),
    {
      update: (values, key) => {
        if (key === 'enclosure') ctx.replace('Enclosure', enclosureOf(values.enclosure))
        if (key === 'agitator') ctx.replace('Agitator', agitatorOf(values.agitator, agitatorCentre()))
        if (key === 'enclosure' || key === 'agitator') rebake()
      },
    },
  )

  // ---- distance volumes: a subtree's distance and colour on a grid, its z slices tiled in a 2D atlas (filtered in x
  // and y by the sampler, in z by hand), baked by the core's interpreter a few rows of tiles a frame
  const volumeCode = (name) => `uniform sampler2D ${name}Atlas;
uniform vec3 ${name}Min;
uniform vec4 ${name}Size;
uniform vec3 ${name}Info;
vec4 ${name}Tile(vec2 g, float z) {
  vec2 tile = vec2(mod(z, ${name}Size.w), floor(z / ${name}Size.w));
  // (an explicit level: Direct3D unrolls loops that sample with derivatives)
  return textureLod(${name}Atlas, (tile * ${name}Size.xy + g + 0.5) / ${name}Info.yz, 0.0);
}
vec4 ${name}(vec3 p) {
  vec3 g = (p - ${name}Min) / ${name}Info.x;
  vec3 q = clamp(g, vec3(0.0), ${name}Size.xyz - 1.0);
  float z = min(floor(q.z), ${name}Size.z - 2.0);
  vec4 v = mix(${name}Tile(q.xy, z), ${name}Tile(q.xy, z + 1.0), q.z - z);
  float beyond = length(g - q) * ${name}Info.x;
  // (beyond the grid, about as far as a round body's surface would be)
  if (beyond > 0.0) v.x = length(vec2(beyond, max(v.x, 0.0)));
  return v;
}
`
  const volumeUniforms = (name) => [`${name}Min`, `${name}Size`, `${name}Info`]
  const bindVolume = (effect, name, v) => {
    effect.setTexture(`${name}Atlas`, v.atlas)
    effect.setFloat3(`${name}Min`, ...v.min)
    effect.setFloat4(`${name}Size`, ...v.n, v.cols)
    effect.setFloat3(`${name}Info`, v.step, v.width, v.height)
  }
  const BAKE = (code) => `${UA}precision highp float;
varying vec2 vUV;
uniform vec3 bakeMin;
uniform float bakeStep;
uniform vec4 bakeSize;
uniform vec4 bakeRows;
${code}
void main(void) {
  vec2 px = floor(vec2(vUV.x * bakeRows.z, (bakeRows.x + vUV.y * bakeRows.y) * bakeSize.y));
  vec2 tile = floor(px / bakeSize.xy);
  vec2 g = px - tile * bakeSize.xy;
  float z = min(tile.y * bakeSize.w + tile.x, bakeSize.z - 1.0);
  vec3 p = bakeMin + vec3(g, z) * bakeStep;
  float d = sdfDistance(p);
  vec3 colour = vec3(1.0);
  if (abs(d) < 3.0 * bakeStep) colour = sdfSurface(p).colour.rgb;
  gl_FragColor = vec4(d, colour);
}`
  const renderer = own(new B.EffectRenderer(engine))
  let viewport = null
  renderer.setViewport = () => engine.setViewport(viewport ?? new B.Viewport(0, 0, 1, 1))
  const target = (name, size, type, filter = B.Texture.BILINEAR_SAMPLINGMODE, depth = false) => {
    const t = new B.RenderTargetTexture(name, size, scene, { type, generateMipMaps: false, generateDepthBuffer: depth, samplingMode: filter })
    t.wrapU = t.wrapV = B.Texture.CLAMP_ADDRESSMODE
    t.anisotropicFilteringLevel = 1
    return t
  }

  // a volume of json over its bound (or box: [min, max]), voxels apart by step at most n along its longest side
  function makeVolume(name, json, { box: given, n, margin }) {
    const program = ctx.sdfProgram(json)
    const [x, y, zc, r] = program.bound ?? [0, 0, 0, 1]
    const [min, max] = given ?? [[x - r - margin, y - r - margin, zc - r - margin], [x + r + margin, y + r + margin, zc + r + margin]]
    const step = Math.max(...max.map((v, i) => v - min[i])) / (n - 1)
    const dims = max.map((v, i) => Math.ceil((v - min[i]) / step) + 1)
    const cols = Math.ceil(Math.sqrt(dims[2]))
    const rows = Math.ceil(dims[2] / cols)
    const width = cols * dims[0]
    const height = rows * dims[1]
    const atlas = target(`pool-${name}`, { width, height }, B.Constants.TEXTURETYPE_HALF_FLOAT)
    const wrapper = new B.EffectWrapper({ engine, name: ctx.unique(`poolBake${name}`), fragmentShader: BAKE(program.code), uniformNames: ['bakeMin', 'bakeStep', 'bakeSize', 'bakeRows'], samplerNames: ['sdfProgram'] })
    const v = { name, json, min, step, n: dims, cols, rows, width, height, atlas, bound: program.bound, row: 0, ready: false }
    let rowsNow = [0, 1]
    wrapper.onApplyObservable.add(() => {
      const e = wrapper.effect
      e.setTexture('sdfProgram', program.texture)
      e.setFloat3('bakeMin', ...min)
      e.setFloat('bakeStep', step)
      e.setFloat4('bakeSize', ...dims, cols)
      e.setFloat4('bakeRows', rowsNow[0], rowsNow[1], width, 0)
    })
    // bakes rows of tiles: all of them, or count from where it stopped; true once whole
    v.bake = (count = rows) => {
      if (!wrapper.isReady()) return false
      const from = v.row
      const to = Math.min(rows, from + count)
      rowsNow = [from, to - from]
      viewport = new B.Viewport(0, from / rows, 1, (to - from) / rows)
      renderer.render(wrapper, atlas)
      viewport = null
      v.row = to === rows ? 0 : to
      v.ready ||= to === rows
      return to === rows
    }
    v.dispose = () => {
      wrapper.dispose()
      atlas.dispose()
      program.texture.dispose()
    }
    return v
  }

  // ---- the shared GLSL: the scene's distance from both volumes, its trace and normal, and the original's shading
  const COMMON = `${UA}precision highp float;
const float IOR_AIR = 1.0;
const float IOR_WATER = 1.333;
const vec3 abovewaterColor = vec3(0.25, 1.0, 1.25);
const vec3 underwaterColor = vec3(0.4, 0.9, 1.0);
const float AO_RADIUS = ${AGITATOR_RADIUS.toFixed(3)};
uniform vec3 light;
uniform sampler2D water;
uniform mat4 agitatorInverse;
${volumeCode('enclosure')}
${volumeCode('agitator')}
vec4 agitatorAt(vec3 p) { return agitator((agitatorInverse * vec4(p, 1.0)).xyz); }
float sceneDistance(vec3 p) { return min(enclosure(p).x, agitatorAt(p).x); }
float traceScene(vec3 origin, vec3 ray, float far) {
  float t = 0.0;
  for (int i = 0; i < 48; i++) {
    float d = sceneDistance(origin + ray * t);
    if (d < 0.002) return t;
    t += d;
    if (t > far) break;
  }
  return -1.0;
}
vec3 sceneNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float h = 0.008;
  return normalize(k.xyy * sceneDistance(p + k.xyy * h) + k.yyx * sceneDistance(p + k.yyx * h) + k.yxy * sceneDistance(p + k.yxy * h) + k.xxx * sceneDistance(p + k.xxx * h));
}
vec3 refractedLight() { return refract(-light, vec3(0.0, 1.0, 0.0), IOR_AIR / IOR_WATER); }
vec2 causticCoord(vec3 p, vec3 l) { return 0.75 * (p.xz - p.y * l.xz / l.y) * 0.5 + 0.5; }
`
  const SHADE = `uniform sampler2D tiles;
uniform sampler2D causticTex;
// the light toward dir through the air, softened at the edges of what blocks it
float airShadow(vec3 p, vec3 dir) {
  float lit = 1.0;
  float t = 0.02;
  for (int i = 0; i < 12; i++) {
    float d = sceneDistance(p + dir * t);
    lit = min(lit, 8.0 * d / t);
    t += clamp(d, 0.02, 0.2);
    if (lit < 0.001 || t > 1.5) break;
  }
  return clamp(lit, 0.0, 1.0);
}
vec3 tileAt(vec3 p, vec3 n) {
  vec3 a = abs(n);
  if (a.x > a.y && a.x > a.z) return texture2D(tiles, p.yz * 0.5 + vec2(1.0, 0.5)).rgb;
  if (a.z > a.y) return texture2D(tiles, p.yx * 0.5 + vec2(1.0, 0.5)).rgb;
  return texture2D(tiles, p.xz * 0.5 + 0.5).rgb;
}
bool inWater(vec3 p) { return max(abs(p.x), abs(p.z)) < 1.0 && p.y < texture2D(water, p.xz * 0.5 + 0.5).r; }
// the light a surface point takes, as the original lights its walls and sphere: caustics under water, shadowed where
// the caustics' map holds a nearer hit, and the agitator's and the walls' occlusion of each other
vec3 poolLight(vec3 p, vec3 n, bool agitating) {
  vec3 l = refractedLight();
  float diffuse = max(0.0, dot(-l, n));
  bool under = inWater(p);
  float lit = 0.0;
  if (under) {
    vec4 caustic = texture2D(causticTex, causticCoord(p, l));
    lit = caustic.r * (1.0 - smoothstep(0.02, 0.08, -p.y - caustic.g));
  }
  if (agitating) {
    float ao = 1.0 - 0.9 * pow(AO_RADIUS / (AO_RADIUS + max(enclosure(p).x, 0.0)), 3.0);
    return vec3(ao + diffuse * (under ? 4.0 * lit : 1.0));
  }
  float ao = 1.0 - 0.9 * pow(AO_RADIUS / (AO_RADIUS + max(agitatorAt(p).x, 0.0)), 4.0);
  float scale = 0.5 / length(p) * ao + diffuse * (under ? 2.0 * lit : 0.5 * airShadow(p + n * 0.01, -l));
  return tileAt(p, n) * scale;
}
`

  // ---- the water's simulation, as the original's with the agitator's displacement from its occupancy
  const QUAD = `precision highp float;
attribute vec2 position;
varying vec2 vUV;
void main(void) {
  vUV = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`
  const SIM_FRAGMENT = `${UA}precision highp float;
const float PI = 3.141592653589793;
uniform sampler2D state;
uniform vec2 delta;
uniform float stepping;
#ifdef DROPS
uniform vec4 drops[${MAX_DROPS}];
uniform float dropCount;
uniform sampler2D occupiedBefore;
uniform sampler2D occupiedNow;
uniform float displacing;
// the height a unit of the agitator's submerged length moves, set once so the sphere's path matches the original's waves
const float DISPLACEMENT = 0.13;
#endif
varying vec2 vUV;
vec2 clampCell(vec2 cell) { return clamp(cell, vec2(0.0), vec2(${SIM - 1}.0)); }
vec4 value(vec2 cell) {
  vec2 coord = (clampCell(cell) + 0.5) * delta;
  vec4 info = texture2D(state, coord);
#ifdef DROPS
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (float(i) >= dropCount) break;
    float drop = max(0.0, 1.0 - length(drops[i].xy * 0.5 + 0.5 - coord) / drops[i].z);
    drop = 0.5 - cos(drop * PI) * 0.5;
    info.r += drop * drops[i].w;
  }
  // the column the agitator held last step and holds now: the water it leaves fills, the water it takes rises
  if (displacing > 0.5) info.r += (texture2D(occupiedBefore, coord).r - texture2D(occupiedNow, coord).r) * DISPLACEMENT;
#endif
  return info;
}
vec4 advanced(vec2 cell) {
  cell = clampCell(cell);
  vec4 info = value(cell);
  if (stepping < 0.5) return info;
  float average = (value(cell - vec2(1.0, 0.0)).r + value(cell - vec2(0.0, 1.0)).r + value(cell + vec2(1.0, 0.0)).r + value(cell + vec2(0.0, 1.0)).r) * 0.25;
  info.g += (average - info.r) * 2.0;
  info.g *= 0.995;
  info.r += info.g;
  return info;
}
void main(void) {
  vec2 cell = floor(vUV / delta);
  vec4 info = advanced(cell);
#ifdef NORMALS
  vec3 dx = vec3(delta.x, advanced(cell + vec2(1.0, 0.0)).r - info.r, 0.0);
  vec3 dy = vec3(0.0, advanced(cell + vec2(0.0, 1.0)).r - info.r, delta.y);
  info.ba = normalize(cross(dy, dx)).xz;
#endif
  gl_FragColor = info;
}`
  // the length of each sim texel's water column (from the floor to the rest surface) inside the agitator, only within
  // its footprint
  // the agitator's surface softened over SOFT either side: a sharp edge would feed the grid's checkerboard mode, which grows
  const OCCUPANCY = `${COMMON}
const float SOFT = 0.05;
uniform vec2 delta;
uniform vec4 footprint;
varying vec2 vUV;
void main(void) {
  vec2 xz = (floor(vUV / delta) + 0.5) * delta * 2.0 - 1.0;
  float occupied = 0.0;
  if (length(xz - footprint.xy) < footprint.z && footprint.w > -1.0) {
    float bottom = max(-1.0, footprint.w);
    float dy = -bottom / 16.0;
    for (int i = 0; i < 16; i++) {
      float d = agitatorAt(vec3(xz.x, bottom + (float(i) + 0.5) * dy, xz.y)).x;
      occupied += smoothstep(SOFT, -SOFT, d);
    }
    occupied *= dy;
  }
  gl_FragColor = vec4(occupied, 0.0, 0.0, 1.0);
}`

  // ---- caustics: each grid vertex's refracted light marched to what it hits, written where that lies in the light's
  // map with how much the water focuses it and how deep the hit is (the nearest kept), for shadows from any shape
  const CAUSTICS_VERTEX = `${COMMON}
attribute vec3 position;
varying vec3 oldPos;
varying vec3 newPos;
varying float depth;
varying float rim;
vec3 hit(vec3 origin, vec3 ray) {
  float t = 0.0;
  for (int i = 0; i < 24; i++) {
    float d = sceneDistance(origin + ray * t);
    if (d < 0.002 || t > 3.0) break;
    t += d;
  }
  return origin + ray * t;
}
float lightThrough(vec3 p) {
  float lit = 1.0;
  float t = 0.01;
  for (int i = 0; i < 8; i++) {
    float d = sceneDistance(p + light * t);
    lit = min(lit, 10.0 * d / t);
    t += clamp(d, 0.02, 0.15);
    if (lit < 0.001 || t > 1.0) break;
  }
  return clamp(lit, 0.0, 1.0);
}
void main(void) {
  vec4 info = texture2D(water, position.xy * 0.5 + 0.5);
  info.ba *= 0.5;
  vec3 normal = vec3(info.b, sqrt(1.0 - dot(info.ba, info.ba)), info.a);
  vec3 l = refractedLight();
  vec3 ray = refract(-light, normal, IOR_AIR / IOR_WATER);
  vec3 surface = position.xzy;
  oldPos = hit(surface, l);
  newPos = hit(surface + vec3(0.0, info.r, 0.0), ray);
  rim = lightThrough(surface + vec3(0.0, info.r, 0.0));
  depth = -newPos.y;
  gl_Position = vec4(0.75 * (newPos.xz - newPos.y * l.xz / l.y), clamp(depth / 4.0 + 0.25, 0.0, 1.0), 1.0);
}`
  const CAUSTICS_FRAGMENT = `precision highp float;
varying vec3 oldPos;
varying vec3 newPos;
varying float depth;
varying float rim;
void main(void) {
  float oldArea = length(dFdx(oldPos)) * length(dFdy(oldPos));
  float newArea = length(dFdx(newPos)) * length(dFdy(newPos));
  gl_FragColor = vec4(oldArea / newArea * 0.2 * rim, depth, 0.0, 1.0);
}`

  // ---- the water's surface, seen from above or below, its rays traced through the volumes
  const WATER_VERTEX = `${COMMON}
attribute vec3 position;
uniform mat4 viewProjection;
varying vec3 vPosition;
void main(void) {
  vec4 info = texture2D(water, position.xy * 0.5 + 0.5);
  vPosition = position.xzy;
  vPosition.y += info.r;
  gl_Position = viewProjection * vec4(vPosition, 1.0);
}`
  const WATER_FRAGMENT = `${COMMON}${SHADE}
uniform vec3 eye;
uniform samplerCube sky;
varying vec3 vPosition;
vec3 surfaceRayColor(vec3 origin, vec3 ray, vec3 waterColor) {
  vec3 color;
  float t = traceScene(origin, ray, 4.0);
  if (t >= 0.0) {
    vec3 p = origin + ray * t;
    vec4 e = enclosure(p);
    vec4 a = agitatorAt(p);
    bool agitating = a.x < e.x;
    color = (agitating ? a.yzw : e.yzw) * poolLight(p, sceneNormal(p), agitating);
  } else {
    color = textureCube(sky, vec3(ray.x, ray.y, -ray.z)).rgb;
    color += vec3(pow(max(0.0, dot(light, ray)), 5000.0)) * vec3(10.0, 8.0, 6.0);
  }
  if (ray.y < 0.0) color *= waterColor;
  return color;
}
void main(void) {
  vec2 coord = vPosition.xz * 0.5 + 0.5;
  vec4 info = texture2D(water, coord);
  // make water look more peaked
  for (int i = 0; i < 5; i++) {
    coord += info.ba * 0.005;
    info = texture2D(water, coord);
  }
  vec3 normal = vec3(info.b, sqrt(1.0 - dot(info.ba, info.ba)), info.a);
  vec3 incomingRay = normalize(vPosition - eye);
  if (eye.y < vPosition.y) {
    normal = -normal;
    vec3 reflectedRay = reflect(incomingRay, normal);
    vec3 refractedRay = refract(incomingRay, normal, IOR_WATER / IOR_AIR);
    float fresnel = mix(0.5, 1.0, pow(1.0 - dot(normal, -incomingRay), 3.0));
    vec3 reflectedColor = surfaceRayColor(vPosition, reflectedRay, underwaterColor);
    vec3 refractedColor = surfaceRayColor(vPosition, refractedRay, vec3(1.0)) * vec3(0.8, 1.0, 1.1);
    gl_FragColor = vec4(mix(reflectedColor, refractedColor, (1.0 - fresnel) * length(refractedRay)), 1.0);
  } else {
    vec3 reflectedRay = reflect(incomingRay, normal);
    vec3 refractedRay = refract(incomingRay, normal, IOR_AIR / IOR_WATER);
    float fresnel = mix(0.25, 1.0, pow(1.0 - dot(normal, -incomingRay), 3.0));
    vec3 reflectedColor = surfaceRayColor(vPosition, reflectedRay, abovewaterColor);
    vec3 refractedColor = surfaceRayColor(vPosition, refractedRay, abovewaterColor);
    gl_FragColor = vec4(mix(refractedColor, reflectedColor, fresnel), 1.0);
  }
}`

  // ---- state, targets and passes
  const sim = { drops: [], dropData: new Float32Array(4 * MAX_DROPS), count: 0, stepping: 1, displacing: 0 }
  const agitating = { velocity: [0, 0, 0], held: false, moved: true, pending: null, transform: B.Matrix.Identity() }
  // float heights as the original keeps them, read nearest where float can't filter (WebGPU without float32-filterable)
  const simFilter = engine.getCaps().textureFloatLinearFiltering ? B.Texture.BILINEAR_SAMPLINGMODE : B.Texture.NEAREST_SAMPLINGMODE
  const water = own(target('pool-water', SIM, B.Constants.TEXTURETYPE_FLOAT, simFilter))
  const scratch = own(target('pool-scratch', SIM, B.Constants.TEXTURETYPE_FLOAT, simFilter))
  const occupied = [0, 1].map((i) => own(target(`pool-occupied${i}`, SIM, B.Constants.TEXTURETYPE_HALF_FLOAT, B.Texture.NEAREST_SAMPLINGMODE)))
  const caustics = own(target('pool-caustics', CAUSTICS, B.Constants.TEXTURETYPE_HALF_FLOAT, B.Texture.BILINEAR_SAMPLINGMODE, true))
  const volumes = { enclosure: null, agitator: null }
  const pass = (name, fragmentShader, uniforms, samplers, defines = '') =>
    own(new B.EffectWrapper({ engine, name: ctx.unique(name), vertexShader: QUAD, fragmentShader, defines, uniformNames: uniforms, samplerNames: samplers }))
  const VOLUME_UNIFORMS = ['light', 'agitatorInverse', ...volumeUniforms('enclosure'), ...volumeUniforms('agitator')]
  const VOLUME_SAMPLERS = ['water', 'enclosureAtlas', 'agitatorAtlas']
  const dropPass = pass('poolDrops', SIM_FRAGMENT, ['delta', 'stepping', 'drops', 'dropCount', 'displacing'], ['state', 'occupiedBefore', 'occupiedNow'], '#define DROPS')
  const normalPass = pass('poolNormals', SIM_FRAGMENT, ['delta', 'stepping'], ['state'], '#define NORMALS')
  const occupancyPass = pass('poolOccupancy', OCCUPANCY, ['delta', 'footprint', ...VOLUME_UNIFORMS], VOLUME_SAMPLERS)
  const causticsPass = own(new B.EffectWrapper({ engine, name: ctx.unique('poolCaustics'), vertexShader: CAUSTICS_VERTEX, fragmentShader: CAUSTICS_FRAGMENT, attributeNames: ['position'], uniformNames: VOLUME_UNIFORMS, samplerNames: VOLUME_SAMPLERS }))

  // the volumes' and the light's uniforms, on any of the passes and materials
  const bindScene = (e) => {
    e.setFloat3('light', ...LIGHT)
    e.setMatrix('agitatorInverse', agitating.transform)
    e.setTexture('water', water)
    bindVolume(e, 'enclosure', volumes.enclosure)
    bindVolume(e, 'agitator', volumes.agitator)
  }
  const ready = () => volumes.enclosure?.ready && volumes.agitator?.ready
  const delta = 1 / SIM
  const bindSim = (p, input, more) =>
    p.onApplyObservable.add(() => {
      const e = p.effect
      e.setTexture('state', input)
      e.setFloat2('delta', delta, delta)
      e.setFloat('stepping', sim.stepping)
      more?.(e)
    })
  let now = 0
  bindSim(dropPass, water, (e) => {
    e.setArray4('drops', sim.dropData)
    e.setFloat('dropCount', sim.count)
    e.setFloat('displacing', sim.displacing)
    e.setTexture('occupiedBefore', occupied[1 - now])
    e.setTexture('occupiedNow', occupied[now])
  })
  bindSim(normalPass, scratch)
  occupancyPass.onApplyObservable.add(() => {
    const e = occupancyPass.effect
    bindScene(e)
    e.setFloat2('delta', delta, delta)
    const [x, y, zc, r] = agitatorBound()
    e.setFloat4('footprint', x, zc, r + 0.05 + 2 * delta, Math.min(0, y + r) > Math.max(-1, y - r) ? y - r : -2)
  })

  // the agitator's bound in the world: its volume's sphere moved where the node is
  const agitatorBound = () => {
    const [x, y, zc, r] = volumes.agitator.bound ?? [0, 0, 0, AGITATOR_RADIUS]
    const c = agitatorCentre()
    return [x + c[0], y + c[1], zc + c[2], r]
  }
  const agitatorNode = () => ctx.node('Agitator')
  const translation = () => agitatorNode()?.modifiers.find((m) => m.op === 'opTranslate')
  const agitatorCentre = () => [...(translation()?.args.t ?? START)]
  // set in the next frame hook, where args animate the view
  const setCentre = (c) => (agitating.pending = c)
  const applyCentre = () => {
    const move = translation()
    if (!move || !agitating.pending) return
    move.args.t = agitating.pending
    agitating.pending = null
    agitating.moved = true
  }
  const updateTransform = () => B.Matrix.TranslationToRef(...agitatorCentre().map((v) => -v), agitating.transform)

  // ---- the volumes, baked again when their subtrees change
  const ENCLOSURE_BOX = [[-1.4, -1.2, -1.4], [1.4, 0.9, 1.4]]
  const jsonOf = (node) => node && JSON.stringify(node.serialize(true))
  const localJson = (node) => ({ ...node.serialize(true), modifiers: node.modifiers.filter((m) => m.op !== 'opTranslate').map((m) => m.config()) })
  let baked = { enclosure: null, agitator: null }
  function rebake() {
    const enclosure = ctx.node('Enclosure')
    const agitator = agitatorNode()
    const keys = { enclosure: jsonOf(enclosure), agitator: agitator && JSON.stringify(localJson(agitator)) }
    if (keys.enclosure && keys.enclosure !== baked.enclosure) {
      volumes.enclosure?.dispose()
      volumes.enclosure = makeVolume('enclosure', enclosure.serialize(true), { box: ENCLOSURE_BOX, n: 160 })
    }
    if (keys.agitator && keys.agitator !== baked.agitator) {
      volumes.agitator?.dispose()
      volumes.agitator = makeVolume('agitator', localJson(agitator), { n: 64, margin: 0.06 })
    }
    baked = keys
  }
  own(() => Object.values(volumes).forEach((v) => v?.dispose()))
  // a few rows a frame, so a deep tree's bake never holds the GPU long
  const bakeSome = () => {
    for (const v of Object.values(volumes)) if (v && !v.ready) v.bake(2)
  }

  // ---- textures the original's page loads: its tiles and sky, rows flipped as GL uploads them
  const [tile, ...faces] = await Promise.all(['tiles', 'xpos', 'xneg', 'ypos', 'ypos', 'zpos', 'zneg'].map((n) => flippedPixels(ctx.assets[`${n}.jpg`])))
  const tiles = own(new B.RawTexture(tile.data, tile.size, tile.size, B.Constants.TEXTUREFORMAT_RGBA, scene, true, false, B.Texture.TRILINEAR_SAMPLINGMODE))
  tiles.wrapU = tiles.wrapV = B.Texture.WRAP_ADDRESSMODE
  tiles.anisotropicFilteringLevel = 1
  const sky = own(new B.RawCubeTexture(scene, faces.map((f) => f.data), faces[0].size, B.Constants.TEXTUREFORMAT_RGBA, B.Constants.TEXTURETYPE_UNSIGNED_BYTE, false, false, B.Texture.BILINEAR_SAMPLINGMODE))
  sky.anisotropicFilteringLevel = 1

  // ---- the surface mesh: lightgl's plane over [-1, 1]² in xy, detail 200, drawn above and below
  const grid = plane(200)
  const surface = own(new B.Mesh('pool-water', scene))
  Object.assign(new B.VertexData(), grid).applyToMesh(surface)
  surface.alwaysSelectAsActiveMesh = true
  surface.isPickable = false
  const material = own(new B.ShaderMaterial(ctx.unique('poolWater'), scene, { vertexSource: WATER_VERTEX, fragmentSource: WATER_FRAGMENT }, {
    attributes: ['position'],
    uniforms: ['viewProjection', 'eye', ...VOLUME_UNIFORMS],
    samplers: [...VOLUME_SAMPLERS, 'tiles', 'causticTex', 'sky'],
  }))
  material.backFaceCulling = false
  surface.material = material
  surface.isVisible = false
  material.onBindObservable.add(() => {
    const e = material.getEffect()
    bindScene(e)
    e.setTexture('tiles', tiles)
    e.setTexture('causticTex', caustics)
    e.setTexture('sky', sky)
    e.setVector3('eye', scene.activeCamera.globalPosition)
  })

  // ---- the SDF's own surfaces lit as the original's walls and sphere (Rendered)
  const term = ctx.unique('poolLight')
  const addTerm = () => ctx.addLightTerm({
    name: term,
    code: `${COMMON}${SHADE}
vec3 ${term}(vec3 positionW, vec3 normalW) {
  bool agitating = agitatorAt(positionW).x < enclosure(positionW).x;
  vec3 c = poolLight(positionW, normalW, agitating);
  if (inWater(positionW)) c *= underwaterColor * 1.2;
  // the original's colours are the display's: linear here, as Rendered writes in gamma
  return pow(c, vec3(2.2));
}`,
    uniforms: VOLUME_UNIFORMS,
    samplers: [...VOLUME_SAMPLERS, 'tiles', 'causticTex'],
    bind: (e) => {
      bindScene(e)
      e.setTexture('tiles', tiles)
      e.setTexture('causticTex', caustics)
    },
  })

  // ---- a frame: drops waiting, the agitator's move, two steps, the normals, then the caustics
  function simulate(stepping) {
    sim.count = Math.min(sim.drops.length, MAX_DROPS)
    sim.drops.splice(0, sim.count).forEach((d, i) => sim.dropData.set(d, 4 * i))
    sim.stepping = stepping
    sim.displacing = stepping && agitating.moved ? 1 : 0
    if (sim.displacing) {
      now = 1 - now
      renderer.render(occupancyPass, occupied[now])
    }
    renderer.render(dropPass, scratch)
    renderer.render(normalPass, water)
  }
  const black = new B.Color4(0, 10, 0, 0)
  function updateCaustics() {
    const e = causticsPass.effect
    renderer.saveStates()
    renderer.setViewport()
    engine.bindFramebuffer(caustics.renderTarget)
    engine.clear(black, true, true, false)
    engine.setState(false)
    engine.setAlphaMode(B.Constants.ALPHA_DISABLE)
    engine.setDepthBuffer(true)
    engine.setDepthWrite(true)
    engine.setDepthFunction(B.Constants.LEQUAL)
    engine.enableEffect(causticsPass.drawWrapper)
    engine.bindBuffers({ position: surface.getVertexBuffer('position') }, surface.geometry.getIndexBuffer(), e)
    bindScene(e)
    engine.drawElementsType(B.Material.TriangleFillMode, 0, grid.indices.length)
    engine.unBindFramebuffer(caustics.renderTarget)
    renderer.restoreStates()
  }
  function fall(dt) {
    const c = agitatorCentre()
    const v = agitating.velocity
    if (agitating.held || !props.values.gravity) return (agitating.velocity = [0, 0, 0])
    // falls, slowed under water, and bounces off the floor
    const r = AGITATOR_RADIUS
    const under = Math.max(0, Math.min(1, (r - c[1]) / (2 * r)))
    v[1] -= 4 * (dt - 1.1 * dt * under)
    const speed = Math.hypot(...v)
    if (speed > 0) for (let k = 0; k < 3; k++) v[k] -= (v[k] / speed) * under * dt * speed * speed
    for (let k = 0; k < 3; k++) c[k] += v[k] * dt
    if (c[1] < r - 1) {
      c[1] = r - 1
      v[1] = Math.abs(v[1]) * 0.7
    }
    setCentre(c)
  }
  const passesReady = () => [dropPass, normalPass, occupancyPass, causticsPass].every((p) => p.isReady()) && material.isReady(surface)
  ctx.on('beforeFrame', (dt) => {
    rebake()
    bakeSome()
    if (!ready() || !passesReady()) return
    applyCentre()
    if (!surface.isVisible) {
      surface.isVisible = true
      addTerm()
      // Rendered, cut open as the original: the clip region keeps the water's column a hair past the pool's inner faces
      for (const view of ctx.views()) Object.assign(view.settings.display, { shading: 'rendered', clip: CUTAWAY })
    }
    if (!props.values.paused && dt < 1) {
      fall(dt)
      applyCentre()
      updateTransform()
      simulate(1)
      agitating.moved = false
      updateCaustics()
    } else if (sim.drops.length || agitating.moved) {
      updateTransform()
      simulate(0)
      agitating.moved = false
      updateCaustics()
    }
    ctx.redraw()
  })

  const addDrop = (x, zc, radius, strength) => sim.drops.push([x, zc, radius, strength])
  for (let i = 0; i < 20; i++) addDrop(Math.random() * 2 - 1, Math.random() * 2 - 1, 0.03, i & 1 ? 0.01 : -0.01)

  // ---- the pointer: drag the agitator in the view's plane, or draw drops on the water
  const rayAt = (e) => {
    const camera = e.view.camera
    const ndc = new B.Vector3((2 * e.x) / e.width - 1, 1 - (2 * e.y) / e.height, 0.5)
    const at = B.Vector3.TransformCoordinates(ndc, camera.getTransformationMatrix().clone().invert())
    const origin = camera.globalPosition.clone()
    return { origin, dir: at.subtract(origin).normalize() }
  }
  const onWater = ({ origin, dir }) => (dir.y < 0 ? origin.add(dir.scale(-origin.y / dir.y)) : null)
  const inAgitator = (id) => {
    let found = false
    agitatorNode()?.children.forEach(function visit(n) {
      found ||= n.id === id
      n.children.forEach(visit)
    })
    return found || agitatorNode()?.id === id
  }
  let drag = null
  ctx.on('pointerdown', (e) => {
    if (e.button !== 0) return
    const ray = rayAt(e)
    if (inAgitator(e.view.raymarcher.hovered())) {
      const normal = e.view.camera.getForwardRay().direction.negate()
      drag = { kind: 'agitator', normal, at: planeHit(ray, normal, B.Vector3.FromArray(agitatorCentre())) }
      agitating.held = true
      return e.consume()
    }
    const point = onWater(ray)
    if (point && Math.abs(point.x) < 1 && Math.abs(point.z) < 1) {
      drag = { kind: 'drops' }
      addDrop(point.x, point.z, 0.03, 0.01)
      e.consume()
    }
  })
  ctx.on('pointermove', (e) => {
    if (!drag) return
    const ray = rayAt(e)
    if (drag.kind === 'drops') {
      const point = onWater(ray)
      if (point && Math.abs(point.x) < 1 && Math.abs(point.z) < 1) addDrop(point.x, point.z, 0.03, 0.01)
      return
    }
    const next = planeHit(ray, drag.normal, drag.at)
    if (!next) return
    const move = next.subtract(drag.at)
    const c = agitatorCentre()
    const r = AGITATOR_RADIUS
    setCentre([clamp(c[0] + move.x, r - 1, 1 - r), clamp(c[1] + move.y, r - 1, 10), clamp(c[2] + move.z, r - 1, 1 - r)])
    drag.at = next
  })
  ctx.on('pointerup', () => {
    drag = null
    agitating.held = false
  })
  const planeHit = ({ origin, dir }, normal, point) => {
    const facing = B.Vector3.Dot(normal, dir)
    if (Math.abs(facing) < 1e-6) return null
    return origin.add(dir.scale(-B.Vector3.Dot(normal, origin.subtract(point)) / facing))
  }

  // ---- the sidebar, the keys and the credit
  const toggle = (key) => props.set(key, !props.values[key])
  ctx.ui.defineOperator({ bl_idname: 'pool.gravity', bl_label: 'Gravity', bl_description: 'The agitator falls and floats', properties: z.object({}), execute: () => toggle('gravity') })
  ctx.ui.defineOperator({ bl_idname: 'pool.pause', bl_label: 'Pause', bl_description: 'Time stands still', properties: z.object({}), execute: () => toggle('paused') })
  ctx.ui.defineKeymap('Pool', [['G', 'pool.gravity'], ['SPACE', 'pool.pause']], { space_type: 'VIEW_3D' })
  ctx.ui.definePanel({
    bl_idname: 'VIEW3D_PT_pool', bl_space_type: 'VIEW_3D', bl_region_type: 'UI', bl_category: 'Pool', bl_label: 'Pool',
    draw: (layout) => {
      layout.prop(props, 'enclosure')
      layout.prop(props, 'agitator')
      layout.prop(props, 'gravity')
      layout.prop(props, 'paused')
      layout.label('Drag the agitator, or drag over the water')
    },
  })
  const credits = new Map()
  const credit = () => {
    for (const view of ctx.views()) {
      if (credits.get(view.element)?.isConnected) continue
      const a = document.createElement('a')
      a.href = 'http://madebyevan.com/webgl-water/'
      a.target = '_blank'
      a.rel = 'noopener'
      a.textContent = 'After WebGL Water by Evan Wallace'
      Object.assign(a.style, { position: 'absolute', left: '10px', bottom: '8px', color: 'rgba(255,255,255,0.75)', font: '12px sans-serif', zIndex: 5, textDecoration: 'none', pointerEvents: 'auto' })
      view.element.appendChild(a)
      credits.set(view.element, a)
    }
  }
  own(() => credits.forEach((a) => a.remove()))
  ctx.on('afterFrame', credit)
  scene.metadata = { ...scene.metadata, pool: { addDrop, setCentre, props } }
  own(() => delete scene.metadata.pool)

  function plane(detail) {
    const positions = []
    const indices = []
    for (let y = 0; y <= detail; y++)
      for (let x = 0; x <= detail; x++) {
        positions.push((2 * x) / detail - 1, (2 * y) / detail - 1, 0)
        if (x < detail && y < detail) {
          const i = x + y * (detail + 1)
          indices.push(i, i + 1, i + detail + 1, i + detail + 1, i + 1, i + detail + 2)
        }
      }
    return { positions, indices }
  }
  async function flippedPixels(url) {
    const image = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY' })
    const context = new OffscreenCanvas(image.width, image.height).getContext('2d')
    context.drawImage(image, 0, 0)
    return { size: image.width, data: new Uint8Array(context.getImageData(0, 0, image.width, image.height).data.buffer) }
  }
  function normalize(v) {
    const length = Math.hypot(...v)
    return v.map((x) => x / length)
  }
  function map(table, fn) {
    return Object.fromEntries(Object.entries(table).map(([k, v]) => [k, fn(v)]))
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v))
  }
}
