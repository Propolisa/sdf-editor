/*
 * After WebGL Water by Evan Wallace, http://madebyevan.com/webgl-water/
 * Copyright 2011 Evan Wallace, released under the MIT license (assets/LICENSE.txt)
 *
 * One set of GLSL shaders for Babylon's WebGL2 and WebGPU engines (Babylon converts them to WGSL).
 * createWater(ctx, options): ctx is { BABYLON, scene, assets }, assets mapping file names to URLs.
 */

const SIM_SIZE = 256
const CAUSTICS_SIZE = 1024
const MAX_DROPS = 32
const DISABLE_UA = '#define DISABLE_UNIFORMITY_ANALYSIS\n'

const QUAD_VERTEX = `precision highp float;
attribute vec2 position;
varying vec2 vUV;
void main(void) {
  vUV = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`

// one sim pass: DROPS adds drops and the sphere's displacement, then a step; NORMALS a step, then the normals
const SIM_FRAGMENT = `${DISABLE_UA}precision highp float;
const float PI = 3.141592653589793;
uniform sampler2D state;
uniform vec2 delta;
uniform float stepping;
#ifdef DROPS
uniform vec4 drops[${MAX_DROPS}];
uniform float dropCount;
uniform vec3 oldCenter;
uniform vec3 newCenter;
uniform float radius;
#endif
varying vec2 vUV;

vec2 clampCell(vec2 cell) {
  return clamp(cell, vec2(0.0), vec2(${SIM_SIZE - 1}.0));
}

#ifdef DROPS
float volumeInSphere(vec3 center, vec2 coord) {
  vec3 toCenter = vec3(coord.x * 2.0 - 1.0, 0.0, coord.y * 2.0 - 1.0) - center;
  float t = length(toCenter) / radius;
  float dy = exp(-pow(t * 1.5, 6.0));
  float ymin = min(0.0, center.y - dy);
  float ymax = min(max(0.0, center.y + dy), ymin + 2.0 * dy);
  return (ymax - ymin) * 0.1;
}
#endif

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
  if (radius > 0.0) {
    info.r += volumeInSphere(oldCenter, coord);
    info.r -= volumeInSphere(newCenter, coord);
  }
#endif
  return info;
}

vec4 advanced(vec2 cell) {
  cell = clampCell(cell);
  vec4 info = value(cell);
  if (stepping < 0.5) return info;
  float average = (
    value(cell - vec2(1.0, 0.0)).r +
    value(cell - vec2(0.0, 1.0)).r +
    value(cell + vec2(1.0, 0.0)).r +
    value(cell + vec2(0.0, 1.0)).r
  ) * 0.25;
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

const COMMON = `precision highp float;
const float IOR_AIR = 1.0;
const float IOR_WATER = 1.333;
const vec3 abovewaterColor = vec3(0.25, 1.0, 1.25);
const vec3 underwaterColor = vec3(0.4, 0.9, 1.0);
const float poolHeight = 1.0;
uniform vec3 light;
uniform vec3 sphereCenter;
uniform float sphereRadius;
uniform sampler2D water;

vec2 intersectCube(vec3 origin, vec3 ray, vec3 cubeMin, vec3 cubeMax) {
  vec3 tMin = (cubeMin - origin) / ray;
  vec3 tMax = (cubeMax - origin) / ray;
  vec3 t1 = min(tMin, tMax);
  vec3 t2 = max(tMin, tMax);
  float tNear = max(max(t1.x, t1.y), t1.z);
  float tFar = min(min(t2.x, t2.y), t2.z);
  return vec2(tNear, tFar);
}
`

const SURFACE = `${COMMON}
uniform sampler2D tiles;
uniform sampler2D causticTex;

float intersectSphere(vec3 origin, vec3 ray, vec3 sphereCenter, float sphereRadius) {
  vec3 toSphere = origin - sphereCenter;
  float a = dot(ray, ray);
  float b = 2.0 * dot(toSphere, ray);
  float c = dot(toSphere, toSphere) - sphereRadius * sphereRadius;
  float discriminant = b*b - 4.0*a*c;
  if (discriminant > 0.0) {
    float t = (-b - sqrt(discriminant)) / (2.0 * a);
    if (t > 0.0) return t;
  }
  return 1.0e6;
}

vec3 getSphereColor(vec3 point) {
  vec3 color = vec3(0.5);
  color *= 1.0 - 0.9 / pow((1.0 + sphereRadius - abs(point.x)) / sphereRadius, 3.0);
  color *= 1.0 - 0.9 / pow((1.0 + sphereRadius - abs(point.z)) / sphereRadius, 3.0);
  color *= 1.0 - 0.9 / pow((point.y + 1.0 + sphereRadius) / sphereRadius, 3.0);
  vec3 sphereNormal = (point - sphereCenter) / sphereRadius;
  vec3 refractedLight = refract(-light, vec3(0.0, 1.0, 0.0), IOR_AIR / IOR_WATER);
  float diffuse = max(0.0, dot(-refractedLight, sphereNormal)) * 0.5;
  vec4 info = texture2D(water, point.xz * 0.5 + 0.5);
  if (point.y < info.r) {
    vec4 caustic = texture2D(causticTex, 0.75 * (point.xz - point.y * refractedLight.xz / refractedLight.y) * 0.5 + 0.5);
    diffuse *= caustic.r * 4.0;
  }
  color += diffuse;
  return color;
}

vec3 getWallColor(vec3 point) {
  float scale = 0.5;
  vec3 wallColor;
  vec3 normal;
  if (abs(point.x) > 0.999) {
    wallColor = texture2D(tiles, point.yz * 0.5 + vec2(1.0, 0.5)).rgb;
    normal = vec3(-point.x, 0.0, 0.0);
  } else if (abs(point.z) > 0.999) {
    wallColor = texture2D(tiles, point.yx * 0.5 + vec2(1.0, 0.5)).rgb;
    normal = vec3(0.0, 0.0, -point.z);
  } else {
    wallColor = texture2D(tiles, point.xz * 0.5 + 0.5).rgb;
    normal = vec3(0.0, 1.0, 0.0);
  }
  scale /= length(point);
  scale *= 1.0 - 0.9 / pow(length(point - sphereCenter) / sphereRadius, 4.0);
  vec3 refractedLight = -refract(-light, vec3(0.0, 1.0, 0.0), IOR_AIR / IOR_WATER);
  float diffuse = max(0.0, dot(refractedLight, normal));
  vec4 info = texture2D(water, point.xz * 0.5 + 0.5);
  if (point.y < info.r) {
    vec4 caustic = texture2D(causticTex, 0.75 * (point.xz - point.y * refractedLight.xz / refractedLight.y) * 0.5 + 0.5);
    scale += diffuse * caustic.r * 2.0 * caustic.g;
  } else {
    vec2 t = intersectCube(point, refractedLight, vec3(-1.0, -poolHeight, -1.0), vec3(1.0, 2.0, 1.0));
    diffuse *= 1.0 / (1.0 + exp(-200.0 / (1.0 + 10.0 * (t.y - t.x)) * (point.y + refractedLight.y * t.y - 2.0 / 12.0)));
    scale += diffuse * 0.5;
  }
  return wallColor * scale;
}
`

const vertex = (body) => `${SURFACE}
attribute vec3 position;
uniform mat4 viewProjection;
varying vec3 vPosition;
void main(void) {
${body}
  gl_Position = viewProjection * vec4(vPosition, 1.0);
}`

const WATER_VERTEX = vertex(`  vec4 info = texture2D(water, position.xy * 0.5 + 0.5);
  vPosition = position.xzy;
  vPosition.y += info.r;`)

const WATER_FRAGMENT = `${DISABLE_UA}${SURFACE}
uniform vec3 eye;
uniform samplerCube sky;
varying vec3 vPosition;

vec3 getSurfaceRayColor(vec3 origin, vec3 ray, vec3 waterColor) {
  vec3 color;
  float q = intersectSphere(origin, ray, sphereCenter, sphereRadius);
  if (q < 1.0e6) {
    color = getSphereColor(origin + ray * q);
  } else if (ray.y < 0.0) {
    vec2 t = intersectCube(origin, ray, vec3(-1.0, -poolHeight, -1.0), vec3(1.0, 2.0, 1.0));
    color = getWallColor(origin + ray * t.y);
  } else {
    vec2 t = intersectCube(origin, ray, vec3(-1.0, -poolHeight, -1.0), vec3(1.0, 2.0, 1.0));
    vec3 hit = origin + ray * t.y;
    if (hit.y < 2.0 / 12.0) {
      color = getWallColor(hit);
    } else {
      color = textureCube(sky, ray).rgb;
      color += vec3(pow(max(0.0, dot(light, ray)), 5000.0)) * vec3(10.0, 8.0, 6.0);
    }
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
#ifdef UNDERWATER
  normal = -normal;
  vec3 reflectedRay = reflect(incomingRay, normal);
  vec3 refractedRay = refract(incomingRay, normal, IOR_WATER / IOR_AIR);
  float fresnel = mix(0.5, 1.0, pow(1.0 - dot(normal, -incomingRay), 3.0));
  vec3 reflectedColor = getSurfaceRayColor(vPosition, reflectedRay, underwaterColor);
  vec3 refractedColor = getSurfaceRayColor(vPosition, refractedRay, vec3(1.0)) * vec3(0.8, 1.0, 1.1);
  gl_FragColor = vec4(mix(reflectedColor, refractedColor, (1.0 - fresnel) * length(refractedRay)), 1.0);
#else
  vec3 reflectedRay = reflect(incomingRay, normal);
  vec3 refractedRay = refract(incomingRay, normal, IOR_AIR / IOR_WATER);
  float fresnel = mix(0.25, 1.0, pow(1.0 - dot(normal, -incomingRay), 3.0));
  vec3 reflectedColor = getSurfaceRayColor(vPosition, reflectedRay, abovewaterColor);
  vec3 refractedColor = getSurfaceRayColor(vPosition, refractedRay, abovewaterColor);
  gl_FragColor = vec4(mix(refractedColor, reflectedColor, fresnel), 1.0);
#endif
}`

const tinted = (color) => `${DISABLE_UA}${SURFACE}
varying vec3 vPosition;
void main(void) {
  gl_FragColor = vec4(${color}(vPosition), 1.0);
  vec4 info = texture2D(water, vPosition.xz * 0.5 + 0.5);
  if (vPosition.y < info.r) {
    gl_FragColor.rgb *= underwaterColor * 1.2;
  }
}`

const SPHERE_VERTEX = vertex('  vPosition = sphereCenter + position * sphereRadius;')
const POOL_VERTEX = vertex(`  vPosition = position;
  vPosition.y = ((1.0 - position.y) * (7.0 / 12.0) - 1.0) * poolHeight;`)

const CAUSTICS_VERTEX = `${COMMON}
attribute vec3 position;
varying vec3 oldPos;
varying vec3 newPos;
varying vec3 ray;

// project the ray onto the plane
vec3 project(vec3 origin, vec3 ray, vec3 refractedLight) {
  vec2 tcube = intersectCube(origin, ray, vec3(-1.0, -poolHeight, -1.0), vec3(1.0, 2.0, 1.0));
  origin += ray * tcube.y;
  float tplane = (-origin.y - 1.0) / refractedLight.y;
  return origin + refractedLight * tplane;
}

void main(void) {
  vec4 info = texture2D(water, position.xy * 0.5 + 0.5);
  info.ba *= 0.5;
  vec3 normal = vec3(info.b, sqrt(1.0 - dot(info.ba, info.ba)), info.a);
  vec3 refractedLight = refract(-light, vec3(0.0, 1.0, 0.0), IOR_AIR / IOR_WATER);
  ray = refract(-light, normal, IOR_AIR / IOR_WATER);
  oldPos = project(position.xzy, refractedLight, refractedLight);
  newPos = project(position.xzy + vec3(0.0, info.r, 0.0), ray, refractedLight);
  gl_Position = vec4(0.75 * (newPos.xz + refractedLight.xz / refractedLight.y), 0.0, 1.0);
}`

const CAUSTICS_FRAGMENT = `${COMMON}
varying vec3 oldPos;
varying vec3 newPos;
varying vec3 ray;

void main(void) {
  // a triangle that gets smaller gets brighter, and vice versa
  float oldArea = length(dFdx(oldPos)) * length(dFdy(oldPos));
  float newArea = length(dFdx(newPos)) * length(dFdy(newPos));
  gl_FragColor = vec4(oldArea / newArea * 0.2, 1.0, 0.0, 0.0);
  vec3 refractedLight = refract(-light, vec3(0.0, 1.0, 0.0), IOR_AIR / IOR_WATER);
  // a blob shadow, drawn only where the sphere blocks the light
  vec3 dir = (sphereCenter - newPos) / sphereRadius;
  vec3 area = cross(dir, refractedLight);
  float shadow = dot(area, area);
  float dist = dot(dir, -refractedLight);
  shadow = 1.0 + (shadow - 1.0) / (0.05 + dist * 0.025);
  shadow = clamp(1.0 / (1.0 + exp(-shadow)), 0.0, 1.0);
  shadow = mix(1.0, shadow, clamp(dist * 2.0, 0.0, 1.0));
  gl_FragColor.g = shadow;
  // the pool rim's shadow
  vec2 t = intersectCube(newPos, -refractedLight, vec3(-1.0, -poolHeight, -1.0), vec3(1.0, 2.0, 1.0));
  gl_FragColor.r *= 1.0 / (1.0 + exp(-200.0 / (1.0 + 10.0 * (t.y - t.x)) * (newPos.y - refractedLight.y * t.y - 2.0 / 12.0)));
}`

const SURFACE_UNIFORMS = ['viewProjection', 'light', 'sphereCenter', 'sphereRadius', 'eye']
const SURFACE_SAMPLERS = ['water', 'tiles', 'causticTex', 'sky']

// lightgl's GL.Mesh.plane: a grid over [-1, 1]² in xy
function plane(detail) {
  const positions = []
  const indices = []
  for (let y = 0; y <= detail; y++) {
    for (let x = 0; x <= detail; x++) {
      positions.push((2 * x) / detail - 1, (2 * y) / detail - 1, 0)
      if (x < detail && y < detail) {
        const i = x + y * (detail + 1)
        indices.push(i, i + 1, i + detail + 1, i + detail + 1, i + 1, i + detail + 2)
      }
    }
  }
  return { positions, indices }
}

const octant = (i) => [(i & 1) * 2 - 1, (i & 2) - 1, (i & 4) / 2 - 1]

// lightgl's GL.Mesh.cube without its -y face, the pool's open top
function pool() {
  const faces = [[0, 4, 2, 6], [1, 3, 5, 7], [2, 6, 3, 7], [0, 2, 1, 3], [4, 5, 6, 7]]
  const positions = faces.flatMap((face) => face.flatMap(octant))
  const indices = faces.flatMap((_, f) => [0, 1, 2, 2, 1, 3].map((k) => 4 * f + k))
  return { positions, indices }
}

// lightgl's GL.Mesh.sphere: a geodesic sphere of radius 1
function sphere(detail) {
  const fix = (x) => x + (x - x * x) / 2
  const positions = []
  const indices = []
  const seen = new Map()
  const add = (v) => {
    const key = v.join()
    if (!seen.has(key)) {
      seen.set(key, positions.length / 3)
      positions.push(...v)
    }
    return seen.get(key)
  }
  for (let o = 0; o < 8; o++) {
    const scale = octant(o)
    const flip = scale[0] * scale[1] * scale[2] > 0
    const tri = (a, b, c) => indices.push(...(flip ? [a, c, b] : [a, b, c]))
    const data = []
    for (let i = 0; i <= detail; i++) {
      for (let j = 0; i + j <= detail; j++) {
        const v = [fix(i / detail), fix(j / detail), fix((detail - i - j) / detail)]
        const length = Math.hypot(...v)
        data.push(add(v.map((x, k) => (x / length) * scale[k])))
      }
      if (i > 0) {
        for (let j = 0; i + j <= detail; j++) {
          const a = (i - 1) * (detail + 1) + (i - 1 - (i - 1) * (i - 1)) / 2 + j
          const b = i * (detail + 1) + (i - i * i) / 2 + j
          tri(data[a], data[a + 1], data[b])
          if (i + j < detail) tri(data[b], data[a + 1], data[b + 1])
        }
      }
    }
  }
  return { positions, indices }
}

// an image's pixels with its rows flipped, as WebGL's UNPACK_FLIP_Y_WEBGL uploads them
async function flippedPixels(url) {
  const image = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY' })
  const context = new OffscreenCanvas(image.width, image.height).getContext('2d')
  context.drawImage(image, 0, 0)
  return { size: image.width, data: new Uint8Array(context.getImageData(0, 0, image.width, image.height).data.buffer) }
}

const compiled = (effect) => new Promise((resolve) => effect.executeWhenCompiled(resolve))

/**
 * Makes the pool, sphere and water in ctx.scene and returns the water. options: { drops: random drops at start (20),
 * pool, sphere: draw them (true) }. Draw order follows creation: pool, water, sphere.
 */
export async function createWater(ctx, { drops = 20, pool: drawPool = true, sphere: drawSphere = true } = {}) {
  const { BABYLON: B, scene, assets } = ctx
  const engine = scene.getEngine()
  const owned = []
  const own = (thing) => (owned.push(thing), thing)

  const pending = []
  const water = {
    sphere: { center: [-0.4, -0.75, 0.2], radius: 0.25 },
    light: normalize([2, 2, -1]),
    gravity: false,
    held: false,
    addDrop: (x, z, radius, strength) => pending.push([x, z, radius, strength]),
  }
  for (let i = 0; i < drops; i++) water.addDrop(Math.random() * 2 - 1, Math.random() * 2 - 1, 0.03, i & 1 ? 0.01 : -0.01)

  const target = (name, size, type) => {
    const t = own(new B.RenderTargetTexture(name, size, scene, { type, generateMipMaps: false, generateDepthBuffer: false, samplingMode: B.Texture.BILINEAR_SAMPLINGMODE }))
    t.wrapU = t.wrapV = B.Texture.CLAMP_ADDRESSMODE
    t.anisotropicFilteringLevel = 1
    return t
  }
  const state = target('water-state', SIM_SIZE, B.Constants.TEXTURETYPE_FLOAT)
  const scratch = target('water-scratch', SIM_SIZE, B.Constants.TEXTURETYPE_FLOAT)
  const caustics = target('water-caustics', CAUSTICS_SIZE, B.Constants.TEXTURETYPE_UNSIGNED_BYTE)

  const effectRenderer = own(new B.EffectRenderer(engine))
  const simPass = (define, uniforms) =>
    own(new B.EffectWrapper({ engine, name: `water-${define}`, vertexShader: QUAD_VERTEX, fragmentShader: SIM_FRAGMENT, defines: `#define ${define}`, uniforms: ['delta', 'stepping', ...uniforms], samplers: ['state'] }))
  const dropPass = simPass('DROPS', ['drops', 'dropCount', 'oldCenter', 'newCenter', 'radius'])
  const normalPass = simPass('NORMALS', [])
  const causticsPass = own(new B.EffectWrapper({ engine, name: 'water-caustics', vertexShader: CAUSTICS_VERTEX, fragmentShader: CAUSTICS_FRAGMENT, uniforms: ['light', 'sphereCenter', 'sphereRadius'], samplers: ['water'] }))

  // decoded as the browser shows them (Babylon's WebGL loader skips their colour profile), rows flipped as GL uploads
  const [tile, ...faces] = await Promise.all(['tiles', 'xpos', 'xneg', 'ypos', 'ypos', 'zpos', 'zneg'].map((name) => flippedPixels(assets[`${name}.jpg`])))
  const tiles = own(new B.RawTexture(tile.data, tile.size, tile.size, B.Constants.TEXTUREFORMAT_RGBA, scene, true, false, B.Texture.TRILINEAR_SAMPLINGMODE))
  tiles.wrapU = tiles.wrapV = B.Texture.WRAP_ADDRESSMODE
  tiles.anisotropicFilteringLevel = 1
  const sky = own(new B.RawCubeTexture(scene, faces.map((f) => f.data), faces[0].size, B.Constants.TEXTUREFORMAT_RGBA, B.Constants.TEXTURETYPE_UNSIGNED_BYTE, false, false, B.Texture.BILINEAR_SAMPLINGMODE))
  sky.anisotropicFilteringLevel = 1

  const mesh = (name, geometry) => {
    const m = own(new B.Mesh(name, scene))
    Object.assign(new B.VertexData(), geometry).applyToMesh(m)
    m.alwaysSelectAsActiveMesh = true
    m.isPickable = false
    return m
  }
  // GL's counter-clockwise front faces; cull 'front' or 'back' as the original does
  const surface = (name, vertexSource, fragmentSource, cull, defines = []) => {
    const material = own(new B.ShaderMaterial(name, scene, { vertexSource, fragmentSource }, { attributes: ['position'], uniforms: SURFACE_UNIFORMS, samplers: SURFACE_SAMPLERS, defines }))
    material.sideOrientation = B.Material.CounterClockWiseSideOrientation
    material.backFaceCulling = !!cull
    material.cullBackFaces = cull === 'back'
    for (const [key, texture] of Object.entries({ water: state, tiles, causticTex: caustics, sky })) material.setTexture(key, texture)
    return material
  }
  const grid = plane(200)
  const parts = [
    drawPool && [mesh('water-pool', pool()), surface('water-pool', POOL_VERTEX, tinted('getWallColor'), 'back')],
    [mesh('water-above', grid), surface('water-above', WATER_VERTEX, WATER_FRAGMENT, 'front')],
    [mesh('water-below', grid), surface('water-below', WATER_VERTEX, WATER_FRAGMENT, 'back', ['#define UNDERWATER'])],
    drawSphere && [mesh('water-sphere', sphere(10)), surface('water-sphere', SPHERE_VERTEX, tinted('getSphereColor'), null)],
  ].filter(Boolean)
  for (const [m, material] of parts) m.material = material
  const surfaceMesh = parts.find(([m]) => m.name === 'water-above')[0]

  await Promise.all([
    ...[dropPass, normalPass, causticsPass].map((pass) => compiled(pass.effect)),
    ...parts.map(([m, material]) => material.forceCompilationAsync(m)),
  ])

  const delta = 1 / SIM_SIZE
  const dropData = new Float32Array(4 * MAX_DROPS)
  let oldCenter = [...water.sphere.center]
  let velocity = [0, 0, 0]

  // uniforms are set as each pass is applied, its program then bound
  const sim = { stepping: 1, count: 0, radius: 0 }
  const bindSim = (pass, input, more) =>
    pass.onApplyObservable.add(() => {
      const e = pass.effect
      e.setTexture('state', input)
      e.setFloat2('delta', delta, delta)
      e.setFloat('stepping', sim.stepping)
      more?.(e)
    })
  bindSim(dropPass, state, (e) => {
    e.setArray4('drops', dropData)
    e.setFloat('dropCount', sim.count)
    e.setFloat3('oldCenter', ...oldCenter)
    e.setFloat3('newCenter', ...water.sphere.center)
    e.setFloat('radius', sim.radius)
  })
  bindSim(normalPass, scratch)

  // drops waiting, the sphere's move when moved, and two steps when stepping, then the normals; the state stays in `state`
  function simulate(stepping, moved) {
    sim.count = Math.min(pending.length, MAX_DROPS)
    pending.splice(0, sim.count).forEach((drop, i) => dropData.set(drop, 4 * i))
    sim.stepping = stepping
    sim.radius = moved ? water.sphere.radius : 0
    effectRenderer.render(dropPass, scratch)
    effectRenderer.render(normalPass, state)
  }

  const black = new B.Color4(0, 0, 0, 1)
  function updateCaustics() {
    const e = causticsPass.effect
    effectRenderer.saveStates()
    effectRenderer.setViewport()
    engine.bindFramebuffer(caustics.renderTarget)
    engine.clear(black, true, false, false)
    engine.setState(false)
    engine.setAlphaMode(B.Constants.ALPHA_DISABLE)
    engine.depthCullingState.depthTest = false
    engine.enableEffect(causticsPass.drawWrapper)
    engine.bindBuffers({ position: surfaceMesh.getVertexBuffer('position') }, surfaceMesh.geometry.getIndexBuffer(), e)
    e.setTexture('water', state)
    e.setFloat3('light', ...water.light)
    e.setFloat3('sphereCenter', ...water.sphere.center)
    e.setFloat('sphereRadius', water.sphere.radius)
    engine.drawElementsType(B.Material.TriangleFillMode, 0, grid.indices.length)
    engine.unBindFramebuffer(caustics.renderTarget)
    effectRenderer.restoreStates()
  }

  function moveSphere(dt) {
    const { center, radius } = water.sphere
    if (water.held) velocity = [0, 0, 0]
    else if (water.gravity) {
      // falls, slowed under water, and bounces off the floor
      const under = Math.max(0, Math.min(1, (radius - center[1]) / (2 * radius)))
      velocity[1] -= 4 * (dt - 1.1 * dt * under)
      const speed = Math.hypot(...velocity)
      velocity = velocity.map((v) => v - (v / speed) * under * dt * speed * speed)
      for (let k = 0; k < 3; k++) center[k] += velocity[k] * dt
      if (center[1] < radius - 1) {
        center[1] = radius - 1
        velocity[1] = Math.abs(velocity[1]) * 0.7
      }
    }
  }

  const eye = new B.Vector3()
  const view = scene.onBeforeRenderObservable.add(() => {
    eye.copyFrom(scene.activeCamera.globalPosition)
    for (const [, material] of parts) {
      material.setVector3('light', B.Vector3.FromArray(water.light))
      material.setVector3('sphereCenter', B.Vector3.FromArray(water.sphere.center))
      material.setFloat('sphereRadius', water.sphere.radius)
      material.setVector3('eye', eye)
    }
  })

  return Object.assign(water, {
    meshes: parts.map(([m]) => m),
    /** advances the sphere and the water a frame (two sim steps), as the original's update(seconds) */
    step(dt) {
      if (dt > 1) return
      moveSphere(dt)
      simulate(1, true)
      oldCenter = [...water.sphere.center]
      updateCaustics()
    },
    /** shows drops and the sphere where they are now without advancing time, as the original does while paused */
    refresh() {
      simulate(0, false)
      updateCaustics()
    },
    dispose() {
      scene.onBeforeRenderObservable.remove(view)
      for (const thing of owned.reverse()) thing.dispose()
    },
  })
}

function normalize(v) {
  const length = Math.hypot(...v)
  return v.map((x) => x / length)
}
