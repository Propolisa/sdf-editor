// An SDF scene drawn into a Babylon camera's view, on WebGPU (WGSL) or WebGL 2 (GLSL) alike.
// The march draws only when the camera, the scene or a setting changed, into one float texture per pixel:
// [lit colour packed in 24 bits, opacity, shape id, view depth]. A post-process on the camera then lays it over the
// meshes by depth with the selection outline and hover, from that one texture, so overlays always align with it.
// A scene's structure gets a shader of its own, compiled in the background once the interpreter draws, and kept only
// if the driver makes it in OWN_BUDGET ms.
// Its program is pruned per cell (src/sdf/prune) after each edit, on the device under WebGPU and in a worker under
// WebGL; until the worker's cells arrive every point runs the whole program, so an edit draws at once. A debug view (settings().debug: 'steps' or 'nodes') is a shader
// variant of its own, made only while it is on, that draws each pixel's march steps or shapes and combinations run.
// Babylon's classes come in as B, from @babylonjs/core (./index.js) or the global babylonjs build alike.
import { compile, image, keptBounds, LIPSCHITZ_UNKNOWN, programOps } from '../program.js'
import { interpreter, specialised } from '../shader.js'
import { noCells, WIDTH as CELLS_WIDTH } from '../prune/cells.js'
import { createPruner } from '../prune/prune.wgsl.js'
import { asyncPipelines } from './async-pipelines.js'
import { OPS } from '../gen/table.js'
import { wgsl } from '../dialect/wgsl.js'
import { glsl } from '../dialect/glsl.js'
import { LIBRARY as libraryW } from '../gen/library.wgsl.js'
import { LIBRARY as libraryG } from '../gen/library.glsl.js'
import * as raymarchW from '../gen/raymarch.wgsl.js'
import * as raymarchG from '../gen/raymarch.glsl.js'
import { FILMIC_CODE as FILMIC } from '../world.js'

// the World's values (src/sdf/world.js worldUniforms) the sky reads, and those the lighting reads besides
const WORLD_SKY = ['skyKind', 'zenith', 'horizon', 'ground', 'sunDirection', 'sunColour', 'sunDisc']
const WORLD_LIGHT = ['skyKind', 'zenith', 'horizon', 'ground', 'sunDirection', 'sunColour', 'ambient', 'fogColour', 'fogDensity']
const VEC3 = new Set(['camPosition', 'camForward', 'camRight', 'camUp', 'light', 'zenith', 'horizon', 'ground', 'sunDirection', 'sunColour', 'fogColour'])
// the shading modes, as the shaders number them
const SHADING = { solid: 0, wireframe: 1, rendered: 2 }
// the World before a scene gives one: a grey studio
const DEFAULT_WORLD = { skyKind: 0, zenith: [0.2, 0.2, 0.2], horizon: [0.2, 0.2, 0.2], ground: [0.2, 0.2, 0.2], sunDirection: [0.4, 0.8, 0.45], sunColour: [1, 1, 1], sunDisc: 1, ambient: 0.3, fogColour: [0.5, 0.5, 0.5], fogDensity: 0 }
// Blender's viewport grey, behind Solid and Wireframe
const BACKGROUND = [0x39 / 255, 0x39 / 255, 0x39 / 255]
// the World's sky (as skyColour in src/sdf/world.js) from its uniforms: skyLight(d) without the sun's disc, skyColour
// with it; u is how the language names a uniform
const SKY = {
  wgsl: `fn skyLight(d: vec3f) -> vec3f {
  if (uniforms.skyKind < 0.5) { return uniforms.horizon; }
  let up = clamp(d.y, -1.0, 1.0);
  var c = select(mix(uniforms.horizon, uniforms.ground, smoothstep(0.0, 1.0, min(1.0, -up * 4.0))), mix(uniforms.horizon, uniforms.zenith, select(smoothstep(0.0, 1.0, up), sqrt(max(up, 0.0)), uniforms.skyKind > 1.5)), up >= 0.0);
  if (uniforms.skyKind > 1.5 && up >= 0.0) { c = c + uniforms.sunColour * 0.25 * pow(max(dot(d, uniforms.sunDirection), 0.0), 8.0); }
  return c;
}`,
  glsl: `vec3 skyLight(vec3 d) {
  if (skyKind < 0.5) return horizon;
  float up = clamp(d.y, -1.0, 1.0);
  vec3 c = up >= 0.0 ? mix(horizon, zenith, skyKind > 1.5 ? sqrt(max(up, 0.0)) : smoothstep(0.0, 1.0, up)) : mix(horizon, ground, smoothstep(0.0, 1.0, min(1.0, -up * 4.0)));
  if (skyKind > 1.5 && up >= 0.0) c += sunColour * 0.25 * pow(max(dot(d, sunDirection), 0.0), 8.0);
  return c;
}`,
}
// Solid's rim light along silhouettes
const RIM = 0.18
// the steps of the march toward the sun in Rendered
const SHADOW_STEPS = 32
// steps a light's shadow takes at most, in Babylon's shading (secondary)
const RAY_STEPS = 32
// Babylon's light types (Light.LIGHTTYPEID_*) that cast an SDF shadow: point, directional, spot
const LIGHT_DIRECTIONAL = 1
const RAY_LIGHTS = new Set([0, LIGHT_DIRECTIONAL, 2])
// copied where given to Babylon, which adds its own names to the list
const MARCH_UNIFORMS = ['camInverse', 'camPosition', 'camForward', 'camRight', 'camUp', 'ortho', 'orthoHalf', 'near', 'far', 'eps', 'pixel', 'steps', 'relax', 'lipschitz', 'aoSamples', 'aoEvery', 'aoPhase', 'light', 'bound', 'slice', 'jitter', 'refine', 'warm', 'volume', 'volumeBox', 'region', 'baseRegion', 'shading', 'shadows', 'rim', 'pbr', 'thick', 'rays', 'raySizes', 'raySteps', 'meshShadow', 'clipA', 'clipB', ...WORLD_LIGHT]
// ms the driver may take to make a structure's own shader; past it the interpreter draws on (on D3D one of 350 texels
// takes 40 s, one of 1000 never finishes)
// whether cells built for a program can be patched for the next: the same structure, region and Lipschitz constant
const patches = (built, next) =>
  !!built?.bound && built.structure === next.structure && built.lipschitz === next.lipschitz && next.bound?.every((v, i) => v === built.bound[i])
// the texels of a program's code whose values differ from another's of the same structure, sorted
function changedTexels(a, b) {
  const out = []
  for (let t = 0; t < b.length; t++) {
    for (let k = 4 * t; k < 4 * t + 4; k++) {
      if (a.texels[k] !== b.texels[k]) {
        out.push(t)
        break
      }
    }
  }
  return Int32Array.from(out)
}
// ms a shared shader no raymarcher uses stays compiled
const LINGER = 10000
const OWN_BUDGET = 5000
// a far cell's floor at p, in a program that reads cells
const floors = (sdf, floor) => (sdf.includes('sdfFloor') ? `  sdfFloor = ${floor};` : '')
// texels of program past which a march waits for the program's cells, as every point running all of it would outlast
// the GPU's watchdog, and no own shader is made, as compiling one would stall the device
const LONG = 2048
// the selection's outlines, Blender's oranges: the active object's light, the other selected ones' dark
const ACTIVE = '1.0, 0.667, 0.251'
const SELECTED = '0.945, 0.345, 0.0'
// ids a row of the selection's mask holds
const MASK_WIDTH = 256
const UNMARKED = {}
// Temporal upscaling, as a game's: each moving frame's smaller march is jittered within its pixels, and the view's
// pixels keep a history, reprojected by the depth each shows into the last frame's view and limited to what the
// samples around it show now, so detail gathers over frames while the view moves. A view pixel takes the new samples
// at FEEDBACK_MOST when one lies on its centre, FEEDBACK_LEAST when they lie far off.
const RESOLVE_COMMON = {
  wgsl: `const FEEDBACK_LEAST = 0.08;
const FEEDBACK_MOST = 0.6;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn premultiplied(m: vec4f) -> vec4f {
  let a = select(0.0, m.y, m.z > 0.5);
  return vec4f(unpackColour(m.x) * a, a);
}
fn tent(x: f32) -> f32 {
  return max(0.0, 1.0 - abs(x));
}`,
  glsl: `const float FEEDBACK_LEAST = 0.08;
const float FEEDBACK_MOST = 0.6;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 premultiplied(vec4 m) {
  float a = m.z > 0.5 ? m.y : 0.0;
  return vec4(unpackColour(m.x) * a, a);
}
float tent(float x) {
  return max(0.0, 1.0 - abs(x));
}`,
}
const RESOLVE_UNIFORMS = ['region', 'view', 'jitter', 'eyeInverse', 'eye', 'eyeForward', 'previous', 'fresh']
const COMPOSE_UNIFORMS = ['blank', 'selectionShown', 'overlay', 'overlayMetric', 'gapBelow', 'gapAbove', 'hiddenOn', 'selected', 'hovered', 'outline', 'debugScale', 'region', 'accumRegion', 'view', 'edges', 'eyeInverse', 'eye', 'eyeForward', 'gridAxis', 'gridBehind', 'grid', 'shading', 'background', 'wire', ...WORLD_SKY]
const MARCH_SAMPLERS = ['sdfProgram', 'sdfCells', 'sdfBase', 'sdfVolume']
// the light pass also reads the march's targets and the meshes' depth
const LIGHT_SAMPLERS = [...MARCH_SAMPLERS, 'sdfHit', 'sdfHitSurface', 'meshDepth']
// the region pruned for a program with no bound
const UNBOUNDED_REGION = [0, 0, 0, 5]
// what a debug view writes for a pixel, in place of its colour: the count in x, and an id and depth that show it
const DEBUG_VALUE = { steps: 'm.z', nodes: 'sdfNodes' }
// the volume cache: the program's distance baked at VOLUME_N³ points over its bound's cube, which the march, occlusion
// and shadows read in its place; the normal and the colour at a hit stay the program's own. A bake waits until the
// program has stood VOLUME_SETTLE ms, so an edit marches the program as before, and is drawn a row of tiles a frame, so
// no frame takes it whole. Its slices are tiled VOLUME_TILES a row
const VOLUME_SETTLE = 300
// frames unchanged before a view counts as still and refines its edges
const STILL_FRAMES = 3
const VOLUME_N = 256
const VOLUME_TILES = 16
const VOLUME_ROWS = VOLUME_N / VOLUME_TILES
// WebGL 2 reads its voxels four a texel from a tiled texture; WebGPU copies its tiles into a 3D texture it filters
const volumeSize = (webgpu) => ({ width: (VOLUME_TILES * VOLUME_N) / (webgpu ? 1 : 4), height: (VOLUME_N / VOLUME_TILES) * VOLUME_N })
// the slice view's plane when none is set: z = 0
const NO_SLICE = [0, 0, 1, 0]
const NO_CLIP = new Array(24).fill(0)
// the picture a structure's own shader and the interpreter both draw before the own one is trusted, and the share of
// its pixels that may differ
const CHECK_SIZE = { width: 48, height: 48 }
const CHECK_TOLERANCE = 0.002
// the ways to make a structure's own shader, tried in turn until one draws as the interpreter does: as made, then
// without the constructs some drivers miscompile
const VARIANTS = [
  { label: 'as made' },
  { label: 'scalars', scalars: true },
  { label: 'no bound skips', skips: false },
  { label: 'no cells', cells: false },
  { label: 'plain', scalars: true, skips: false, cells: false },
]

// pixels of two march pictures that differ: in what they hit, or beyond a little in colour or depth
function differences(a, b) {
  let n = 0
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 2] !== b[i + 2]) n++
    else if (a[i + 2] > 0.5 && (channelGap(a[i], b[i]) > 12 || Math.abs(a[i + 3] - b[i + 3]) > 1e-2 * Math.abs(a[i + 3]) + 1e-3)) n++
  }
  return n
}
// the radical inverse of i in base b: Halton's low-discrepancy points in [0, 1)
function halton(i, b) {
  let f = 1
  let r = 0
  for (; i > 0; i = Math.floor(i / b)) {
    f /= b
    r += f * (i % b)
  }
  return r
}
const channelGap = (p, q) => Math.max(Math.abs((p % 256) - (q % 256)), Math.abs((Math.floor(p / 256) % 256) - (Math.floor(q / 256) % 256)), Math.abs(Math.floor(p / 65536) - Math.floor(q / 65536)))

const GLUE = {
  wgsl: {
    target: wgsl,
    library: libraryW,
    raymarch: raymarchW.CODE,
    march: (sdf, debug, bake = false) => `varying vUV: vec2f;
${[...new Set(MARCH_UNIFORMS)].map((u) => `uniform ${u}: ${VEC3.has(u) ? 'vec3f' : { camInverse: 'mat4x4f', rays: 'mat4x4f', clipA: 'mat4x4f', clipB: 'mat4x4f', raySizes: 'vec4f', orthoHalf: 'vec2f', bound: 'vec4f', volumeBox: 'vec4f', slice: 'vec4f', jitter: 'vec2f', region: 'vec2f', baseRegion: 'vec2f' }[u] ?? 'f32'};`).join('\n')}
var sdfProgram: texture_2d<f32>;
var sdfCells: texture_2d<u32>;
var sdfBase: texture_2d<f32>;
var sdfVolume: texture_3d<f32>;
var sdfVolumeSampler: sampler;
// the view depth of Babylon's meshes, for the SDF's shadows on them (meshShadow)
var meshDepth: texture_2d<f32>;
${sdf.replace(/\bsdfDistance\b/g, 'sdfExact')}
// the pixel's ray from origin and its cone (radius, spread): a far cell answers its bound only beyond the hit tolerance
var<private> sdfRay: vec3f;
var<private> sdfCone: vec2f;
// the scene's distance: within the volume (volume > 0.5), unless asked fine, its voxels' trilinear blend, else the
// program's own
fn sdfAt(p: vec3f, fine: f32) -> f32 {
${floors(sdf, 'max(uniforms.eps, sdfCone.x + sdfCone.y * length(p - sdfRay))')}
  let g = (p - uniforms.volumeBox.xyz) / uniforms.volumeBox.w;
  let n = f32(${VOLUME_N} - 1);
  if (fine > 0.5 || uniforms.volume < 0.5 || any(g < vec3f(0.0)) || any(g > vec3f(n))) { return sdfExact(p); }
  // the texture filters between voxel centres: one fetch
  return textureSampleLevel(sdfVolume, sdfVolumeSampler, (g + 0.5) / f32(${VOLUME_N}), 0.0).r;
}
fn sdfDistance(p: vec3f) -> f32 { return sdfAt(p, 1.0); }
${bake ? `// a bake's texel, at a fragment's position in the target: the program's distance at its voxel, the slices tiled
// VOLUME_TILES a row (copied into the volume)
fn baked(at: vec2f) -> vec4f {
  let px = vec2i(floor(at));
  let z = px.x / ${VOLUME_N} + (px.y / ${VOLUME_N}) * ${VOLUME_TILES};
  return vec4f(sdfExact(uniforms.volumeBox.xyz + vec3f(f32(px.x % ${VOLUME_N}), f32(px.y % ${VOLUME_N}), f32(z)) * uniforms.volumeBox.w), 0.0, 0.0, 0.0);
}` : ''}
${raymarchW.CODE}
// where a ray enters a bound's sphere, behind its origin too
fn entering(origin: vec3f, dir: vec3f, bound: vec4f) -> f32 {
  let oc = origin - bound.xyz;
  let b = dot(oc, dir);
  return -b - sqrt(max(b * b - dot(oc, oc) + bound.w * bound.w, 0.0));
}
// a span cut to the side of a clip region's plane (n, w) where dot(n, p) + w >= 0; a zero plane cuts nothing
fn clipCut(span: vec2f, plane: vec4f, origin: vec3f, dir: vec3f) -> vec2f {
  let facing = dot(plane.xyz, dir);
  let at = dot(plane.xyz, origin) + plane.w;
  if (dot(plane.xyz, plane.xyz) == 0.0 || (facing == 0.0 && at >= 0.0)) { return span; }
  if (facing == 0.0) { return vec2f(1.0, 0.0); }
  let t = -at / facing;
  return select(vec2f(span.x, min(span.y, t)), vec2f(max(span.x, t), span.y), facing > 0.0);
}
fn clipSpan(span: vec2f, origin: vec3f, dir: vec3f) -> vec2f {
  var s = span;
  for (var i = 0; i < 4; i++) { s = clipCut(s, uniforms.clipA[i], origin, dir); }
  for (var i = 0; i < 2; i++) { s = clipCut(s, uniforms.clipB[i], origin, dir); }
  return s;
}
// a pixel's cone along dir: [radius at the origin, growth per unit]. pixel is a pixel's width in ortho, else its
// angle at the view's centre, which narrows by cos² off axis
fn pixelCone(dir: vec3f) -> vec2f {
  let c = dot(dir, uniforms.camForward);
  return select(vec2f(0.0, 0.5 * uniforms.pixel * c * c), vec2f(0.5 * uniforms.pixel, 0.0), uniforms.ortho > 0.5);
}
${SKY.wgsl}
${FILMIC.wgsl}
// a surface of colour seen along dir, t away, open to the sky by open, lit as the shading mode says: Solid by a studio
// light from the view's upper left, Rendered by the World (in linear light, under the sun's soft shadow), Wireframe as
// its normal. normal: [n, the share of the sun reaching it]
fn shade(colour: vec3f, normal: vec4f, dir: vec3f, open: f32, t: f32) -> vec3f {
  let n = normal.xyz;
  if (uniforms.shading > 1.5) {
    let lit = pow(max(colour, vec3f(0.0)), vec3f(2.2)) * (uniforms.sunColour * max(dot(n, uniforms.sunDirection), 0.0) * normal.w + uniforms.ambient * skyLight(n) * open);
    return filmic(mix(uniforms.fogColour, lit, exp(-uniforms.fogDensity * t)));
  }
  if (uniforms.shading > 0.5) { return n * 0.5 + 0.5; }
  let key = normalize(uniforms.camUp * 0.6 - uniforms.camRight * 0.5 - uniforms.camForward * 0.6);
  let shine = pow(max(dot(reflect(dir, n), key), 0.0), 24.0);
  // a rim along the silhouette, so a dark colour still shows its shape
  let edge = pow(1.0 - max(dot(n, -dir), 0.0), 3.0);
  return colour * (0.35 + 0.65 * max(dot(n, key), 0.0)) * mix(0.55, 1.0, open) + 0.12 * shine + uniforms.rim * edge;
}
fn packColour(c: vec3f) -> f32 {
  let b = floor(clamp(c, vec3f(0.0), vec3f(1.0)) * 255.0 + 0.5);
  return b.r + b.g * 256.0 + b.b * 65536.0;
}
// a unit normal in 24 bits: its octahedral projection, 12 bits an axis
fn packNormal(n: vec3f) -> f32 {
  var e = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  if (n.z < 0.0) { e = (1.0 - abs(e.yx)) * select(vec2f(-1.0), vec2f(1.0), e >= vec2f(0.0)); }
  let q = floor((e * 0.5 + 0.5) * 4095.0 + 0.5);
  return q.x + q.y * 4096.0;
}
// the march's four targets: its picture [colour, opacity, id, view depth], the surface for Babylon's materials
// (src/sdf/babylon/pbr.js) [normal, metallic | roughness | openness, slot | axis, 0], the share of each shadowed light
// that reaches it and [thickness in mm, 0, 0, 0] (WebGL 2 draws the last two by a light pass of their own)
// what the surface's materials ask of the SDF beyond the hit, in one loop of one distance a turn (each call site
// inlines the program): first, for the slots (thick, a bitmask) whose materials let light through, how far the SDF runs
// inside along -n, its thickness; then the soft shadows (Quilez's, as the trace's) of up to four lights. rays holds a
// column per light, [toward it, 1] or [its position, 2] (0: none), raySizes its penumbra, the tangent of its angular
// radius or its radius. Returns the lights' shares, the thickness in mm into thickness
fn secondary(at: vec3f, n: vec3f, slotAxis: f32, thickness: ptr<function, f32>) -> vec4f {
  let slot = slotAxis - 64.0 * floor(slotAxis / 64.0);
  var shares = vec4f(1.0);
  *thickness = 0.0;
  // the thickness: onto the surface, which the march stops short of by a varying way; then in along -n, each step at
  // least a tenth of the way so far, since a face beside the path holds a sphere trace back; then the step that came
  // out halved back to the surface
  var k = select(0, -1, floor(uniforms.thick / exp2(slot)) % 2.0 > 0.5);
  var p = at;
  var projected = false;
  var inside = 0.0;
  var outside = -1.0;
  var halved = 0;
  let o = at + n * 0.02;
  var t = 0.02;
  var taken = 0.0;
  var least = 1.0;
  for (var i = 0; i < 48 + 4 * ${RAY_STEPS}; i++) {
    if (k > 3) { break; }
    var q = p;
    var toward = n;
    var reach = 0.0;
    var size = 0.0;
    let along = select(0.5 * (inside + outside), t, outside < 0.0);
    if (k < 0) {
      q = p - n * select(0.0, along, projected);
    } else {
      let ray = uniforms.rays[k];
      if (ray.w < 0.5) { k++; continue; }
      let point = ray.w > 1.5;
      toward = normalize(select(ray.xyz, ray.xyz - o, point));
      reach = clipped(o, toward, uniforms.bound, select(1e30, distance(ray.xyz, o), point)).y;
      let sized = dot(uniforms.raySizes, vec4f(vec4i(k) == vec4i(0, 1, 2, 3)));
      size = select(sized, sized / max(distance(ray.xyz, o), 1e-3), point);
      q = o + toward * t;
    }
    // a shadow ray clear of the surface reads the volume, if any: its blend near a surface would shadow it
    let d = sdfAt(q, select(0.0, 1.0, k < 0 || t < 2.0 * uniforms.volumeBox.w));
    if (k < 0) {
      if (!projected) { p = at - n * d; projected = true; t = 0.002; continue; }
      var done = false;
      if (outside < 0.0) {
        if (d > 0.0) { outside = t; } else if (t > 60.0) { done = true; } else { inside = t; t += max(-d, 0.1 * t + 0.002); }
      } else {
        if (d > 0.0) { outside = along; } else { inside = along; }
        halved++;
        done = halved >= 6;
      }
      if (done || i >= 47) {
        *thickness = min(floor(select(0.5 * (inside + outside), t, outside < 0.0) * 1000.0 + 0.5), 16777215.0);
        k = 0;
        t = 0.02;
      }
    } else {
      least = min(least, d / (max(size, 1e-3) * t));
      t += clamp(d, 0.02, 0.5);
      taken += 1.0;
      if (least < 0.01 || t > reach || taken >= uniforms.raySteps) {
        // (a one-hot select, not shares[k]: Direct3D's compiler is slow over indexed writes)
        shares = select(shares, vec4f(clamp(least, 0.0, 1.0)), vec4i(k) == vec4i(0, 1, 2, 3));
        k++;
        t = 0.02;
        taken = 0.0;
        least = 1.0;
      }
    }
  }
  return shares;
}
fn sdfLit(a: vec4f, b: vec4f, shares: vec4f, thickness: f32) -> FragmentOutputs {
  fragmentOutputs.fragData0 = a;
  fragmentOutputs.fragData1 = b;
  fragmentOutputs.fragData2 = shares;
  fragmentOutputs.fragData3 = vec4f(thickness, 0.0, 0.0, 0.0);
  return fragmentOutputs;
}
fn sdfOut(a: vec4f, b: vec4f) -> FragmentOutputs {
  return sdfLit(a, b, vec4f(1.0), 0.0);
}
// whether a pixel of the unjittered picture lies by an edge: a neighbour shows another shape or another depth
fn nearEdge(px: vec2i) -> bool {
  let size = vec2i(uniforms.baseRegion);
  let c = textureLoad(sdfBase, px, 0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let n = textureLoad(sdfBase, clamp(px + vec2i(x, y), vec2i(0), size - 1), 0);
      if (n.z != c.z || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) { return true; }
    }
  }
  return false;
}
// the nearest view depth the unjittered picture hit around a pixel: a ray by an edge meets nothing nearer than its
// neighbours unless a neighbour saw it, so its march may start just short of it
fn nearestAround(px: vec2i) -> f32 {
  let size = vec2i(uniforms.baseRegion);
  var nearest = 3.0e38;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let n = textureLoad(sdfBase, clamp(px + vec2i(x, y), vec2i(0), size - 1), 0);
      if (n.y > 0.5) { nearest = min(nearest, n.w); }
    }
  }
  return nearest;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
${bake ? `  return sdfOut(baked(input.position.xy), vec4f(0.0));
` : ''}  if (uniforms.refine > 0.5 && !nearEdge(vec2i(input.vUV * uniforms.baseRegion))) {
    return sdfOut(vec4f(0.0, -1.0, 0.0, 0.0), vec4f(0.0));
  }
  let ns = input.vUV * 2.0 - 1.0 + uniforms.jitter;
  var origin = uniforms.camPosition;
  var dir = uniforms.camForward;
  if (uniforms.ortho > 0.5) {
    origin = origin + uniforms.camRight * (ns.x * uniforms.orthoHalf.x) + uniforms.camUp * (ns.y * uniforms.orthoHalf.y);
  } else {
    let a = uniforms.camInverse * vec4f(ns, -1.0, 1.0);
    let b = uniforms.camInverse * vec4f(ns, 1.0, 1.0);
    dir = normalize(b.xyz / b.w - a.xyz / a.w);
  }
${debug === 'slice' ? `  // the distance where the ray meets the slice's plane
  let n = uniforms.slice.xyz;
  let t = (uniforms.slice.w - dot(origin, n)) / dot(dir, n);
  if (t > 0.0 && t < uniforms.far) {
    return sdfOut(vec4f(sdfDistance(origin + dir * t), 1.0, 1.0, t * dot(dir, uniforms.camForward)), vec4f(0.0));
  }
  return sdfOut(vec4f(0.0, 0.0, 0.0, 3.0e38), vec4f(0.0));
}` : `  // the SDF's shadows on Babylon's meshes (meshShadow): no trace, the lights' shares at the mesh in view
  var meshAt = -1.0;
  if (uniforms.meshShadow > 0.5) {
    let z = textureLoad(meshDepth, vec2i(input.vUV * vec2f(textureDimensions(meshDepth))), 0).r;
    if (z <= 0.0 || z >= uniforms.far) { return sdfOut(vec4f(0.0), vec4f(0.0)); }
    meshAt = (z - dot(origin - uniforms.camPosition, uniforms.camForward)) / dot(dir, uniforms.camForward);
  }
  var span = clipped(origin, dir, uniforms.bound, uniforms.far);
  // an orthographic view's rays run from its near plane, before the eye as Blender's: depths are the eye's
  if (uniforms.ortho > 0.5 && span.x < span.y) { span.x = max(entering(origin, dir, uniforms.bound), uniforms.near); }
  // the clip region's cut: a ray it starts within a solid passes through it, unless a warm start moved on from there
  let entry = span.x;
  span = clipSpan(span, origin, dir);
  var through = select(0.0, 1.0, span.x > entry);
  let cut = span.x;
  if (uniforms.refine > 0.5 && uniforms.warm > 0.5) {
    let nearest = nearestAround(vec2i(input.vUV * uniforms.baseRegion));
    span.x = max(span.x, (nearest - 0.05 * abs(nearest)) / dot(dir, uniforms.camForward));
  }
  if (span.x > cut) { through = 0.0; }
  let cone = pixelCone(dir);
  sdfRay = origin;
  sdfCone = cone;
  var r = mat4x4f();
  if (span.x < span.y && meshAt < 0.0) { r = trace(origin, dir, span.x, span.y, uniforms.eps, cone.x, cone.y, uniforms.steps, uniforms.relax, uniforms.lipschitz, ${debug ? '0.0' : '4.0'}, 0.001, ${debug ? '0.0' : 'uniforms.aoSamples'}, 0.1, uniforms.sunDirection, ${debug ? '0.0' : 'uniforms.shadows'}, uniforms.aoEvery, uniforms.aoPhase, through); }
  let m = r[0];
${debug ? `  return sdfOut(vec4f(${DEBUG_VALUE[debug]}, 1.0, 1.0, 0.0), vec4f(0.0));
}` : `  let mesh = meshAt >= 0.0;
  if (m.y < 0.5 && !mesh) {
    return sdfOut(vec4f(0.0, 0.0, 0.0, 3.0e38), vec4f(0.0));
  }
  var s: SdfSurface;
  if (!mesh) { s = sdfSurface(origin + dir * m.x); }
  // Babylon's materials light the surface (pbr): the picture keeps its own colour, unlit
  let colour = select(shade(s.colour.rgb, r[1], dir, m.w, m.x), s.colour.rgb, uniforms.pbr > 0.5);
  var thickness = 0.0;
  var shares = vec4f(1.0);
  // one call: each call site inlines the program (a mesh's rays leave toward the eye, slot 63 thin); an edge's or a
  // refining sample's pixel keeps the march's (src/sdf/babylon/pbr.js)
  if (uniforms.pbr > 0.5 && uniforms.refine < 0.5) { shares = secondary(origin + dir * select(m.x, meshAt, mesh), select(r[1].xyz, -dir, mesh), select(s.props.w, 63.0, mesh), &thickness); }
  if (mesh) { return sdfLit(vec4f(0.0, 1.0, 0.0, meshAt), vec4f(0.0), shares, 0.0); }
  return sdfLit(vec4f(packColour(colour), s.colour.a, s.id, (m.x + r[2].x) * dot(dir, uniforms.camForward)), vec4f(packNormal(r[1].xyz), packColour(vec3f(s.props.y, s.props.z, m.w)), s.props.w, 0.0), shares, thickness);
}`}`}`,
    accumulate: `varying vUV: vec2f;
uniform weight: f32;
uniform region: vec2f;
var sdfBase: texture_2d<f32>;
var sdfSample: texture_2d<f32>;
var sdfPrevious: texture_2d<f32>;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn premultiplied(m: vec4f) -> vec4f {
  let a = select(0.0, m.y, m.z > 0.5);
  return vec4f(unpackColour(m.x) * a, a);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let px = vec2i(input.vUV * uniforms.region);
  var out: FragmentOutputs;
  out.color = premultiplied(textureLoad(sdfBase, px, 0));
  if (uniforms.weight < 1.0) {
    let s = textureLoad(sdfSample, px, 0);
    let previous = textureLoad(sdfPrevious, px, 0);
    // a sample stays within what the unjittered pixel and its neighbours show, as temporal antialiasing clamps
    var low = vec4f(1e30);
    var high = vec4f(-1e30);
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let n = premultiplied(textureLoad(sdfBase, clamp(px + vec2i(x, y), vec2i(0), vec2i(uniforms.region) - 1), 0));
        low = min(low, n);
        high = max(high, n);
      }
    }
    out.color = select(mix(previous, clamp(premultiplied(s), low, high), uniforms.weight), previous, s.y < 0.0);
  }
  return out;
}`,
    resolve: `varying vUV: vec2f;
uniform region: vec2f;
uniform view: vec2f;
uniform jitter: vec2f;
uniform eyeInverse: mat4x4f;
uniform eye: vec3f;
uniform eyeForward: vec3f;
uniform previous: mat4x4f;
uniform fresh: f32;
var sdfMarch: texture_2d<f32>;
var sdfHistory: texture_2d<f32>;
${RESOLVE_COMMON.wgsl}
fn marchTexel(k: vec2i) -> vec4f {
  return textureLoad(sdfMarch, clamp(k, vec2i(0), vec2i(uniforms.region) - 1), 0);
}
fn historyTexel(k: vec2i) -> vec4f {
  return textureLoad(sdfHistory, clamp(k, vec2i(0), vec2i(uniforms.view) - 1), 0);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  // where this view pixel lies among the march's jittered samples, in march pixels
  let at = input.vUV * uniforms.region - 0.5 - uniforms.jitter * uniforms.region * 0.5;
  let base = vec2i(floor(at));
  let t = fract(at);
  var current = vec4f(0.0);
  var low = vec4f(1e30);
  var high = vec4f(-1e30);
  var nearest = 3e38;
  for (var y = -1; y <= 2; y++) {
    for (var x = -1; x <= 2; x++) {
      let m = marchTexel(base + vec2i(x, y));
      let c = premultiplied(m);
      let w = tent(f32(x) - t.x) * tent(f32(y) - t.y);
      current += c * w;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
        low = min(low, c);
        high = max(high, c);
        if (m.z > 0.5) { nearest = min(nearest, m.w); }
      }
    }
  }
  var out: FragmentOutputs;
  // how near the nearest sample lies to this pixel's centre, in view pixels: a sample on it counts in full
  let off = (t - round(t)) * uniforms.view / uniforms.region;
  let near = exp(-dot(off, off));
  let ns = input.vUV * 2.0 - 1.0;
  let a = uniforms.eyeInverse * vec4f(ns, -1.0, 1.0);
  let b = uniforms.eyeInverse * vec4f(ns, 1.0, 1.0);
  let origin = a.xyz / a.w;
  let dir = normalize(b.xyz / b.w - origin);
  // the point this pixel shows, nearest of its samples' hits, or far along its ray where none hit
  let depth = select(1e4, nearest, nearest < 1e30);
  let point = origin + dir * (depth / max(dot(dir, uniforms.eyeForward), 1e-4));
  let then = uniforms.previous * vec4f(point, 1.0);
  let uv = then.xy / then.w * 0.5 + 0.5;
  if (uniforms.fresh > 0.5 || then.w <= 0.0 || any(uv < vec2f(0.0)) || any(uv > vec2f(1.0))) {
    out.color = current;
    return out;
  }
  let h = uv * uniforms.view - 0.5;
  let hb = vec2i(floor(h));
  let ht = fract(h);
  let history = mix(mix(historyTexel(hb), historyTexel(hb + vec2i(1, 0)), ht.x), mix(historyTexel(hb + vec2i(0, 1)), historyTexel(hb + vec2i(1, 1)), ht.x), ht.y);
  out.color = mix(clamp(history, low, high), current, mix(FEEDBACK_LEAST, FEEDBACK_MOST, near));
  return out;
}`,
    compose: `varying vUV: vec2f;
uniform region: vec2f;
uniform accumRegion: vec2f;
uniform selected: f32;
uniform hovered: f32;
uniform outline: f32;
uniform selectionShown: f32;
uniform overlay: vec4f;
uniform overlayMetric: f32;
uniform gapBelow: vec3f;
uniform gapAbove: vec3f;
uniform view: vec2f;
uniform edges: f32;
uniform blank: f32;
uniform eyeInverse: mat4x4f;
uniform eye: vec3f;
uniform eyeForward: vec3f;
uniform gridAxis: f32;
uniform gridBehind: f32;
uniform hiddenOn: f32;
uniform grid: f32;
uniform shading: f32;
uniform background: vec3f;
uniform wire: vec4f;
uniform skyKind: f32;
uniform zenith: vec3f;
uniform horizon: vec3f;
uniform ground: vec3f;
uniform sunDirection: vec3f;
uniform sunColour: vec3f;
uniform sunDisc: f32;
#ifdef SDF_DEBUG
uniform debugScale: f32;
#endif
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
#ifndef SDF_OVER
var sceneDepthSampler: sampler;
var sceneDepth: texture_2d<f32>;
#endif
var sdfMarch: texture_2d<f32>;
var sdfAccum: texture_2d<f32>;
var sdfEdges: texture_2d<f32>;
var sdfSelection: texture_2d<f32>;
var sdfHidden: texture_2d<f32>;
var sdfFrames: texture_2d<f32>;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn premultiplied(m: vec4f) -> vec4f {
  let a = select(0.0, m.y, m.z > 0.5);
  return vec4f(unpackColour(m.x) * a, a);
}
${SKY.wgsl}
${FILMIC.wgsl}
fn skyColour(d: vec3f) -> vec3f {
  if (uniforms.skyKind < 0.5) { return uniforms.horizon; }
  return select(skyLight(d), max(uniforms.sunColour, vec3f(1.0)), uniforms.sunDisc < 1.0 && dot(d, uniforms.sunDirection) > uniforms.sunDisc);
}
// the pixel's ray: its origin on the near plane, and its direction
fn rayAt(uv: vec2f) -> mat2x3f {
  let ns = uv * 2.0 - 1.0;
  let a = uniforms.eyeInverse * vec4f(ns, -1.0, 1.0);
  let b = uniforms.eyeInverse * vec4f(ns, 1.0, 1.0);
  return mat2x3f(a.xyz / a.w, normalize(b.xyz / b.w - a.xyz / a.w));
}
// the march's value at a pixel of the view: marched there by an edge, else its nearest texel
fn surfaceAt(q: vec2i) -> vec4f {
  let e = select(vec4f(0.0, -1.0, 0.0, 0.0), textureLoad(sdfEdges, q, 0), uniforms.edges > 0.5);
  return select(marchAt(vec2i((vec2f(q) + 0.5) / uniforms.view * uniforms.region)), e, e.y >= 0.0);
}
fn normalOf(m: vec4f) -> vec3f {
  return unpackColour(m.x) * 2.0 - 1.0;
}
// how much a wire covers a hit pixel q of the view: a silhouette or a jump in depth, a seam between shapes (wire.w),
// a crease sharper than the angle whose cosine is wire.y
fn wires(q: vec2i, c: vec4f) -> f32 {
  var w = 0.0;
  for (var i = 0; i < 4; i++) {
    let o = select(select(vec2i(0, -1), vec2i(0, 1), i == 2), select(vec2i(-1, 0), vec2i(1, 0), i == 0), i < 2);
    let n = surfaceAt(clamp(q + o, vec2i(0), vec2i(uniforms.view) - 1));
    if (n.z < 0.5 || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) { w = 1.0; }
    else if (n.z != c.z && uniforms.wire.w > 0.5) { w = max(w, 0.8); }
    else if (dot(normalOf(n), normalOf(c)) < uniforms.wire.y) { w = max(w, 0.9); }
  }
  return w;
}
// how much of a grid line of this spacing lies on p: lines nearer than a few pixels apart fade out, so they never alias
fn gridLines(p: vec2f, spacing: f32) -> f32 {
  let q = p / spacing;
  let w = max(fwidth(q), vec2f(1e-6));
  let g = abs(fract(q - 0.5) - 0.5) / w;
  return (1.0 - min(min(g.x, g.y), 1.0)) * (1.0 - smoothstep(0.08, 0.3, max(w.x, w.y)));
}
// the floor grid where the pixel's ray meets its plane: [colour, coverage], and the view depth there (3e38 for none)
fn gridAt(uv: vec2f) -> mat2x4f {
  let ray = rayAt(uv);
  let origin = ray[0];
  let dir = ray[1];
  let axis = vec3f(select(0.0, 1.0, uniforms.gridAxis == 0.0), select(0.0, 1.0, uniforms.gridAxis == 1.0), select(0.0, 1.0, uniforms.gridAxis == 2.0));
  let facing = dot(dir, axis);
  let t = -dot(origin, axis) / select(facing, 1e-6, abs(facing) < 1e-6);
  let p = origin + dir * t;
  let plane = select(select(p.xy, p.xz, uniforms.gridAxis == 1.0), p.yz, uniforms.gridAxis == 0.0);
  let lines = max(max(gridLines(plane, 0.1) * 0.15, gridLines(plane, 1.0) * 0.3), gridLines(plane, 10.0) * 0.55);
  let w = max(fwidth(plane), vec2f(1e-6));
  let onAxis = vec2f(1.0) - min(abs(plane) / (w * 1.5), vec2f(1.0));
  // the axes along the plane's first and second coordinates: x red, then y green or z blue
  let first = select(vec3f(0.9, 0.25, 0.3), vec3f(0.35, 0.8, 0.2), uniforms.gridAxis == 0.0);
  let second = select(vec3f(0.25, 0.45, 0.95), vec3f(0.35, 0.8, 0.2), uniforms.gridAxis == 2.0);
  var colour = vec4f(vec3f(0.55), lines);
  colour = mix(colour, vec4f(first, 1.0), onAxis.y);
  colour = mix(colour, vec4f(second, 1.0), onAxis.x);
  let seen = smoothstep(0.0, 0.12, abs(facing)) * uniforms.grid * select(0.0, 1.0, t > 0.0);
  return mat2x4f(vec4f(colour.rgb, colour.a * seen), vec4f(select(3e38, t * dot(dir, uniforms.eyeForward), seen > 0.0), 0.0, 0.0, 0.0));
}
fn accumTexel(px: vec2i) -> vec4f {
  return textureLoad(sdfAccum, clamp(px, vec2i(0), vec2i(uniforms.accumRegion) - 1), 0);
}
// the SDF's colour times its coverage, and its coverage, filtered bilinearly: smooth when the march is smaller than
// the view
fn accumAt(uv: vec2f) -> vec4f {
  let f = uv * uniforms.accumRegion - 0.5;
  let b = vec2i(floor(f));
  let t = fract(f);
  return mix(mix(accumTexel(b), accumTexel(b + vec2i(1, 0)), t.x), mix(accumTexel(b + vec2i(0, 1)), accumTexel(b + vec2i(1, 1)), t.x), t.y);
}
// the shape id at px, also when Babylon lights the SDF (blank): the outline's
fn idAt(px: vec2i) -> f32 {
  return textureLoad(sdfMarch, clamp(px, vec2i(0), vec2i(uniforms.region) - 1), 0).z;
}
fn marchAt(px: vec2i) -> vec4f {
  if (uniforms.blank > 0.5) { return vec4f(0.0, 0.0, 0.0, 3e38); }
  let size = vec2i(uniforms.region);
  return textureLoad(sdfMarch, clamp(px, vec2i(0), size - 1), 0);
}
// the surface's view depth at uv: the march's four nearest samples on m's shape blended, so a march smaller than the
// view gives the Wireframe lattice a smooth surface rather than steps that shift as the view moves
fn depthAt(uv: vec2f, m: vec4f) -> f32 {
  let t = uv * uniforms.region - 0.5;
  let base = vec2i(floor(t));
  let f = t - floor(t);
  var sum = 0.0;
  var weight = 0.0;
  for (var k = 0; k < 4; k++) {
    let o = vec2i(k & 1, k >> 1);
    let s = marchAt(base + o);
    let w = select(1.0 - f.x, f.x, o.x == 1) * select(1.0 - f.y, f.y, o.y == 1);
    if (s.z == m.z && abs(s.w - m.w) < 0.05 * abs(m.w) + 1e-3) { sum += w * s.w; weight += w; }
  }
  return select(m.w, sum / weight, weight > 1e-4);
}
// a world point in the space of the shape with this id, so the Wireframe lattice moves with it
fn inFrame(id: f32, p: vec3f) -> vec3f {
  let i = i32(id);
  if (id < 0.5 || i >= i32(textureDimensions(sdfFrames).y) * ${MASK_WIDTH}) { return p; }
  let at = vec2i(3 * (i % ${MASK_WIDTH}), i / ${MASK_WIDTH});
  let r0 = textureLoad(sdfFrames, at, 0);
  let r1 = textureLoad(sdfFrames, at + vec2i(1, 0), 0);
  let r2 = textureLoad(sdfFrames, at + vec2i(2, 0), 0);
  return vec3f(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w);
}
// the selection alone, marched apart: where its shapes lie, also behind others
fn hiddenAt(px: vec2i) -> vec4f {
  return textureLoad(sdfHidden, clamp(px, vec2i(0), vec2i(uniforms.region) - 1), 0);
}
// the selection's silhouette where other shapes hide it, dashed: X-ray's outline of what lies behind
fn hiddenOutline(uv: vec2f, view: vec2i) -> vec4f {
  let q = vec2i(uv * uniforms.region);
  let h = hiddenAt(q);
  if (h.z < 0.5) { return vec4f(0.0); }
  let rim = hiddenAt(q + vec2i(1, 0)).z < 0.5 || hiddenAt(q - vec2i(1, 0)).z < 0.5 || hiddenAt(q + vec2i(0, 1)).z < 0.5 || hiddenAt(q - vec2i(0, 1)).z < 0.5;
  let behind = marchAt(q).w < h.w * 0.995;
  let dash = fract(f32(view.x + view.y) / 12.0) < 0.5;
  if (!rim || !behind || !dash) { return vec4f(0.0); }
  return vec4f(select(vec3f(${SELECTED}), vec3f(${ACTIVE}), picked(h.z, true) > 0.5), 1.0);
}
// whether a shape is the primary one, or (not primary) any selected one
fn picked(id: f32, primary: bool) -> f32 {
  let i = i32(id);
  let mark = select(0.0, textureLoad(sdfSelection, vec2i(i % ${MASK_WIDTH}, i / ${MASK_WIDTH}), 0).r, id > 0.5 && i < i32(textureDimensions(sdfSelection).y) * ${MASK_WIDTH});
  return select(0.0, 1.0, mark > select(0.5, 1.5, primary));
}
// how much of the selected shapes covers uv, filtered bilinearly from the march's texels: the outline's anti-aliasing
fn selectedAt(uv: vec2f, primary: bool) -> f32 {
  let f = uv * uniforms.region - 0.5;
  let base = vec2i(floor(f));
  let t = fract(f);
  let p = vec4f(picked(idAt(base), primary), picked(idAt(base + vec2i(1, 0)), primary), picked(idAt(base + vec2i(0, 1)), primary), picked(idAt(base + vec2i(1, 1)), primary));
  return mix(mix(p.x, p.y, t.x), mix(p.z, p.w, t.x), t.y);
}
// how strongly uv lies on the outline, inside the selected shapes' edge
// a metric laid over the picture (overlayMetric, 1 to 3; overlay: opacity, white within, nearest and farthest shown):
// the gap from the meshes back to the SDF over both, grey within the band and rising to gapBelow where a mesh lies in
// front of it, gapAbove where it lies in front of a mesh, full past the range and where only one shows;
// or the SDF's or the meshes' depth, near hot; a heat ramp, black through blue, green and yellow to red. The SDF's
// side counts only the target's shapes (targeted)
fn targeted(id: f32) -> bool {
  let i = i32(id);
  return id > 0.5 && i < i32(textureDimensions(sdfSelection).y) * ${MASK_WIDTH} && textureLoad(sdfSelection, vec2i(i % ${MASK_WIDTH}, i / ${MASK_WIDTH}), 0).g > 0.5;
}
fn heat(t: f32) -> vec3f { return clamp(vec3f(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), vec3f(0.0), vec3f(1.0)); }
fn overlayAt(sdfDepth: f32, meshDepth: f32) -> vec4f {
  let o = uniforms.overlay;
  let k = uniforms.overlayMetric;
  let d = select(select(meshDepth - sdfDepth, sdfDepth, k > 1.5), meshDepth, k > 2.5);
  let hit = select(min(sdfDepth, meshDepth), select(sdfDepth, meshDepth, k > 2.5), k > 1.5) < 1e7;
  let t = clamp((abs(d) - o.y) / max(select(-o.z, o.w, d > 0.0) - o.y, 1e-9), 0.0, 1.0);
  let c = select(mix(vec3f(0.5), select(uniforms.gapBelow, uniforms.gapAbove, d > 0.0), t), heat(1.0 - (d - o.z) / max(o.w - o.z, 1e-9)), k > 1.5);
  return vec4f(c, select(0.0, o.x, k > 0.5 && hit && (k < 1.5 || (d >= o.z && d <= o.w))));
}
fn outlineAt(uv: vec2f, primary: bool) -> f32 {
  let inside = selectedAt(uv, primary);
  if (inside <= 0.0) { return 0.0; }
  let texel = 1.0 / uniforms.region;
  var edge = 0.0;
  for (var i = 0; i < 8; i++) {
    let a = f32(i) * 0.785398;
    edge = edge + 0.25 * (1.0 - selectedAt(uv + vec2f(cos(a), sin(a)) * uniforms.outline * texel, primary));
  }
  return min(edge, 1.0) * inside;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let px = vec2i(input.vUV * uniforms.region);
  // a pixel by an edge of a smaller march is marched at the view's own resolution
  var exact = vec4f(0.0, -1.0, 0.0, 0.0);
  if (uniforms.edges > 0.5) { exact = textureLoad(sdfEdges, vec2i(input.vUV * uniforms.view), 0); }
  let m = select(marchAt(px), exact, exact.y >= 0.0);
#ifdef SDF_DEBUG
  // a count on a log scale on the heat ramp
  let t = clamp(log2(1.0 + m.x) / log2(1.0 + uniforms.debugScale), 0.0, 1.0);
  var shown: FragmentOutputs;
  shown.color = vec4f(heat(t) * min(1.0, 4.0 * t), 1.0);
  return shown;
#else
  let floorGrid = gridAt(input.vUV);
  let ray = rayAt(input.vUV);
  // the lattice traced on the surface in Wireframe, wire.x apart
  let lattice = inFrame(m.z, ray[0] + ray[1] * ((min(select(depthAt(input.vUV, m), m.w, exact.y >= 0.0), 1e6) - dot(ray[0] - uniforms.eye, uniforms.eyeForward)) / dot(ray[1], uniforms.eyeForward))) / uniforms.wire.x;
  let latticeWidth = max(fwidth(lattice), vec3f(1e-6));
  let latticeLines = vec3f(1.0) - min(abs(fract(lattice - 0.5) - 0.5) / latticeWidth, vec3f(1.0));
  let contour = max(max(latticeLines.x, latticeLines.y), latticeLines.z) * (1.0 - smoothstep(0.1, 0.4, max(max(latticeWidth.x, latticeWidth.y), latticeWidth.z)));
  let wireframe = uniforms.shading > 0.5 && uniforms.shading < 1.5;
  var colour = textureSample(textureSampler, textureSamplerSampler, input.vUV);
  // behind everything: the World's sky when Rendered, else the theme's grey
  let behind = select(uniforms.background, filmic(skyColour(ray[1])), uniforms.shading > 1.5);
  colour = vec4f(mix(behind, colour.rgb, colour.a), 1.0);
#ifdef SDF_OVER
  let meshDepth = 3e38;
#else
  let meshDepth = textureSample(sceneDepth, sceneDepthSampler, input.vUV).r;
#endif
  // the grid lies over what is behind it, and under the SDF where the SDF is nearer
  let gridCover = select(0.0, floorGrid[0].a, floorGrid[1].x < meshDepth);
  var sdf = select(select(accumAt(input.vUV), premultiplied(exact), exact.y >= 0.0), vec4f(0.0), uniforms.blank > 0.5);
  // Wireframe fills the surface with the background, hiding what lies behind it; X-ray (wire.z) shows all through it
  if (wireframe) { sdf = select(vec4f(behind * sdf.a, sdf.a), vec4f(0.0), uniforms.wire.z > 0.5); }
  let shown = sdf.a > 0.0 && (m.z < 0.5 || m.w < meshDepth);
  let gridFront = !shown || m.z < 0.5 || (uniforms.gridBehind < 0.5 && floorGrid[1].x < m.w) || (wireframe && uniforms.wire.z > 0.5);
  if (!gridFront) { colour = vec4f(mix(colour.rgb, floorGrid[0].rgb, gridCover), 1.0); }
  if (shown) {
    colour = vec4f(colour.rgb * (1.0 - sdf.a) + sdf.rgb, 1.0);
  }
  if (gridFront) { colour = vec4f(mix(colour.rgb, floorGrid[0].rgb, gridCover), 1.0); }
  let o = overlayAt(select(3e38, m.w, targeted(m.z)), meshDepth);
  colour = vec4f(mix(colour.rgb, o.rgb, o.a), 1.0);
  if (shown) {
    if (m.z > 0.5 && m.z == uniforms.hovered) {
      let grey = dot(colour.rgb, vec3f(0.299, 0.587, 0.114));
      colour = vec4f(mix(vec3f(grey), colour.rgb, 1.8) * 1.5, 1.0);
    }
  }
  if (wireframe) {
    let q = vec2i(input.vUV * uniforms.view);
    let c = surfaceAt(q);
    if (c.z > 0.5 && (c.w < meshDepth || uniforms.wire.z > 0.5)) {
      let ink = select(select(vec3f(0.85), vec3f(${SELECTED}), picked(c.z, false) > 0.5), vec3f(${ACTIVE}), picked(c.z, true) > 0.5);
      colour = vec4f(mix(colour.rgb, ink, max(wires(q, c), contour * 0.45)), 1.0);
    }
    if (uniforms.hiddenOn > 0.5) {
      let hidden = hiddenOutline(input.vUV, q);
      colour = vec4f(mix(colour.rgb, hidden.rgb, hidden.a * 0.9), 1.0);
    }
  }
  if (!wireframe && (uniforms.shading < 1.5 || uniforms.selectionShown > 0.5)) {
    colour = mix(colour, vec4f(${SELECTED}, 1.0), outlineAt(input.vUV, false));
    colour = mix(colour, vec4f(${ACTIVE}, 1.0), outlineAt(input.vUV, true));
  }
  var out: FragmentOutputs;
  out.color = colour;
  return out;
#endif
}`,
  },
  glsl: {
    target: glsl,
    library: libraryG,
    raymarch: raymarchG.CODE,
    march: (sdf, debug, bake = false, light = false) => `precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
varying vec2 vUV;
${[...new Set(MARCH_UNIFORMS)].map((u) => `uniform ${VEC3.has(u) ? 'vec3' : { camInverse: 'mat4', rays: 'mat4', clipA: 'mat4', clipB: 'mat4', raySizes: 'vec4', orthoHalf: 'vec2', bound: 'vec4', volumeBox: 'vec4', slice: 'vec4', jitter: 'vec2', region: 'vec2', baseRegion: 'vec2' }[u] ?? 'float'} ${u};`).join('\n')}
uniform highp usampler2D sdfBase;
uniform highp usampler2D sdfVolume;
${light ? `// the march's two targets, and the view depth of Babylon's meshes for the SDF's shadows on them (meshShadow)
uniform highp usampler2D sdfHit;
uniform highp usampler2D sdfHitSurface;
uniform highp sampler2D meshDepth;
` : ''}${sdf.replace(/\bsdfDistance\b/g, 'sdfExact')}
// the pixel's ray from origin and its cone (radius, spread): a far cell answers its bound only beyond the hit tolerance
vec3 sdfRay;
vec2 sdfCone;
// where a ray enters a bound's sphere, behind its origin too
float entering(vec3 origin, vec3 dir, vec4 bound) {
  vec3 oc = origin - bound.xyz;
  float b = dot(oc, dir);
  return -b - sqrt(max(b * b - dot(oc, oc) + bound.w * bound.w, 0.0));
}
// a span cut to the side of a clip region's plane (n, w) where dot(n, p) + w >= 0; a zero plane cuts nothing
vec2 clipCut(vec2 span, vec4 plane, vec3 origin, vec3 dir) {
  float facing = dot(plane.xyz, dir);
  float at = dot(plane.xyz, origin) + plane.w;
  if (dot(plane.xyz, plane.xyz) == 0.0 || (facing == 0.0 && at >= 0.0)) return span;
  if (facing == 0.0) return vec2(1.0, 0.0);
  float t = -at / facing;
  return facing > 0.0 ? vec2(max(span.x, t), span.y) : vec2(span.x, min(span.y, t));
}
vec2 clipSpan(vec2 span, vec3 origin, vec3 dir) {
  for (int i = 0; i < 4; i++) span = clipCut(span, clipA[i], origin, dir);
  for (int i = 0; i < 2; i++) span = clipCut(span, clipB[i], origin, dir);
  return span;
}
// the volume's distance at a voxel: four of a row a texel, its slices tiled VOLUME_TILES a row
float voxel(ivec3 i) {
  int x = (i.z % ${VOLUME_TILES}) * ${VOLUME_N} + i.x;
  int y = (i.z / ${VOLUME_TILES}) * ${VOLUME_N} + i.y;
  return uintBitsToFloat(texelFetch(sdfVolume, ivec2(x / 4, y), 0))[x % 4];
}
// the scene's distance: within the volume (volume > 0.5), unless asked fine, its voxels' trilinear blend, else the
// program's own
float sdfAt(vec3 p, float fine) {
${floors(sdf, 'max(eps, sdfCone.x + sdfCone.y * length(p - sdfRay))')}
  vec3 g = (p - volumeBox.xyz) / volumeBox.w;
  float n = float(${VOLUME_N} - 1);
  if (fine > 0.5 || volume < 0.5 || any(lessThan(g, vec3(0.0))) || any(greaterThan(g, vec3(n)))) return sdfExact(p);
  vec3 b = min(floor(g), vec3(n - 1.0));
  vec3 f = g - b;
  ivec3 i = ivec3(b);
  float x00 = mix(voxel(i), voxel(i + ivec3(1, 0, 0)), f.x);
  float x10 = mix(voxel(i + ivec3(0, 1, 0)), voxel(i + ivec3(1, 1, 0)), f.x);
  float x01 = mix(voxel(i + ivec3(0, 0, 1)), voxel(i + ivec3(1, 0, 1)), f.x);
  float x11 = mix(voxel(i + ivec3(0, 1, 1)), voxel(i + ivec3(1, 1, 1)), f.x);
  return mix(mix(x00, x10, f.y), mix(x01, x11, f.y), f.z);
}
float sdfDistance(vec3 p) { return sdfAt(p, 1.0); }
${light ? `
// what the surface's materials ask of the SDF beyond the hit, in one loop of one distance a turn: the thickness for
// the slots whose materials let light through, then up to four lights' soft shadows (see the WGSL's secondary)
// (defined with the trace, below)
vec2 clipped(vec3 origin, vec3 dir, vec4 bound, float far);
vec4 secondary(vec3 at, vec3 n, float slotAxis, out float thickness) {
  float slot = slotAxis - 64.0 * floor(slotAxis / 64.0);
  vec4 shares = vec4(1.0);
  thickness = 0.0;
  int k = mod(floor(thick / exp2(slot)), 2.0) > 0.5 ? -1 : 0;
  vec3 p = at;
  bool projected = false;
  float inside = 0.0;
  float outside = -1.0;
  int halved = 0;
  vec3 o = at + n * 0.02;
  float t = 0.02;
  float taken = 0.0;
  float least = 1.0;
  for (int i = 0; i < 48 + 4 * ${RAY_STEPS}; i++) {
    if (k > 3) break;
    vec3 q = p;
    vec3 toward = n;
    float reach = 0.0;
    float size = 0.0;
    float along = outside < 0.0 ? t : 0.5 * (inside + outside);
    if (k < 0) {
      q = p - n * (projected ? along : 0.0);
    } else {
      vec4 ray = rays[k];
      if (ray.w < 0.5) { k++; continue; }
      bool point = ray.w > 1.5;
      toward = normalize(point ? ray.xyz - o : ray.xyz);
      reach = clipped(o, toward, bound, point ? distance(ray.xyz, o) : 1e30).y;
      float sized = dot(raySizes, vec4(equal(ivec4(k), ivec4(0, 1, 2, 3))));
      size = point ? sized / max(distance(ray.xyz, o), 1e-3) : sized;
      q = o + toward * t;
    }
    // a shadow ray clear of the surface reads the volume, if any: its blend near a surface would shadow it
    float d = sdfAt(q, k < 0 || t < 2.0 * volumeBox.w ? 1.0 : 0.0);
    if (k < 0) {
      if (!projected) { p = at - n * d; projected = true; t = 0.002; continue; }
      bool done = false;
      if (outside < 0.0) {
        if (d > 0.0) outside = t; else if (t > 60.0) done = true; else { inside = t; t += max(-d, 0.1 * t + 0.002); }
      } else {
        if (d > 0.0) outside = along; else inside = along;
        halved++;
        done = halved >= 6;
      }
      if (done || i >= 47) {
        thickness = min(floor((outside < 0.0 ? t : 0.5 * (inside + outside)) * 1000.0 + 0.5), 16777215.0);
        k = 0;
        t = 0.02;
      }
    } else {
      least = min(least, d / (max(size, 1e-3) * t));
      t += clamp(d, 0.02, 0.5);
      taken += 1.0;
      if (least < 0.01 || t > reach || taken >= raySteps) {
        shares = mix(shares, vec4(clamp(least, 0.0, 1.0)), vec4(equal(ivec4(k), ivec4(0, 1, 2, 3))));
        k++;
        t = 0.02;
        taken = 0.0;
        least = 1.0;
      }
    }
  }
  return shares;
}` : ''}
${bake ? `// a bake's texel, at a fragment's position in the target: the program's distance at its four voxels
vec4 baked(vec2 at) {
  ivec2 px = ivec2(floor(at));
  vec4 out4 = vec4(0.0);
  for (int c = 0; c < 4; c++) {
    int x = px.x * 4 + c;
    int z = (x / ${VOLUME_N}) + (px.y / ${VOLUME_N}) * ${VOLUME_TILES};
    out4[c] = sdfExact(volumeBox.xyz + vec3(float(x % ${VOLUME_N}), float(px.y % ${VOLUME_N}), float(z)) * volumeBox.w);
  }
  return out4;
}` : ''}
${raymarchG.CODE}
// the march's values as the bits of an unsigned target, which every WebGL 2 device renders to (many phones render
// to no float target)
layout(location = 0) out highp uvec4 sdfOut;
layout(location = 1) out highp uvec4 sdfSurfaceOut;
#define SDF_OUT(v) sdfOut = floatBitsToUint(v); sdfSurfaceOut = uvec4(0u)
${SKY.glsl}
${FILMIC.glsl}
// a surface of colour seen along dir, t away, open to the sky by open, lit as the shading mode says: Solid by a studio
// light from the view's upper left, Rendered by the World (in linear light, under the sun's soft shadow), Wireframe as
// its normal. normal: [n, the share of the sun reaching it]
vec3 shade(vec3 colour, vec4 normal, vec3 dir, float open, float t) {
  vec3 n = normal.xyz;
  if (shading > 1.5) {
    vec3 lit = pow(max(colour, 0.0), vec3(2.2)) * (sunColour * max(dot(n, sunDirection), 0.0) * normal.w + ambient * skyLight(n) * open);
    return filmic(mix(fogColour, lit, exp(-fogDensity * t)));
  }
  if (shading > 0.5) return n * 0.5 + 0.5;
  vec3 key = normalize(camUp * 0.6 - camRight * 0.5 - camForward * 0.6);
  float shine = pow(max(dot(reflect(dir, n), key), 0.0), 24.0);
  // a rim along the silhouette, so a dark colour still shows its shape
  float edge = pow(1.0 - max(dot(n, -dir), 0.0), 3.0);
  return colour * (0.35 + 0.65 * max(dot(n, key), 0.0)) * mix(0.55, 1.0, open) + 0.12 * shine + rim * edge;
}
float packColour(vec3 c) {
  vec3 b = floor(clamp(c, 0.0, 1.0) * 255.0 + 0.5);
  return b.r + b.g * 256.0 + b.b * 65536.0;
}
// a unit normal in 24 bits: its octahedral projection, 12 bits an axis
float packNormal(vec3 n) {
  vec2 e = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  if (n.z < 0.0) e = (1.0 - abs(e.yx)) * vec2(e.x >= 0.0 ? 1.0 : -1.0, e.y >= 0.0 ? 1.0 : -1.0);
  vec2 q = floor((e * 0.5 + 0.5) * 4095.0 + 0.5);
  return q.x + q.y * 4096.0;
}
vec3 unpackNormal(float v) {
  vec2 e = vec2(mod(v, 4096.0), floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}
// whether a pixel of the unjittered picture lies by an edge: a neighbour shows another shape or another depth
bool nearEdge(ivec2 px) {
  ivec2 size = ivec2(baseRegion);
  vec4 c = uintBitsToFloat(texelFetch(sdfBase, px, 0));
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec4 n = uintBitsToFloat(texelFetch(sdfBase, clamp(px + ivec2(x, y), ivec2(0), size - 1), 0));
      if (n.z != c.z || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) return true;
    }
  }
  return false;
}
// the nearest view depth the unjittered picture hit around a pixel: a ray by an edge meets nothing nearer than its
// neighbours unless a neighbour saw it, so its march may start just short of it
float nearestAround(ivec2 px) {
  ivec2 size = ivec2(baseRegion);
  float nearest = 3.0e38;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec4 n = uintBitsToFloat(texelFetch(sdfBase, clamp(px + ivec2(x, y), ivec2(0), size - 1), 0));
      if (n.y > 0.5) nearest = min(nearest, n.w);
    }
  }
  return nearest;
}
void main(void) {
${bake ? `  SDF_OUT(baked(gl_FragCoord.xy));
  return;
` : ''}  if (refine > 0.5 && !nearEdge(ivec2(vUV * baseRegion))) {
    SDF_OUT(vec4(0.0, -1.0, 0.0, 0.0));
    return;
  }
  vec2 ns = vUV * 2.0 - 1.0 + jitter;
  vec3 origin = camPosition;
  vec3 dir = camForward;
  if (ortho > 0.5) {
    origin += camRight * (ns.x * orthoHalf.x) + camUp * (ns.y * orthoHalf.y);
  } else {
    vec4 a = camInverse * vec4(ns, -1.0, 1.0);
    vec4 b = camInverse * vec4(ns, 1.0, 1.0);
    dir = normalize(b.xyz / b.w - a.xyz / a.w);
  }
${debug === 'slice' ? `  vec3 n = slice.xyz;
  float t = (slice.w - dot(origin, n)) / dot(dir, n);
  SDF_OUT(vec4(0.0, 0.0, 0.0, 3.0e38));
  if (t > 0.0 && t < far) SDF_OUT(vec4(sdfDistance(origin + dir * t), 1.0, 1.0, t * dot(dir, camForward)));
}` : `${light ? `  // the lights' shares and the thickness (secondary) at the march's hit, or with meshShadow where Babylon's meshes
  // show (their rays leave toward the eye, slot 63 thin), into the march's two outputs
  ivec2 px = ivec2(gl_FragCoord.xy);
  float at = 0.0;
  vec3 n = -dir;
  float slotAxis = 63.0;
  if (meshShadow > 0.5) {
    float z = texelFetch(meshDepth, ivec2(vUV * vec2(textureSize(meshDepth, 0))), 0).r;
    if (z <= 0.0 || z >= far) {
      SDF_OUT(vec4(1.0));
      return;
    }
    at = (z - dot(origin - camPosition, camForward)) / dot(dir, camForward);
  } else {
    vec4 a = uintBitsToFloat(texelFetch(sdfHit, px, 0));
    if (a.y < 0.5) {
      SDF_OUT(vec4(1.0));
      return;
    }
    vec4 b = uintBitsToFloat(texelFetch(sdfHitSurface, px, 0));
    at = a.w / dot(dir, camForward);
    n = unpackNormal(b.x);
    slotAxis = b.z;
  }
  float thickness = 0.0;
  sdfOut = floatBitsToUint(secondary(origin + dir * at, n, slotAxis, thickness));
  sdfSurfaceOut = floatBitsToUint(vec4(thickness, 0.0, 0.0, 0.0));
}` : `  vec2 span = clipped(origin, dir, bound, far);
  // an orthographic view's rays run from its near plane, before the eye as Blender's: depths are the eye's
  if (ortho > 0.5 && span.x < span.y) span.x = max(entering(origin, dir, bound), near);
  // the clip region's cut: a ray it starts within a solid passes through it, unless a warm start moved on from there
  float entry = span.x;
  span = clipSpan(span, origin, dir);
  float through = span.x > entry ? 1.0 : 0.0;
  float cut = span.x;
  if (refine > 0.5 && warm > 0.5) {
    float nearest = nearestAround(ivec2(vUV * baseRegion));
    span.x = max(span.x, (nearest - 0.05 * abs(nearest)) / dot(dir, camForward));
  }
  if (span.x > cut) through = 0.0;
  float c = dot(dir, camForward);
  vec2 cone = ortho > 0.5 ? vec2(0.5 * pixel, 0.0) : vec2(0.0, 0.5 * pixel * c * c);
  sdfRay = origin;
  sdfCone = cone;
  mat4 r = span.x < span.y ? trace(origin, dir, span.x, span.y, eps, cone.x, cone.y, steps, relax, lipschitz, ${debug ? '0.0' : '4.0'}, 0.001, ${debug ? '0.0' : 'aoSamples'}, 0.1, sunDirection, ${debug ? '0.0' : 'shadows'}, aoEvery, aoPhase, through) : mat4(0.0);
  vec4 m = r[0];
${debug ? `  SDF_OUT(vec4(${DEBUG_VALUE[debug]}, 1.0, 1.0, 0.0));
}` : `  if (m.y < 0.5) {
    SDF_OUT(vec4(0.0, 0.0, 0.0, 3.0e38));
    return;
  }
  SdfSurface s = sdfSurface(origin + dir * m.x);
  // Babylon's materials light the surface (pbr): the picture keeps its own colour, unlit; the light pass reads the rest
  vec3 colour = pbr > 0.5 ? s.colour.rgb : shade(s.colour.rgb, r[1], dir, m.w, m.x);
  sdfOut = floatBitsToUint(vec4(packColour(colour), s.colour.a, s.id, (m.x + r[2].x) * dot(dir, camForward)));
  sdfSurfaceOut = floatBitsToUint(vec4(packNormal(r[1].xyz), packColour(vec3(s.props.y, s.props.z, m.w)), s.props.w, 0.0));
}`}`}`}`,
    accumulate: `precision highp float;
precision highp int;
precision highp usampler2D;
varying vec2 vUV;
uniform float weight;
uniform vec2 region;
uniform highp usampler2D sdfBase;
uniform highp usampler2D sdfSample;
uniform highp usampler2D sdfPrevious;
layout(location = 0) out highp uvec4 sdfOut;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 premultiplied(vec4 m) {
  float a = m.z > 0.5 ? m.y : 0.0;
  return vec4(unpackColour(m.x) * a, a);
}
void main(void) {
  ivec2 px = ivec2(vUV * region);
  vec4 base = uintBitsToFloat(texelFetch(sdfBase, px, 0));
  if (weight >= 1.0) {
    sdfOut = floatBitsToUint(premultiplied(base));
    return;
  }
  vec4 s = uintBitsToFloat(texelFetch(sdfSample, px, 0));
  vec4 previous = uintBitsToFloat(texelFetch(sdfPrevious, px, 0));
  // a sample stays within what the unjittered pixel and its neighbours show, as temporal antialiasing clamps
  vec4 low = vec4(1e30);
  vec4 high = vec4(-1e30);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec4 n = premultiplied(uintBitsToFloat(texelFetch(sdfBase, clamp(px + ivec2(x, y), ivec2(0), ivec2(region) - 1), 0)));
      low = min(low, n);
      high = max(high, n);
    }
  }
  sdfOut = floatBitsToUint(s.y < 0.0 ? previous : mix(previous, clamp(premultiplied(s), low, high), weight));
}`,
    resolve: `precision highp float;
precision highp int;
precision highp usampler2D;
varying vec2 vUV;
uniform vec2 region;
uniform vec2 view;
uniform vec2 jitter;
uniform mat4 eyeInverse;
uniform vec3 eye;
uniform vec3 eyeForward;
uniform mat4 previous;
uniform float fresh;
uniform highp usampler2D sdfMarch;
uniform highp usampler2D sdfHistory;
layout(location = 0) out highp uvec4 sdfOut;
${RESOLVE_COMMON.glsl}
vec4 marchTexel(ivec2 k) {
  return uintBitsToFloat(texelFetch(sdfMarch, clamp(k, ivec2(0), ivec2(region) - 1), 0));
}
vec4 historyTexel(ivec2 k) {
  return uintBitsToFloat(texelFetch(sdfHistory, clamp(k, ivec2(0), ivec2(view) - 1), 0));
}
void main(void) {
  vec2 at = vUV * region - 0.5 - jitter * region * 0.5;
  ivec2 base = ivec2(floor(at));
  vec2 t = fract(at);
  vec4 current = vec4(0.0);
  vec4 low = vec4(1e30);
  vec4 high = vec4(-1e30);
  float nearest = 3e38;
  for (int y = -1; y <= 2; y++) {
    for (int x = -1; x <= 2; x++) {
      vec4 m = marchTexel(base + ivec2(x, y));
      vec4 c = premultiplied(m);
      current += c * tent(float(x) - t.x) * tent(float(y) - t.y);
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
        low = min(low, c);
        high = max(high, c);
        if (m.z > 0.5) nearest = min(nearest, m.w);
      }
    }
  }
  vec2 off = (t - round(t)) * view / region;
  float near = exp(-dot(off, off));
  vec2 ns = vUV * 2.0 - 1.0;
  vec4 a = eyeInverse * vec4(ns, -1.0, 1.0);
  vec4 b = eyeInverse * vec4(ns, 1.0, 1.0);
  vec3 origin = a.xyz / a.w;
  vec3 dir = normalize(b.xyz / b.w - origin);
  float depth = nearest < 1e30 ? nearest : 1e4;
  vec3 point = origin + dir * (depth / max(dot(dir, eyeForward), 1e-4));
  vec4 then = previous * vec4(point, 1.0);
  vec2 uv = then.xy / then.w * 0.5 + 0.5;
  if (fresh > 0.5 || then.w <= 0.0 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) {
    sdfOut = floatBitsToUint(current);
    return;
  }
  vec2 h = uv * view - 0.5;
  ivec2 hb = ivec2(floor(h));
  vec2 ht = fract(h);
  vec4 history = mix(mix(historyTexel(hb), historyTexel(hb + ivec2(1, 0)), ht.x), mix(historyTexel(hb + ivec2(0, 1)), historyTexel(hb + ivec2(1, 1)), ht.x), ht.y);
  sdfOut = floatBitsToUint(mix(clamp(history, low, high), current, mix(FEEDBACK_LEAST, FEEDBACK_MOST, near)));
}`,
    compose: `precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
varying vec2 vUV;
uniform vec2 region;
uniform vec2 accumRegion;
uniform float selected;
uniform float hovered;
uniform float outline;
uniform float selectionShown;
uniform vec4 overlay;
uniform float overlayMetric;
uniform vec3 gapBelow;
uniform vec3 gapAbove;
uniform vec2 view;
uniform float edges;
uniform float blank;
uniform mat4 eyeInverse;
uniform vec3 eye;
uniform vec3 eyeForward;
uniform float gridAxis;
uniform float gridBehind;
uniform float hiddenOn;
uniform float grid;
uniform float shading;
uniform vec3 background;
uniform vec4 wire;
uniform float skyKind;
uniform vec3 zenith;
uniform vec3 horizon;
uniform vec3 ground;
uniform vec3 sunDirection;
uniform vec3 sunColour;
uniform float sunDisc;
#ifdef SDF_DEBUG
uniform float debugScale;
#endif
uniform sampler2D textureSampler;
#ifndef SDF_OVER
uniform sampler2D sceneDepth;
#endif
uniform highp usampler2D sdfMarch;
uniform highp usampler2D sdfAccum;
uniform highp usampler2D sdfEdges;
uniform highp sampler2D sdfSelection;
uniform highp usampler2D sdfHidden;
uniform highp sampler2D sdfFrames;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 premultiplied(vec4 m) {
  float a = m.z > 0.5 ? m.y : 0.0;
  return vec4(unpackColour(m.x) * a, a);
}
// (defined below, used first here)
vec4 marchAt(ivec2 px);
// the surface's view depth at uv: the march's four nearest samples on m's shape blended, so a march smaller than the
// view gives the Wireframe lattice a smooth surface rather than steps that shift as the view moves
float depthAt(vec2 uv, vec4 m) {
  vec2 t = uv * region - 0.5;
  ivec2 base = ivec2(floor(t));
  vec2 f = t - floor(t);
  float sum = 0.0, weight = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    vec4 s = marchAt(base + o);
    float w = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    if (s.z == m.z && abs(s.w - m.w) < 0.05 * abs(m.w) + 1e-3) { sum += w * s.w; weight += w; }
  }
  return weight > 1e-4 ? sum / weight : m.w;
}
// a world point in the space of the shape with this id, so the Wireframe lattice moves with it
vec3 inFrame(float id, vec3 p) {
  int i = int(id);
  if (id < 0.5 || i >= textureSize(sdfFrames, 0).y * ${MASK_WIDTH}) return p;
  ivec2 at = ivec2(3 * (i % ${MASK_WIDTH}), i / ${MASK_WIDTH});
  vec4 r0 = texelFetch(sdfFrames, at, 0);
  vec4 r1 = texelFetch(sdfFrames, at + ivec2(1, 0), 0);
  vec4 r2 = texelFetch(sdfFrames, at + ivec2(2, 0), 0);
  return vec3(dot(r0.xyz, p) + r0.w, dot(r1.xyz, p) + r1.w, dot(r2.xyz, p) + r2.w);
}
vec4 hiddenAt(ivec2 px) {
  return uintBitsToFloat(texelFetch(sdfHidden, clamp(px, ivec2(0), ivec2(region) - 1), 0));
}
float idAt(ivec2 px) {
  return uintBitsToFloat(texelFetch(sdfMarch, clamp(px, ivec2(0), ivec2(region) - 1), 0)).z;
}
vec4 marchAt(ivec2 px) {
  if (blank > 0.5) return vec4(0.0, 0.0, 0.0, 3e38);
  ivec2 size = ivec2(region);
  return uintBitsToFloat(texelFetch(sdfMarch, clamp(px, ivec2(0), size - 1), 0));
}
${SKY.glsl}
${FILMIC.glsl}
vec3 skyColour(vec3 d) {
  if (skyKind < 0.5) return horizon;
  return sunDisc < 1.0 && dot(d, sunDirection) > sunDisc ? max(sunColour, vec3(1.0)) : skyLight(d);
}
// the pixel's ray: its origin on the near plane, and its direction
void rayAt(vec2 uv, out vec3 origin, out vec3 dir) {
  vec2 ns = uv * 2.0 - 1.0;
  vec4 a = eyeInverse * vec4(ns, -1.0, 1.0);
  vec4 b = eyeInverse * vec4(ns, 1.0, 1.0);
  origin = a.xyz / a.w;
  dir = normalize(b.xyz / b.w - origin);
}
// the march's value at a pixel of the view: marched there by an edge, else its nearest texel
vec4 surfaceAt(ivec2 q) {
  vec4 e = edges > 0.5 ? uintBitsToFloat(texelFetch(sdfEdges, q, 0)) : vec4(0.0, -1.0, 0.0, 0.0);
  return e.y >= 0.0 ? e : marchAt(ivec2((vec2(q) + 0.5) / view * region));
}
vec3 normalOf(vec4 m) {
  return unpackColour(m.x) * 2.0 - 1.0;
}
// how much a wire covers a hit pixel q of the view: a silhouette or a jump in depth, a seam between shapes (wire.w),
// a crease sharper than the angle whose cosine is wire.y
float wires(ivec2 q, vec4 c) {
  float w = 0.0;
  for (int i = 0; i < 4; i++) {
    ivec2 o = i == 0 ? ivec2(1, 0) : i == 1 ? ivec2(-1, 0) : i == 2 ? ivec2(0, 1) : ivec2(0, -1);
    vec4 n = surfaceAt(clamp(q + o, ivec2(0), ivec2(view) - 1));
    if (n.z < 0.5 || abs(n.w - c.w) > 0.02 * min(n.w, c.w)) w = 1.0;
    else if (n.z != c.z && wire.w > 0.5) w = max(w, 0.8);
    else if (dot(normalOf(n), normalOf(c)) < wire.y) w = max(w, 0.9);
  }
  return w;
}
// how much of a grid line of this spacing lies on p: lines nearer than a few pixels apart fade out, so they never alias
float gridLines(vec2 p, float spacing) {
  vec2 q = p / spacing;
  vec2 w = max(fwidth(q), vec2(1e-6));
  vec2 g = abs(fract(q - 0.5) - 0.5) / w;
  return (1.0 - min(min(g.x, g.y), 1.0)) * (1.0 - smoothstep(0.08, 0.3, max(w.x, w.y)));
}
// the floor grid where the pixel's ray meets its plane, as colour and coverage; depth: the view depth there
vec4 gridAt(vec2 uv, out float depth) {
  vec3 origin;
  vec3 dir;
  rayAt(uv, origin, dir);
  vec3 axis = vec3(gridAxis == 0.0 ? 1.0 : 0.0, gridAxis == 1.0 ? 1.0 : 0.0, gridAxis == 2.0 ? 1.0 : 0.0);
  float facing = dot(dir, axis);
  float t = -dot(origin, axis) / (abs(facing) < 1e-6 ? 1e-6 : facing);
  vec3 p = origin + dir * t;
  vec2 plane = gridAxis == 0.0 ? p.yz : gridAxis == 1.0 ? p.xz : p.xy;
  float lines = max(max(gridLines(plane, 0.1) * 0.15, gridLines(plane, 1.0) * 0.3), gridLines(plane, 10.0) * 0.55);
  vec2 w = max(fwidth(plane), vec2(1e-6));
  vec2 onAxis = 1.0 - min(abs(plane) / (w * 1.5), 1.0);
  // the axes along the plane's first and second coordinates: x red, then y green or z blue
  vec3 first = gridAxis == 0.0 ? vec3(0.35, 0.8, 0.2) : vec3(0.9, 0.25, 0.3);
  vec3 second = gridAxis == 2.0 ? vec3(0.35, 0.8, 0.2) : vec3(0.25, 0.45, 0.95);
  vec4 colour = vec4(vec3(0.55), lines);
  colour = mix(colour, vec4(first, 1.0), onAxis.y);
  colour = mix(colour, vec4(second, 1.0), onAxis.x);
  float seen = smoothstep(0.0, 0.12, abs(facing)) * grid * (t > 0.0 ? 1.0 : 0.0);
  depth = seen > 0.0 ? t * dot(dir, eyeForward) : 3e38;
  return vec4(colour.rgb, colour.a * seen);
}
vec4 accumTexel(ivec2 px) {
  return uintBitsToFloat(texelFetch(sdfAccum, clamp(px, ivec2(0), ivec2(accumRegion) - 1), 0));
}
// the SDF's colour times its coverage, and its coverage, filtered bilinearly: smooth when the march is smaller than
// the view
vec4 accumAt(vec2 uv) {
  vec2 f = uv * accumRegion - 0.5;
  ivec2 b = ivec2(floor(f));
  vec2 t = fract(f);
  return mix(mix(accumTexel(b), accumTexel(b + ivec2(1, 0)), t.x), mix(accumTexel(b + ivec2(0, 1)), accumTexel(b + ivec2(1, 1)), t.x), t.y);
}
float picked(float id, bool primary) {
  int i = int(id);
  float mark = id > 0.5 && i < textureSize(sdfSelection, 0).y * ${MASK_WIDTH} ? texelFetch(sdfSelection, ivec2(i % ${MASK_WIDTH}, i / ${MASK_WIDTH}), 0).r : 0.0;
  return mark > (primary ? 1.5 : 0.5) ? 1.0 : 0.0;
}
float selectedAt(vec2 uv, bool primary) {
  vec2 f = uv * region - 0.5;
  ivec2 base = ivec2(floor(f));
  vec2 t = fract(f);
  vec4 p = vec4(picked(idAt(base), primary), picked(idAt(base + ivec2(1, 0)), primary), picked(idAt(base + ivec2(0, 1)), primary), picked(idAt(base + ivec2(1, 1)), primary));
  return mix(mix(p.x, p.y, t.x), mix(p.z, p.w, t.x), t.y);
}
vec4 hiddenOutline(vec2 uv, ivec2 view) {
  ivec2 q = ivec2(uv * region);
  vec4 h = hiddenAt(q);
  if (h.z < 0.5) return vec4(0.0);
  bool rim = hiddenAt(q + ivec2(1, 0)).z < 0.5 || hiddenAt(q - ivec2(1, 0)).z < 0.5 || hiddenAt(q + ivec2(0, 1)).z < 0.5 || hiddenAt(q - ivec2(0, 1)).z < 0.5;
  bool behind = marchAt(q).w < h.w * 0.995;
  bool dash = fract(float(view.x + view.y) / 12.0) < 0.5;
  if (!rim || !behind || !dash) return vec4(0.0);
  return vec4(picked(h.z, true) > 0.5 ? vec3(${ACTIVE}) : vec3(${SELECTED}), 1.0);
}
// a metric laid over the picture (overlayMetric, 1 to 3; overlay: opacity, white within, nearest and farthest shown):
// the gap from the meshes back to the SDF over both, grey within the band and rising to gapBelow where a mesh lies in
// front of it, gapAbove where it lies in front of a mesh, full past the range and where only one shows;
// or the SDF's or the meshes' depth, near hot; a heat ramp, black through blue, green and yellow to red. The SDF's
// side counts only the target's shapes (targeted)
bool targeted(float id) {
  int i = int(id);
  return id > 0.5 && i < textureSize(sdfSelection, 0).y * ${MASK_WIDTH} && texelFetch(sdfSelection, ivec2(i % ${MASK_WIDTH}, i / ${MASK_WIDTH}), 0).g > 0.5;
}
vec3 heat(float t) { return clamp(vec3(4.0 * t - 2.0, 2.0 - abs(4.0 * t - 2.0), 2.0 - 4.0 * t), 0.0, 1.0); }
vec4 overlayAt(float sdfDepth, float meshDepth) {
  float k = overlayMetric;
  float d = k > 2.5 ? meshDepth : k > 1.5 ? sdfDepth : meshDepth - sdfDepth;
  bool hit = (k > 2.5 ? meshDepth : k > 1.5 ? sdfDepth : min(sdfDepth, meshDepth)) < 1e7;
  float t = clamp((abs(d) - overlay.y) / max((d > 0.0 ? overlay.w : -overlay.z) - overlay.y, 1e-9), 0.0, 1.0);
  vec3 c = k > 1.5 ? heat(1.0 - (d - overlay.z) / max(overlay.w - overlay.z, 1e-9)) : mix(vec3(0.5), d > 0.0 ? gapAbove : gapBelow, t);
  return vec4(c, k > 0.5 && hit && (k < 1.5 || (d >= overlay.z && d <= overlay.w)) ? overlay.x : 0.0);
}
float outlineAt(vec2 uv, bool primary) {
  float inside = selectedAt(uv, primary);
  if (inside <= 0.0) return 0.0;
  vec2 texel = 1.0 / region;
  float edge = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    edge += 0.25 * (1.0 - selectedAt(uv + vec2(cos(a), sin(a)) * outline * texel, primary));
  }
  return min(edge, 1.0) * inside;
}
void main(void) {
  ivec2 px = ivec2(vUV * region);
  // a pixel by an edge of a smaller march is marched at the view's own resolution
  vec4 exact = edges > 0.5 ? uintBitsToFloat(texelFetch(sdfEdges, ivec2(vUV * view), 0)) : vec4(0.0, -1.0, 0.0, 0.0);
  vec4 m = exact.y >= 0.0 ? exact : marchAt(px);
#ifdef SDF_DEBUG
  float t = clamp(log2(1.0 + m.x) / log2(1.0 + debugScale), 0.0, 1.0);
  gl_FragColor = vec4(heat(t) * min(1.0, 4.0 * t), 1.0);
#else
  float gridDepth;
  vec4 floorGrid = gridAt(vUV, gridDepth);
  vec3 rayOrigin;
  vec3 rayDir;
  rayAt(vUV, rayOrigin, rayDir);
  // the lattice traced on the surface in Wireframe, wire.x apart
  vec3 lattice = inFrame(m.z, rayOrigin + rayDir * ((min(exact.y >= 0.0 ? m.w : depthAt(vUV, m), 1e6) - dot(rayOrigin - eye, eyeForward)) / dot(rayDir, eyeForward))) / wire.x;
  vec3 latticeWidth = max(fwidth(lattice), vec3(1e-6));
  vec3 latticeLines = 1.0 - min(abs(fract(lattice - 0.5) - 0.5) / latticeWidth, 1.0);
  float contour = max(max(latticeLines.x, latticeLines.y), latticeLines.z) * (1.0 - smoothstep(0.1, 0.4, max(max(latticeWidth.x, latticeWidth.y), latticeWidth.z)));
  bool wireframe = shading > 0.5 && shading < 1.5;
  vec4 colour = texture2D(textureSampler, vUV);
  // behind everything: the World's sky when Rendered, else the theme's grey
  vec3 behind = shading > 1.5 ? filmic(skyColour(rayDir)) : background;
  colour = vec4(mix(behind, colour.rgb, colour.a), 1.0);
#ifdef SDF_OVER
  float meshDepth = 3e38;
#else
  float meshDepth = texture2D(sceneDepth, vUV).r;
#endif
  // the grid lies over what is behind it, and under the SDF where the SDF is nearer
  float gridCover = gridDepth < meshDepth ? floorGrid.a : 0.0;
  vec4 sdf = blank > 0.5 ? vec4(0.0) : exact.y >= 0.0 ? premultiplied(exact) : accumAt(vUV);
  // Wireframe fills the surface with the background, hiding what lies behind it; X-ray (wire.z) shows all through it
  if (wireframe) sdf = wire.z > 0.5 ? vec4(0.0) : vec4(behind * sdf.a, sdf.a);
  bool shown = sdf.a > 0.0 && (m.z < 0.5 || m.w < meshDepth);
  bool gridFront = !shown || m.z < 0.5 || (gridBehind < 0.5 && gridDepth < m.w) || (wireframe && wire.z > 0.5);
  if (!gridFront) colour = vec4(mix(colour.rgb, floorGrid.rgb, gridCover), 1.0);
  if (shown) colour = vec4(colour.rgb * (1.0 - sdf.a) + sdf.rgb, 1.0);
  if (gridFront) colour = vec4(mix(colour.rgb, floorGrid.rgb, gridCover), 1.0);
  vec4 o = overlayAt(targeted(m.z) ? m.w : 3e38, meshDepth);
  colour = vec4(mix(colour.rgb, o.rgb, o.a), 1.0);
  if (shown) {
    if (m.z > 0.5 && m.z == hovered) {
      float grey = dot(colour.rgb, vec3(0.299, 0.587, 0.114));
      colour = vec4(mix(vec3(grey), colour.rgb, 1.8) * 1.5, 1.0);
    }
  }
  if (wireframe) {
    ivec2 q = ivec2(vUV * view);
    vec4 c = surfaceAt(q);
    if (c.z > 0.5 && (c.w < meshDepth || wire.z > 0.5)) {
      vec3 ink = picked(c.z, true) > 0.5 ? vec3(${ACTIVE}) : picked(c.z, false) > 0.5 ? vec3(${SELECTED}) : vec3(0.85);
      colour = vec4(mix(colour.rgb, ink, max(wires(q, c), contour * 0.45)), 1.0);
    }
    if (hiddenOn > 0.5) {
      vec4 hidden = hiddenOutline(vUV, q);
      colour = vec4(mix(colour.rgb, hidden.rgb, hidden.a * 0.9), 1.0);
    }
  }
  if (!wireframe && (shading < 1.5 || selectionShown > 0.5)) {
    colour = mix(colour, vec4(${SELECTED}, 1.0), outlineAt(vUV, false));
    colour = mix(colour, vec4(${ACTIVE}, 1.0), outlineAt(vUV, true));
  }
  gl_FragColor = colour;
#endif
}`,
  },
}

/**
 * B: Babylon's EffectRenderer, EffectWrapper, PostProcess, ShaderStore, ShaderLanguage, Constants, Camera and Vector3,
 * with its postprocess vertex shaders and depth renderer loaded; scene: the Babylon scene; camera: its camera;
 * settings (read each frame): { epsilon, adaptive_epsilon, max_steps, max_dist, relax, ao_samples, selected,
 * resolution_multiplier, occluded, debug, slice }, occluded (true unless false): whether the scene's meshes hide what is
 * behind them, from their depth, or the SDF draws over them; debug 'slice' draws the distance on the plane slice
 * ([normal, offset]); light: a direction; ops: the ops the interpreter starts with (every op by default), grown by any a
 * tree uses beyond them; fewer compile quicker; viewSize(): the view's { width, height } in pixels, the camera's viewport
 * of the engine's by default; size(): the picture's, the view's by default; own
 * (true unless false, or a function read each frame): whether a structure gets a shader of its own; refines (true unless false): whether a march
 * smaller than the view refines its edges, for a march only read; edges(): whether it does this frame, as the frame
 * budget allows; temporal(): whether a march smaller than the view is upscaled over frames (RESOLVE_COMMON).
 * Returns { setTree(tree, { prune }), march(force), setEnabled(on), hovered(), drawing(), dispose() }:
 * setTree takes the scene tree ({ op, args, material, modifiers, children, id }) after any edit. With prune false it
 * builds no cells, for a tree whose values change every frame.
 */
export function createRaymarcher({ B, scene, camera, settings, light = new B.Vector3(0, 1, 0), ops = Object.keys(OPS), size, viewSize, own = true, refines = true, edges = () => true, temporal = () => false, warm = () => false, volume = () => false, pbr = () => false, pbrReady = () => true }) {
  const { Matrix, EffectRenderer, EffectWrapper, PostProcess, ShaderStore, ShaderLanguage, Constants, Camera, Vector3, Viewport } = B
  const engine = scene.getEngine()
  const glue = GLUE[engine.isWebGPU ? 'wgsl' : 'glsl']
  const shaderLanguage = engine.isWebGPU ? ShaderLanguage.WGSL : ShaderLanguage.GLSL
  const renderer = new EffectRenderer(engine)
  viewSize ??= () => ({ width: Math.round(camera.viewport.width * engine.getRenderWidth(true)), height: Math.round(camera.viewport.height * engine.getRenderHeight(true)) })
  // the part of a target a pass draws: the picture's size within the targets, which are made at the largest size
  const fullView = new Viewport(0, 0, 1, 1)
  let view = fullView
  renderer.setViewport = () => engine.setViewport(view)
  // the size the pass being drawn fills: the march's, or the view's for its edges
  let pass = null
  const passSize = () => pass ?? size()
  let edging = false
  // the camera's matrices as the view sees them: Babylon's take the aspect of whatever target is bound
  let eye = null
  const viewEye = () => {
    const lens = camera.getProjectionMatrix().m.slice()
    const aspect = engine.getAspectRatio(camera, true)
    if (camera.mode === Camera.PERSPECTIVE_CAMERA) {
      if (camera.fovMode === Camera.FOVMODE_VERTICAL_FIXED) lens[0] = lens[5] / aspect
      else lens[5] = lens[0] * aspect
    }
    return { inverse: camera.getViewMatrix().multiply(Matrix.FromArray(lens)).invert(), lens }
  }
  // region: true for the picture's corner, false for the whole target, or a Viewport of it
  const drawInto = (w, into, region = true, fills = size()) => {
    eye = viewEye()
    pass = fills
    view = region instanceof Viewport ? region : region ? new Viewport(0, 0, fills.width / into.width, fills.height / into.height) : fullView
    renderer.render(w, into)
    view = fullView
    pass = null
  }
  // the march, the volume's bake or the light pass: each a shader of its own, since each place the program is called
  // from makes it again and Direct3D's compile slower than the sum of its parts (WebGL 2 waits 30 s at most)
  const store = engine.isWebGPU ? ShaderStore.ShadersStoreWGSL : ShaderStore.ShadersStore
  // a fragment shader in Babylon's store under a name of its text, so every raymarcher on the engine (the view, node
  // icons and preview) shares one compile of it; its text leaves the store with its last user (src/lib/node-icons.js)
  const stored = (source) => {
    let h = 2166136261
    for (let i = 0; i < source.length; i++) h = Math.imul(h ^ source.charCodeAt(i), 16777619)
    const name = `sdf${(h >>> 0).toString(36)}${source.length.toString(36)}`
    store[`${name}FragmentShader`] ??= source
    return name
  }
  const shared = (options) => {
    const w = new EffectWrapper({ engine, shaderLanguage, ...options, fragmentShader: stored(options.fragmentShader), useShaderStore: true })
    w.stored = w.options.fragmentShader
    return w
  }
  // released by its count of users: Babylon's wrapper forces its effect's disposal, which would take it from the others
  // released by its count of users: Babylon's wrapper forces its effect's disposal, which would take it from the others.
  // One still compiling is kept until compiled, so a raymarcher made meanwhile (a scene's load remakes them) takes it
  // rather than compiling the same again beside it
  const unstore = (w) => {
    const { effect } = w
    w.onApplyObservable.clear()
    w.onEffectCreatedObservable.clear()
    if (effect && !effect.isReady()) return effect.executeWhenCompiled(() => unstore(w))
    // and a compiled one lingers, for the raymarchers of a scene opened next
    setTimeout(() => {
      effect?.dispose()
      if (!effect || effect._isDisposed) delete store[`${w.stored}FragmentShader`]
    }, LINGER)
  }
  const wrapper = (sdf, debug, bake = false, light = false) => {
    const w = shared({ name: bake ? 'sdfBake' : light ? 'sdfLight' : 'sdfMarch', fragmentShader: glue.march(sdf, debug, bake, light), uniformNames: [...MARCH_UNIFORMS], samplerNames: [...(light ? LIGHT_SAMPLERS : split ? MARCH_SAMPLERS : [...MARCH_SAMPLERS, 'meshDepth'])], shaderLanguage })
    w.onApplyObservable.add(() => apply(w.effect))
    w.sdf = sdf
    return w
  }
  // a march's light pass, made the first time Babylon's materials light the SDF. WebGL 2 draws the lights' shares by it,
  // apart from the march, since Direct3D's compile slows faster than the program it inlines grows (60 s for the march
  // with them, 26 s apart); WebGPU's march draws them itself, the faster
  const split = !engine.isWebGPU
  const lightOf = (w) => (w.light ??= wrapper(w.sdf, undefined, false, true))
  // (a specialised shader on WebGPU once its pipeline is compiled, off the main path: async-pipelines.js)
  const usable = (w) => !!w?.effect?.isReady() && w.compiled !== false
  // Babylon's materials light the SDF (src/sdf/babylon/pbr.js): in Rendered, when the view asks
  const wantsPbr = () => settings().shading === 'rendered' && pbr()
  // (until its materials and the light pass are made, the SDF keeps its own shading)
  const lit = () => wantsPbr() && pbrReady() && (!split || (!!plain?.general && usable(lightOf(plain.general))))
  const lightKey = (l) => [l.getTypeID(), l.getAbsolutePosition().asArray(), l.direction?.asArray() ?? [], l.radius].join()
  // the scene's lights whose shadows the SDF casts: directional, point and spot lights that cast shadows, four at most
  const shadowLights = () => scene.lights.filter((l) => l.isEnabled() && l.shadowEnabled && RAY_LIGHTS.has(l.getTypeID())).slice(0, 4)
  // a shader is let go once the driver is done with it, whatever Babylon made of it (it gives up waiting after 120 s):
  // deleting one still compiling stalls the GPU until it is made
  const release = (w) => {
    const compiled = () => {
      const context = w.effect?.getPipelineContext()
      return !context?.program || context.isReady
    }
    if (w?.light) release(w.light)
    if (!w || compiled()) return w && unstore(w)
    const waiting = setInterval(() => compiled() && (clearInterval(waiting), unstore(w)), 250)
  }
  // the ops the interpreter runs: those given, grown by any a tree uses beyond them
  let interpreted = new Set(programOps(ops))
  // the interpreter for a debug view or none (debug undefined), and the structure's own shader once tried
  const shaders = (debug) => {
    const sdf = interpreter(glue.target, glue.library, interpreted, { cells: true, count: debug in DEBUG_VALUE })
    return { debug, sdf, general: wrapper(sdf, debug), bake: null, own: null, ownOf: null, tried: null, since: 0, trusted: null, checking: null }
  }
  const disposeShaders = (made) => {
    release(made?.general)
    release(made?.bake)
    release(made?.own)
  }
  // the structure's own shader, started once the interpreter draws and dropped if not made in OWN_BUDGET ms
  // the variant that drew right last, kept for the device's later structures
  let variant = 0
  const ownShader = ({ label, ...v }, debug) => wrapper(specialised(glue.target, glue.library, program, { cells: true, count: debug in DEBUG_VALUE, ...v }), debug)

  const owns = typeof own === 'function' ? own : () => own
  function specialise(made) {
    if (!owns()) return
    // WebGL compiles one program at a time and waits 30 s at most for each: Babylon's materials for the SDF first, as
    // the interpreter draws already
    if (!engine.isWebGPU && wantsPbr() && !lit() && made.tried !== structure) return
    if (made.ownOf !== structure) {
      release(made.own)
      made.own = made.ownOf = null
    }
    if (made.tried !== structure && usable(made.general) && program.length <= LONG) {
      const own = (made.own = ownShader(VARIANTS[variant], made.debug))
      made.ownOf = made.tried = structure
      made.since = performance.now()
      // WebGPU compiles it beside the interpreter's draws and swaps it in when done
      if (engine.isWebGPU) {
        own.compiled = false
        asyncPipelines(engine)(own.effect, made.general.effect).then((ok) => {
          own.compiled = ok
          if (ok) scene.onNeedsRedrawObservable?.notifyObservers?.(true)
        })
      }
    } else if (made.own && made.own.compiled !== false && !usable(made.own) && performance.now() - made.since > OWN_BUDGET) {
      release(made.own)
      made.own = made.ownOf = null
    }
  }

  let plain = shaders()
  let debugging = null
  let structure = ''
  let program = null
  let programTexture = null
  let cellsTexture = null
  // while a long program's cells are built, it is marched whole through cells of one list
  let wholeTexture = null
  let cells = null
  let pruned = 0
  let disposed = false
  // whether the cells for the program are in place, or it can be marched without them
  let ready = true
  // WebGPU builds the cells on the device, straight into the texture, and a worker builds those too many for it; WebGL
  // has the worker build them all
  let pruner = engine.isWebGPU ? createPruner(engine._device) : null
  // the most rows of cells the device can hold
  const maxRows = pruner && Math.min(engine._device.limits.maxTextureDimension2D, Math.floor(engine._device.limits.maxStorageBufferBindingSize / 16 / CELLS_WIDTH))
  // a pruner of that shape in place of the one there
  const reshape = (rows, depth) => {
    pruner.destroy()
    return (pruner = createPruner(engine._device, { rows, depth }))
  }
  let worker = null
  function pruneOnCpu(program, region, id) {
    if (!worker) {
      worker = new Worker(new URL('../prune/prune.worker.js', import.meta.url), { type: 'module' })
      worker.onmessage = ({ data }) => {
        if (data.id !== pruned) return
        setCells(data.cells)
        ready = true
        drawn = ''
      }
    }
    // a worker takes the program's data, not its methods (refill)
    const data = Object.fromEntries(Object.entries(program).filter(([, v]) => typeof v !== 'function'))
    worker.postMessage({ id, program: data, options: { region } })
  }
  // the program whose cells the device last built or patched whole, while they hold
  let built = null
  function prune(program, on) {
    const region = program.bound ?? UNBOUNDED_REGION
    const id = ++pruned
    // an edit that kept the structure and the bounds' frame patches the cells it reaches, in the same frame
    if (on && pruner && patches(built, program)) {
      pruner.patch(program, changedTexels(built, program), { region, into: cellsTexture._hardwareTexture.underlyingResource })
      built = program
      drawn = ''
      pruner.needed().then((more) => more > 1 && id === pruned && !disposed && ((built = null), prune(program, on)), () => {})
      return
    }
    built = null
    ready = program.length <= LONG
    if (!ready) {
      wholeTexture ??= cellsTextureOf(1)
      engine.updateRawTexture(wholeTexture, noCells(program.length), Constants.TEXTUREFORMAT_RGBA_INTEGER, false, null, Constants.TEXTURETYPE_UNSIGNED_INTEGER)
    }
    // a long program is pruned whatever is asked: run whole at every point it outlasts the GPU's watchdog
    if ((!on && ready) || program.lipschitz >= LIPSCHITZ_UNKNOWN) {
      ready = true
      setCells(noCells(program.length))
    } else if (!pruner) {
      setCells(noCells(program.length))
      pruneOnCpu(program, region, id)
    } else buildOnDevice(program, region, id)
  }
  // cells too many for the pruner's room grow it to fit, as far as the device allows, then are made coarser, and
  // only past that are built by the worker
  function buildOnDevice(program, region, id) {
    if (cellsTexture?.height !== pruner.texture.height) cellsTexture = cellsOf(pruner.texture.height)
    cells = null
    pruner.build(program, { region, into: cellsTexture._hardwareTexture.underlyingResource })
    pruner.needed().then((more) => {
      if (id !== pruned || disposed) return
      if (more <= 1) return ((ready = true), (built = program), (drawn = ''))
      const rows = Math.ceil((pruner.rows * more * 1.1) / 64) * 64
      if (rows <= maxRows) return buildOnDevice(program, region, id, reshape(rows, pruner.depth))
      if (pruner.depth > 0) return buildOnDevice(program, region, id, reshape(pruner.rows, pruner.depth - 1))
      pruneOnCpu(program, region, id)
    // (a read cut short by a scene's disposal answers nothing)
    }, () => {})
  }
  // a cells texture in place of the one there, holding nothing yet
  function cellsOf(height) {
    cellsTexture?.dispose()
    return cellsTextureOf(height)
  }
  function cellsTextureOf(height) {
    return engine.createRawTexture(null, CELLS_WIDTH, height, Constants.TEXTUREFORMAT_RGBA_INTEGER, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, null, Constants.TEXTURETYPE_UNSIGNED_INTEGER)
  }
  // the cells uploaded through one buffer as tall as the texture, which only grows: an edit allocates nothing
  let padded = null
  // (a texture as tall as the cells, in steps of two: a device build's room is far taller than a CPU's few rows, and
  // uploading it all stalls the page)
  function setCells(data) {
    cells = data
    const height = 2 ** Math.ceil(Math.log2(data.length / 4 / CELLS_WIDTH))
    if (cellsTexture?.height !== height) cellsTexture = cellsOf(height)
    if (padded?.length !== 4 * CELLS_WIDTH * cellsTexture.height) padded = new Uint32Array(4 * CELLS_WIDTH * cellsTexture.height)
    padded.set(data)
    padded.fill(0, data.length)
    engine.updateRawTexture(cellsTexture, padded, Constants.TEXTUREFORMAT_RGBA_INTEGER, false, null, Constants.TEXTURETYPE_UNSIGNED_INTEGER)
  }
  let target = null
  // a jittered sample of the edges, and the running average of the samples, as colour times coverage (two, in turn)
  let sampleTarget = null
  let accums = []
  // the light pass of the shader drawn, or of the interpreter until that is made, into a target: whether it drew
  function lightInto(w, into) {
    const l = [w, plain.general].map(lightOf).find(usable)
    if (!l) return false
    lighting = true
    drawInto(l, into)
    lighting = false
    return true
  }
  // the pixels by an edge of a march smaller than the view, marched at the view's resolution; edged: whether it
  // holds this march's
  let edgeTarget = null
  let edged = false
  // the SDF's shadows on Babylon's meshes: the lights' shares where a receiving mesh shows (meshShadow), made the
  // first time one does; shaded: what they were drawn for
  let shadeTarget = null
  let shading = false
  // the light pass's shares and thickness at the march's hits (lighting: while it draws)
  let lightTarget = null
  let lighting = false
  let shaded = ''
  // the view's pixels upscaled over frames: the last result and the next (two, in turn); resolved: whether compose
  // shows them; fresh: whether the next starts again, after anything but the camera changed
  let histories = []
  let resolved = false
  let fresh = true
  // whether this march's picture is averaged into the history's
  let blends = false
  let resolves = 0
  let before = null
  let unmoved = ''
  let refined = 0
  let refining = false
  let jitter = [0, 0]
  let marches = 0
  let drawn = ''
  let hovered = 0

  // the meshes' depth, made the first time they hide the SDF and rendered only while they do
  let depth = null
  // the meshes' depth needs a float target; a device with none (many phones) draws the SDF over them
  const occluded = () => settings().occluded !== false && engine.getCaps().textureFloatRender
  // the meshes the SDF's shadows fall on, under Babylon's lights
  const receivers = () => (lit() && engine.getCaps().textureFloatRender ? scene.meshes.filter((m) => m.receiveShadows && !m.metadata?.sdfSurface && m.isEnabled() && m.isVisible) : [])
  let noDepth = null

  function setTree(tree, { prune: pruning = true } = {}) {
    if (disposed) return
    program = keptBounds(compile(tree), program)
    programAt = performance.now()
    const { width, height, data } = image(program)
    if (!programTexture || programTexture.height !== height) {
      programTexture?.dispose()
      programTexture = engine.createRawTexture(data, width, height, Constants.TEXTUREFORMAT_RGBA, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, null, Constants.TEXTURETYPE_FLOAT)
    } else engine.updateRawTexture(programTexture, data, Constants.TEXTUREFORMAT_RGBA, false, null, Constants.TEXTURETYPE_FLOAT)
    shapeFrames(program)
    structure = program.structure
    if (![...program.ops].every((op) => interpreted.has(op))) {
      interpreted = new Set([...interpreted, ...program.ops])
      disposeShaders(plain)
      disposeShaders(debugging)
      plain = shaders()
      debugging = null
    }
    prune(program, pruning)
    fresh = true
    drawn = ''
    changes++
  }

  size ??= viewSize
  // a long program marched whole while its cells are built keeps to the work of LONG texels at every pixel, which the
  // GPU's watchdog allows, in fewer pixels
  const sized = size
  size = () => {
    const s = sized()
    const k = ready ? 1 : Math.sqrt(LONG / program.length)
    return k >= 1 ? s : { width: Math.max(1, Math.floor(s.width * k)), height: Math.max(1, Math.floor(s.height * k)) }
  }
  // the targets hold the largest picture asked for and the view's own size, and are made again only to grow
  function ensureTarget() {
    const { width: w, height: h } = size()
    if (target && target.width >= w && target.height >= h) return
    // a view's march also refines its edges at the view's own size
    const own = viewSize()
    const width = Math.max(w, refines ? own.width : 0, target?.width ?? 0)
    const height = Math.max(h, refines ? own.height : 0, target?.height ?? 0)
    for (const t of [target, sampleTarget, edgeTarget, shadeTarget, lightTarget, ...accums, ...histories]) t?.dispose()
    shadeTarget = lightTarget = null
    const make = () => engine.createRenderTargetTexture({ width, height }, targetOptions())
    // a march Babylon's materials read: its picture and its surface, then the lights' shares and the thickness, or with
    // split those two in a light pass's own (see sdfOut)
    withSurface = () => {
      const o = targetOptions()
      const types = (split ? [0, 1] : [0, 1, 2, 3]).map(() => o.type)
      return engine.createMultipleRenderTarget({ width, height }, { types, formats: types.map(() => o.format), samplingModes: types.map(() => o.samplingMode), generateMipMaps: false, generateDepthBuffer: false, textureCount: types.length }, true)
    }
    target = withSurface()
    // a march that is only read (refines: false) needs none of the targets that refine a view
    // (its sample a texel, bound as the march's unused base: a target is never read while drawn into)
    sampleTarget = refines ? make() : engine.createRenderTargetTexture({ width: 1, height: 1 }, targetOptions())
    if (refines) {
      edgeTarget = withSurface()
      accums = [make(), make()]
      histories = [make(), make()]
    }
    fresh = true
    drawn = ''
  }
  // a target of the march's or the light pass's (sdfOut), at the targets' size
  let withSurface = null
  // WebGPU renders to floats; WebGL to their bits, unsigned
  const targetOptions = () => ({
    ...(engine.isWebGPU ? { type: Constants.TEXTURETYPE_FLOAT, format: Constants.TEXTUREFORMAT_RGBA } : { type: Constants.TEXTURETYPE_UNSIGNED_INTEGER, format: Constants.TEXTUREFORMAT_RGBA_INTEGER }),
    samplingMode: Constants.TEXTURE_NEAREST_SAMPLINGMODE,
    generateDepthBuffer: false,
    generateMipMaps: false,
  })

  // what the march's picture depends on: when it is unchanged, the last picture stands. The view's part leaves out
  // the picture's size. Changes count what it shows alone, not how finely: a detail lowered while the view moves
  // must not read as a move, or it never settles
  const shown = () => {
    const s = settings()
    return [camera.getViewMatrix().asArray().join(), camera.getProjectionMatrix().asArray().join(), s.epsilon, s.adaptive_epsilon, s.max_steps, s.max_dist, s.relax, s.debug, s.slice, JSON.stringify(s.clip ?? null), s.shading, JSON.stringify(s.world), light.asArray().join(), drawer()?.name, lit() ? shadowLights().map(lightKey).join(';') : ''].join('|')
  }
  const viewState = () => `${shown()}|${settings().ao_samples}|${settings().ao_every ?? 1}|${volumed()}|${lit()}`

  // the volume cache, baked once the program's cells are in place and again for each new program
  let volumeTarget = null
  let volumeEmpty = null
  let volumeBox = [0, 0, 0, 1]
  let baking = false
  let bakedFor = null
  // the program a bake is under way for, and the row of tiles it draws next
  let bakingFor = null
  // the march shader last drawn with, which bakes
  let marched = null
  let row = 0
  let programAt = 0
  // WebGPU's volume proper, filtered in 3D; its bake is copied in a frame after it is drawn, once submitted
  let volume3 = null
  let copying = null
  const VOLUME_SIZE = volumeSize(engine.isWebGPU)
  const volumeTexture = () => (engine.isWebGPU ? volume3 : volumeTarget?.texture)
  const noVolume = () =>
    (volumeEmpty ??= engine.isWebGPU
      ? engine.createRawTexture3D(new Uint16Array(1), 1, 1, 1, Constants.TEXTUREFORMAT_R, false, false, Constants.TEXTURE_BILINEAR_SAMPLINGMODE, null, Constants.TEXTURETYPE_HALF_FLOAT)
      : engine.createRenderTargetTexture({ width: 1, height: 1 }, targetOptions()).texture)
  // only a program the interpreter draws: one with a shader of its own is exact and fast already. A debug view counts
  // the program's own work, which the volume's reads would hide
  const wantsVolume = () => !!(volume() && program?.bound && !(trusted(plain) && owns()) && (settings().debug ?? 'none') === 'none')
  const volumed = () => wantsVolume() && bakedFor === program
  const bakeOptions = () =>
    engine.isWebGPU
      ? { type: Constants.TEXTURETYPE_HALF_FLOAT, format: Constants.TEXTUREFORMAT_R, samplingMode: Constants.TEXTURE_NEAREST_SAMPLINGMODE, generateDepthBuffer: false, generateMipMaps: false }
      : targetOptions()
  // the interpreter's bake shader, made once a volume is wanted
  const baker = () => (plain.bake ??= wrapper(plain.sdf, undefined, true))
  function bake() {
    if (copying) {
      copyVolume()
      bakedFor = copying
      copying = null
    }
    if (!wantsVolume() || bakedFor === program || copying === program || !usable(baker())) return
    if (performance.now() - programAt < VOLUME_SETTLE) return
    if (bakingFor !== program) {
      const [x, y, z, r] = program.bound
      volumeBox = [x - r, y - r, z - r, (2 * r) / (VOLUME_N - 1)]
      bakingFor = program
      row = 0
    }
    volumeTarget ??= engine.createRenderTargetTexture(VOLUME_SIZE, bakeOptions())
    baking = true
    drawInto(baker(), volumeTarget, new Viewport(0, row / VOLUME_ROWS, 1, 1 / VOLUME_ROWS), VOLUME_SIZE)
    baking = false
    if (++row < VOLUME_ROWS) return
    bakingFor = null
    if (engine.isWebGPU) copying = program
    else bakedFor = program
  }
  // the bake's tiles into the 3D texture, one slice each
  function copyVolume() {
    volume3 ??= engine.createRawTexture3D(null, VOLUME_N, VOLUME_N, VOLUME_N, Constants.TEXTUREFORMAT_R, false, false, Constants.TEXTURE_BILINEAR_SAMPLINGMODE, null, Constants.TEXTURETYPE_HALF_FLOAT)
    const device = engine._device
    const encoder = device.createCommandEncoder()
    const from = volumeTarget.texture._hardwareTexture.underlyingResource
    const to = volume3._hardwareTexture.underlyingResource
    for (let z = 0; z < VOLUME_N; z++)
      encoder.copyTextureToTexture({ texture: from, origin: { x: (z % VOLUME_TILES) * VOLUME_N, y: Math.floor(z / VOLUME_TILES) * VOLUME_N } }, { texture: to, origin: { x: 0, y: 0, z } }, [VOLUME_N, VOLUME_N, 1])
    device.queue.submit([encoder.finish()])
  }
  let viewed = ''
  let changes = 0

  function apply(e) {
    const s = settings()
    const world = camera.getWorldMatrix()
    e.setMatrix('camInverse', eye.inverse)
    // an orthographic view's rays start about its frustum's centre, which a lens shift moves off the eye
    const { lens } = eye
    const half = [((camera.orthoRight ?? 0) - (camera.orthoLeft ?? 0)) / 2, ((camera.orthoTop ?? 0) - (camera.orthoBottom ?? 0)) / 2]
    const centre = camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? camera.globalPosition.subtract(Vector3.TransformNormal(Vector3.Right(), world).normalize().scale(lens[12] * half[0])).subtract(Vector3.TransformNormal(Vector3.Up(), world).normalize().scale(lens[13] * half[1])) : camera.globalPosition
    e.setVector3('camPosition', centre)
    e.setVector3('camForward', Vector3.TransformNormal(Vector3.Forward(), world).normalize())
    e.setVector3('camRight', Vector3.TransformNormal(Vector3.Right(), world).normalize())
    e.setVector3('camUp', Vector3.TransformNormal(Vector3.Up(), world).normalize())
    e.setFloat('ortho', camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? 1 : 0)
    e.setFloat2('orthoHalf', ((camera.orthoRight ?? 0) - (camera.orthoLeft ?? 0)) / 2, ((camera.orthoTop ?? 0) - (camera.orthoBottom ?? 0)) / 2)
    e.setFloat('near', camera.minZ)
    // the view's clip region: up to six world planes [nx, ny, nz, w], kept where dot(n, p) + w >= 0
    const clip = [...(s.clip ?? []).flat(), ...NO_CLIP].slice(0, 24)
    e.setMatrix('clipA', Matrix.FromArray(clip, 0))
    e.setMatrix('clipB', Matrix.FromArray(clip, 16))
    e.setFloat('far', s.max_dist)
    e.setFloat('eps', s.epsilon)
    const view = camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? (camera.orthoTop ?? 0) - (camera.orthoBottom ?? 0) : 2 / (eye ?? viewEye()).lens[5]
    e.setFloat('pixel', s.adaptive_epsilon ? view / passSize().height : 0)
    e.setFloat('steps', s.max_steps)
    e.setFloat('relax', s.relax ?? 1)
    // a warped field steeper than a distance steps shorter; with no proven constant it steps as a distance
    e.setFloat('lipschitz', program?.lipschitz < LIPSCHITZ_UNKNOWN ? Math.max(1, program.lipschitz) : 1)
    e.setFloat('aoSamples', s.ao_samples ?? 16)
    // one occlusion sample for each ao_every, at the middle of the ones it stands for and with their weight: the same
    // samples every march, so nothing flickers, and near what all of them give
    const every = s.ao_every ?? 1
    e.setFloat('aoEvery', every)
    e.setFloat('aoPhase', (every - 1) / 2)
    e.setVector3('light', light)
    e.setFloat4('slice', ...(s.slice ?? NO_SLICE))
    e.setFloat2('jitter', ...jitter)
    setWorld(e, WORLD_LIGHT)
    // under Babylon's lights each light's shadow is its own ray (secondary), not the trace's sun's
    e.setFloat('shadows', s.shading === 'rendered' && !lit() ? SHADOW_STEPS : 0)
    e.setFloat('pbr', lit() ? 1 : 0)
    const rays = new Float32Array(16)
    const sizes = [0, 0, 0, 0]
    if (lit()) shadowLights().forEach((l, i) => {
      const point = l.getTypeID() !== LIGHT_DIRECTIONAL
      const v = point ? l.getAbsolutePosition() : (l.transformedDirection ?? l.direction).scale(-1)
      rays.set([v.x, v.y, v.z, point ? 2 : 1], 4 * i)
      sizes[i] = l.radius
    })
    e.setMatrix('rays', Matrix.FromArray(rays))
    e.setFloat4('raySizes', ...sizes)
    e.setFloat('raySteps', RAY_STEPS)
    e.setFloat('meshShadow', shading ? 1 : 0)
    // ANGLE links for the first output alone and compiles again for more: the surface is drawn only while read
    const outputs = engine._currentRenderTarget?._attachments
    if (split && outputs) engine.bindAttachments(lighting || lit() ? outputs : outputs.slice(0, 1))
    if (lighting) {
      e._bindTexture('sdfHit', target.textures[0])
      e._bindTexture('sdfHitSurface', target.textures[1])
    }
    if (lighting || !split) {
      noDepth ??= engine.createRawTexture(new Float32Array(4), 1, 1, Constants.TEXTUREFORMAT_RGBA, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, null, Constants.TEXTURETYPE_FLOAT)
      e._bindTexture('meshDepth', shading ? depth.getDepthMap().getInternalTexture() : noDepth)
    }
    // the slots whose light runs through them, which the march measures the thickness of
    e.setFloat('thick', lit() ? (program?.slots ?? []).reduce((mask, s, i) => (s.subSurface?.isTranslucencyEnabled || s.subSurface?.isRefractionEnabled ? mask + 2 ** i : mask), 0) : 0)
    e.setFloat('rim', s.rim ?? RIM)
    e.setFloat('refine', refining || edging ? 1 : 0)
    e.setFloat('warm', warm() ? 1 : 0)
    e.setFloat2('region', passSize().width, passSize().height)
    e.setFloat2('baseRegion', size().width, size().height)
    e._bindTexture('sdfBase', (refining || edging ? target : sampleTarget).texture)
    const b = program.bound
    e.setFloat4('bound', ...(b ? [b[0], b[1], b[2], b[3] + s.epsilon] : [0, 0, 0, 3e38]))
    e._bindTexture('sdfProgram', programTexture)
    e.setFloat('volume', baking ? -1 : volumed() ? 1 : 0)
    e.setFloat4('volumeBox', ...volumeBox)
    // never the texture a bake draws into
    e._bindTexture('sdfVolume', (!baking && volumeTexture()) || noVolume())
    e._bindTexture('sdfCells', ready ? cellsTexture : wholeTexture)
  }

  // the shading mode and the World's values the shader reads
  function setWorld(e, names) {
    const s = settings()
    e.setFloat('shading', SHADING[s.shading] ?? 0)
    const w = s.world ?? DEFAULT_WORLD
    for (const name of names) {
      if (VEC3.has(name)) e.setVector3(name, new Vector3(...w[name]))
      else e.setFloat(name, w[name])
    }
  }

  // the shader to draw with: the structure's own once ready, else the interpreter, for the debug view that is on
  function drawer() {
    const debug = settings().debug ?? 'none'
    if (debug !== 'none' && debugging?.debug !== debug) {
      disposeShaders(debugging)
      debugging = shaders(debug)
    }
    const made = debug === 'none' ? plain : debugging
    specialise(made)
    if (usable(made.own) && usable(made.general) && made.checking !== structure) check(made)
    const w = trusted(made) && owns() ? made.own : usable(made.general) ? made.general : null
    return w && { w, name: `${debug} ${w === made.own ? 'own' : 'general'}` }
  }

  // a structure's own shader draws only once it has drawn what the interpreter draws: some drivers miscompile one
  // (Xclipse on ANGLE's Vulkan), and a picture of both is the test that names no device
  const trusted = (made) => usable(made.own) && made.trusted === structure
  let checked = 'none yet'
  // the test picture a shader draws, read back: unjittered, a whole picture at the test's size
  async function testPicture(w) {
    const test = engine.createRenderTargetTexture(CHECK_SIZE, targetOptions())
    const kept = jitter
    jitter = [0, 0]
    drawInto(w, test, false, CHECK_SIZE)
    jitter = kept
    const data = await read(test.texture, 0, 0, CHECK_SIZE.width, CHECK_SIZE.height)
    test.dispose()
    return data
  }
  // each variant of the structure's own shader against the interpreter: [name, pixels that differ, or why none]
  async function testVariants() {
    if (!usable(plain.general)) return [['interpreter', 'not ready']]
    const general = await testPicture(plain.general)
    const results = []
    for (const v of VARIANTS) {
      const w = ownShader(v)
      const since = performance.now()
      while (!usable(w) && !w.effect?.getCompilationError?.() && performance.now() - since < OWN_BUDGET) await new Promise((r) => setTimeout(r, 50))
      const error = w.effect?.getCompilationError?.()
      results.push([v.label, usable(w) ? `${differences(general, await testPicture(w))} of ${CHECK_SIZE.width * CHECK_SIZE.height} pixels differ` : error ? `failed to compile: ${error.slice(0, 120)}` : 'not made in time'])
      release(w)
    }
    return results
  }
  async function check(made) {
    made.checking = structure
    const of = structure
    const [general, own] = await Promise.all([testPicture(made.general), testPicture(made.own)])
    if (made.ownOf !== of || !general || !owns()) return
    const differing = differences(general, own)
    const failed = differing > CHECK_TOLERANCE * CHECK_SIZE.width * CHECK_SIZE.height
    const next = failed && variant < VARIANTS.length - 1
    checked = `${VARIANTS[variant].label}: ${differing} of ${CHECK_SIZE.width * CHECK_SIZE.height} pixels differ${failed ? (next ? `, trying ${VARIANTS[variant + 1].label}` : ': the interpreter draws') : ''}`
    if (next) {
      variant++
      made.tried = made.checking = null
    }
    if (failed) return
    made.trusted = of
    drawn = ''
  }

  /** draws the march if what it shows changed (or always, given force) */
  function march(force = false) {
    if (!program) return
    // made before the frame draws: a texture made while compose draws leaves WebGL's bindings to it, a black frame
    selectionMask(settings().selection ?? UNMARKED)
    compose(composing.debug, occluded())
    ensureTarget()
    const seen = shown()
    if (seen !== viewed) changes++
    viewed = seen
    const view = viewState()
    const { width, height } = size()
    const key = `${view}|${width}|${height}`
    // a still view goes on baking, a row a frame
    if (key === drawn && !force) {
      if (marched) bake()
      return ++unchanged >= STILL_FRAMES && refine()
    }
    unchanged = 0
    const made = drawer()
    if (!made) return
    marched = made
    bake()
    compose(settings().debug ?? 'none', occluded())
    const full = viewSize()
    const smaller = width < full.width || height < full.height
    const upscaling = refines && smaller && temporal() && (settings().debug ?? 'none') === 'none' && resolver.effect.isReady()
    // anything but the camera changed: the history shows another scene
    const others = view.slice(view.indexOf('|', view.indexOf('|') + 1))
    if (others !== unmoved || !resolved) fresh = true
    unmoved = others
    // a march the history averages is jittered; one shown alone holds still
    blends = upscaling && !fresh
    resolves = blends ? resolves + 1 : 0
    jitter = blends ? [(2 * halton(1 + (resolves % 16), 2) - 1) / width, (2 * halton(1 + (resolves % 16), 3) - 1) / height] : [0, 0]
    drawInto(made.w, target)
    if (split && lit() && (settings().debug ?? 'none') === 'none') lightInto(made.w, (lightTarget ??= withSurface()))
    const jittered = jitter
    jitter = [0, 0]
    if (refines) accumulate(1)
    resolved = upscaling
    if (upscaling) resolve(jittered)
    edged = refines && edges() && smaller && (settings().debug ?? 'none') === 'none'
    if (edged) {
      edging = true
      drawInto(made.w, edgeTarget, true, full)
      edging = false
    }
    refined = 0
    drawn = key
    marches++
  }

  // frames drawn with nothing changed: a drag pauses for a frame or two, and a sample then would flicker at the next move
  let unchanged = 0
  // while the view stands still, the pixels by an edge take another sample, jittered within the pixel, into the
  // running average, up to settings().samples
  function refine() {
    const s = settings()
    if (!refines || !ready || refined >= (s.samples ?? 0) || (s.debug ?? 'none') !== 'none') return
    const made = drawer()
    if (!made) return
    refined++
    const { width, height } = size()
    jitter = [(2 * halton(refined, 2) - 1) / width, (2 * halton(refined, 3) - 1) / height]
    refining = true
    drawInto(made.w, sampleTarget)
    refining = false
    accumulate(1 / (refined + 1))
  }

  const accumulator = shared({ name: 'sdfAccumulate', fragmentShader: glue.accumulate, uniformNames: ['weight', 'region'], samplerNames: ['sdfBase', 'sdfSample', 'sdfPrevious'] })
  let weight = 1
  accumulator.onApplyObservable.add(() => {
    const e = accumulator.effect
    e.setFloat('weight', weight)
    e.setFloat2('region', size().width, size().height)
    e._bindTexture('sdfBase', target.texture)
    e._bindTexture('sdfSample', sampleTarget.texture)
    e._bindTexture('sdfPrevious', accums[0].texture)
  })
  const resolver = shared({ name: 'sdfResolve', fragmentShader: glue.resolve, uniformNames: [...RESOLVE_UNIFORMS], samplerNames: ['sdfMarch', 'sdfHistory'] })
  let resolving = null
  resolver.onApplyObservable.add(() => {
    const e = resolver.effect
    const now = camera.getTransformationMatrix()
    e.setFloat2('region', size().width, size().height)
    e.setFloat2('view', viewSize().width, viewSize().height)
    e.setFloat2('jitter', ...resolving)
    e.setMatrix('eyeInverse', now.clone().invert())
    e.setVector3('eye', camera.globalPosition)
    e.setVector3('eyeForward', Vector3.TransformNormal(Vector3.Forward(), camera.getWorldMatrix()).normalize())
    e.setMatrix('previous', before ?? now)
    e.setFloat('fresh', fresh || !before ? 1 : 0)
    e._bindTexture('sdfMarch', target.texture)
    e._bindTexture('sdfHistory', histories[0].texture)
  })
  // the view's pixels from this march and the last ones', reprojected (RESOLVE_COMMON)
  function resolve(jittered) {
    resolving = jittered
    drawInto(resolver, histories[1], true, viewSize())
    histories.reverse()
    before = camera.getTransformationMatrix().clone()
    fresh = false
  }

  // folds the latest picture into the average with this weight (1 starts it afresh from the unjittered picture)
  function accumulate(w) {
    if (!accumulator.effect.isReady()) return
    weight = w
    drawInto(accumulator, accums[1])
    accums.reverse()
  }

  store.sdfComposeFragmentShader = glue.compose
  // compose's variants: drawn over the meshes, and the debug view while one is on
  const defines = ({ debug, over }) => [over ? '#define SDF_OVER' : '', debug === 'none' ? '' : '#define SDF_DEBUG'].join('\n')
  const composer = new PostProcess('sdfCompose', 'sdfCompose', {
    uniforms: [...COMPOSE_UNIFORMS],
    samplers: ['sceneDepth', 'sdfMarch', 'sdfAccum', 'sdfEdges', 'sdfSelection', 'sdfHidden', 'sdfFrames'],
    size: 1,
    camera,
    engine,
    shaderLanguage,
    defines: defines({ debug: 'none', over: true }),
  })
  let composing = { debug: 'none', over: true }
  // the compose variant for a debug view and occlusion, and the depth pass rendered only while meshes hide the SDF
  function compose(debug, hidden) {
    const receiving = receivers().length > 0
    if ((hidden || receiving) && !depth) {
      depth = scene.enableDepthRenderer(camera, false, true, undefined, true)
      // the SDF's own surfaces (src/sdf/babylon/pbr.js) are no meshes to hide it
      // while the overlay targets Babylon nodes, only theirs
      depth.getDepthMap().renderListPredicate = (m) => !m.metadata?.sdfSurface && (overlayMeshes?.has(owner(m)) ?? true)
    }
    if (depth) depth.enabled = enabled && (hidden || receiving)
    if (debug === composing.debug && hidden === !composing.over) return
    composing = { debug, over: !hidden }
    composer.updateEffect(defines(composing))
  }
  // the overlay's target's Babylon nodes, as the last frame composed them
  let overlayMeshes = null
  const owner = (mesh) => {
    for (let m = mesh; m; m = m.parent) if (m.metadata?.sdfNode) return m.metadata.sdfNode
  }
  // the overlay's metric, opacity, white band and range; while auto the range is fitted to the depths in view
  const METRICS = ['none', 'gap', 'sdf', 'mesh']
  let fitAfter = 0
  function overlayRange(o) {
    const metric = METRICS.indexOf(o?.metric)
    if (metric < 1) return [0, 0, 0, 0, 0]
    if (o.auto && performance.now() > fitAfter) fitOverlay(o)
    return [metric, o.opacity, metric === 1 ? o.band : 0, o.lo, o.hi]
  }
  // reads the march's and the meshes' depths at most four times a second and samples every eighth pixel: the gap's
  // 95th percentile either side, white within a twentieth of it; a depth's 2nd to 98th percentile. scale is the
  // range slider's span
  async function fitOverlay(o) {
    fitAfter = Infinity
    try {
      const metric = o.metric
      const gap = metric === 'gap'
      const { width, height } = size()
      const map = metric !== 'sdf' ? depth?.getDepthMap() : null
      const [march, mesh] = await Promise.all([read(target.texture, 0, 0, width, height), map?.readPixels()])
      const { width: mw, height: mh } = map ? map.getSize() : {}
      const channels = mesh ? mesh.length / (mw * mh) : 0
      const inTarget = new Set(settings().selection?.target)
      const values = []
      for (let y = 0; y < height; y += 8) {
        for (let x = 0; x < width; x += 8) {
          const i = 4 * (y * width + x)
          const sdf = inTarget.has(march?.[i + 2]) ? march[i + 3] : Infinity
          const meshAt = mesh ? mesh[channels * (Math.floor((y / height) * mh) * mw + Math.floor((x / width) * mw))] : Infinity
          const v = gap ? Math.abs(meshAt - sdf) : metric === 'sdf' ? sdf : meshAt
          if (v < 1e7) values.push(v)
        }
      }
      if (!values.length || !o.auto || o.metric !== metric) return
      values.sort((p, q) => p - q)
      const at = (q) => values[Math.floor(q * (values.length - 1))]
      const [lo, hi] = gap ? [-Math.max(at(0.95), 1e-6), Math.max(at(0.95), 1e-6)] : [at(0.02), Math.max(at(0.98), at(0.02) + 1e-6)]
      Object.assign(o, { lo, hi, band: gap ? hi / 20 : 0, scale: gap ? [3 * lo, 3 * hi] : [Math.max(0, 2 * lo - hi), 2 * hi - lo] })
    } finally {
      fitAfter = performance.now() + 250
    }
  }
  // the count the debug ramp's top colour stands for
  const debugScale = () => settings().max_steps * (composing.debug === 'nodes' ? program.nodes : 1)
  composer.onApplyObservable.add((e) => {
    if (composing.debug !== 'none') e.setFloat('debugScale', debugScale())
    e.setFloat('selected', settings().selected ?? 0)
    e.setFloat2('region', size().width, size().height)
    e.setFloat2('view', viewSize().width, viewSize().height)
    e.setFloat2('accumRegion', ...(resolved ? [viewSize().width, viewSize().height] : [size().width, size().height]))
    // lit by Babylon, the SDF's colour is drawn in the scene's own pass
    e.setFloat('blank', lit() ? 1 : 0)
    e.setFloat('selectionShown', settings().rendered_selection === false ? 0 : 1)
    const [metric, ...overlay] = overlayRange(settings().overlay)
    e.setFloat('overlayMetric', metric)
    overlayMeshes = metric ? settings().selection?.targetMeshes : null
    e.setFloat4('overlay', ...overlay)
    e.setVector3('gapBelow', new Vector3(...(settings().overlay?.below ?? [1, 0.55, 0])))
    e.setVector3('gapAbove', new Vector3(...(settings().overlay?.above ?? [0, 0.8, 0.75])))
    e.setFloat('edges', edged && ready ? 1 : 0)
    const world = camera.getWorldMatrix()
    e.setMatrix('eyeInverse', camera.getTransformationMatrix().clone().invert())
    e.setVector3('eye', camera.globalPosition)
    e.setVector3('eyeForward', Vector3.TransformNormal(Vector3.Forward(), world).normalize())
    e.setFloat('gridAxis', gridAxis(world))
    // in a view along an axis the grid is a backdrop, as Blender's, never over the shapes
    e.setFloat('gridBehind', alongAxis(world) ? 1 : 0)
    e.setFloat('grid', settings().grid === false ? 0 : 1)
    e.setVector3('background', new Vector3(...BACKGROUND))
    const wire = settings().wireframe ?? {}
    e.setFloat4('wire', wire.contour ?? 0.25, Math.cos(((wire.crease ?? 30) * Math.PI) / 180), wire.xray === false ? 0 : 1, wire.outlines === false ? 0 : 1)
    setWorld(e, WORLD_SKY)
    e.setFloat('hovered', hovered)
    // the outline is in CSS pixels, drawn in the march's
    e.setFloat('outline', ((settings().outline ?? 4) * size().width) / engine.getRenderingCanvas().clientWidth)
    if (!composing.over) e.setTexture('sceneDepth', depth.getDepthMap())
    e._bindTexture('sdfMarch', target?.texture)
    e._bindTexture('sdfAccum', (resolved ? histories[0] : accums[0])?.texture)
    e._bindTexture('sdfEdges', edgeTarget?.texture)
    e._bindTexture('sdfSelection', mask)
    e._bindTexture('sdfFrames', frames)
    // the selection marched alone (settings().hidden(): its texture, or nothing), for X-ray's dashed silhouette
    const hidden = settings().hidden?.()
    e.setFloat('hiddenOn', hidden ? 1 : 0)
    e._bindTexture('sdfHidden', hidden ?? target?.texture)
  })

  // each shape's own space as the affine from the world into it, three texels an id (rows of a 3x4 matrix): made with
  // each compile, before any frame draws with it
  let frames = null
  const IDENTITY_ROWS = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]
  function shapeFrames({ shapes, texels }) {
    const rows = Math.max(1, Math.ceil((Math.max(0, ...shapes.map((s) => s.id)) + 1) / MASK_WIDTH))
    const data = new Float32Array(12 * MASK_WIDTH * rows)
    for (const { id, affine } of shapes) data.set(affine >= 0 ? texels.subarray(affine, affine + 12) : IDENTITY_ROWS, 12 * id)
    if (frames?.height === rows) engine.updateRawTexture(frames, data, Constants.TEXTUREFORMAT_RGBA, false, null, Constants.TEXTURETYPE_FLOAT)
    else {
      frames?.dispose()
      frames = engine.createRawTexture(data, 3 * MASK_WIDTH, rows, Constants.TEXTUREFORMAT_RGBA, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, null, Constants.TEXTURETYPE_FLOAT)
    }
  }
  // the selection as a mask, a texel each id: red 1 selected, 2 active; green 1 in the overlay's target. Made again
  // only when the marks change, which come as the same object until then
  let mask = null
  let masked = null
  function selectionMask(marks) {
    if (mask && marks === masked) return mask
    masked = marks
    const { ids = [], active = [], target = [] } = marks
    const rows = Math.max(1, Math.ceil((Math.max(0, ...ids, ...active, ...target) + 1) / MASK_WIDTH))
    const data = new Float32Array(4 * MASK_WIDTH * rows)
    for (const id of ids) data[4 * id] = 1
    for (const id of active) data[4 * id] = 2
    for (const id of target) data[4 * id + 1] = 1
    if (mask?.height === rows) engine.updateRawTexture(mask, data, Constants.TEXTUREFORMAT_RGBA, false, null, Constants.TEXTURETYPE_FLOAT)
    else {
      mask?.dispose()
      mask = engine.createRawTexture(data, MASK_WIDTH, rows, Constants.TEXTUREFORMAT_RGBA, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, null, Constants.TEXTURETYPE_FLOAT)
    }
    return mask
  }

  // the grid's plane: the floor, or in an orthographic view along an axis the plane facing it, as Blender's
  function gridAxis(world) {
    if (!alongAxis(world)) return 1
    const forward = Vector3.TransformNormal(Vector3.Forward(), world).normalize().asArray().map(Math.abs)
    return forward.indexOf(Math.max(...forward))
  }
  // whether the view is orthographic and looks along an axis
  function alongAxis(world) {
    return camera.mode === Camera.ORTHOGRAPHIC_CAMERA && Math.max(...Vector3.TransformNormal(Vector3.Forward(), world).normalize().asArray().map(Math.abs)) > 0.999
  }

  let enabled = true
  const beforeRender = scene.onBeforeRenderObservable.add(() => enabled && march())
  // once the meshes' depth is drawn, before they are: the SDF's shadows where they show, again only when the view, its
  // lights or a receiving mesh moved
  const shadeMeshes = scene.onAfterRenderTargetsRenderObservable.add(() => {
    if (scene.activeCamera !== camera) return
    const on = receivers()
    if (!enabled || !on.length || !depth?.enabled || !marched || !target || !drawn) return
    const key = `${marches}|${on.map((m) => m.getWorldMatrix().asArray().join()).join(';')}`
    if (key === shaded) return
    shadeTarget ??= withSurface()
    shading = true
    const drew = split ? lightInto(marched.w, shadeTarget) : (drawInto(marched.w, shadeTarget), true)
    shading = false
    if (drew) shaded = key
    // the camera's own target again, for the pass that follows
    scene._bindFrameBuffer(camera, false)
  })

  // the march's texels as floats, read without stalling the GPU: mapped on WebGPU, through a pixel buffer and fence
  // on WebGL 2. Null if the fence could not be made
  // WebGPU's reads go through mappable buffers kept for reuse, one a read in flight
  const staging = []
  async function readOnDevice(texture, x, y, width, height) {
    const device = engine._device
    const row = Math.ceil((16 * width) / 256) * 256
    const size = row * height
    const at = staging.findIndex((b) => b.size >= size)
    const buffer = at >= 0 ? staging.splice(at, 1)[0] : device.createBuffer({ size, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ })
    // what is recorded so far goes first, so the copy sees this frame's march
    engine.flushFramebuffer()
    const encoder = device.createCommandEncoder()
    encoder.copyTextureToBuffer({ texture: texture._hardwareTexture.underlyingResource, origin: { x, y } }, { buffer, bytesPerRow: row }, [width, height, 1])
    device.queue.submit([encoder.finish()])
    try {
      await buffer.mapAsync(GPUMapMode.READ, 0, size)
    } catch {
      buffer.destroy()
      return null
    }
    const mapped = new Float32Array(buffer.getMappedRange(0, size))
    const floats = new Float32Array(4 * width * height)
    for (let r = 0; r < height; r++) floats.set(mapped.subarray((r * row) / 4, (r * row) / 4 + 4 * width), 4 * width * r)
    buffer.unmap()
    staging.push(buffer)
    return floats
  }
  async function read(texture, x, y, width, height) {
    if (engine.isWebGPU) return readOnDevice(texture, x, y, width, height)
    const gl = engine._gl
    const framebuffer = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture._hardwareTexture.underlyingResource, 0)
    const bits = new Uint32Array(4 * width * height)
    const reading = engine._readPixelsAsync(x, y, width, height, gl.RGBA_INTEGER, gl.UNSIGNED_INT, bits)?.then(() => new Float32Array(bits.buffer))
    gl.bindFramebuffer(gl.FRAMEBUFFER, engine._currentFramebuffer)
    gl.deleteFramebuffer(framebuffer)
    return reading
  }

  // the shape under the pointer, read from the march's picture
  let reading = false
  async function pick() {
    // no hover while a transform runs: nothing reads it, and it would light other shapes
    if (settings().transforming) hovered = 0
    if (reading || !target || settings().transforming) return
    reading = true
    try {
      hovered = (await pickAt(scene.pointerX, scene.pointerY)) ?? hovered
    } finally {
      reading = false
    }
  }
  // the camera's viewport in CSS pixels of the canvas, from its top left
  const cssViewport = () => {
    const canvas = engine.getRenderingCanvas(), vp = camera.viewport
    return { left: vp.x * canvas.clientWidth, top: (1 - vp.y - vp.height) * canvas.clientHeight, width: vp.width * canvas.clientWidth, height: vp.height * canvas.clientHeight }
  }
  // the shape id at a point in CSS pixels of the canvas, 0 for none, undefined if it could not be read or lies outside the view
  const pickAt = async (px, py) => (await hitAt(px, py))?.id
  // the shape id and view depth at a point in CSS pixels, or undefined
  async function hitAt(px, py) {
    if (!target) return undefined
    const { width, height } = size()
    const box = cssViewport()
    const [u, v] = [(px - box.left) / box.width, (py - box.top) / box.height]
    if (u < 0 || u > 1 || v < 0 || v > 1) return undefined
    const x = Math.min(width - 1, Math.max(0, Math.floor(u * width)))
    const y = Math.min(height - 1, Math.max(0, Math.floor(height - 1 - v * height)))
    const texel = await read(target.texture, x, y, 1, 1)
    return texel && { id: texel[2], depth: texel[3] }
  }
  const pointer = scene.onPointerObservable.add(() => pick())

  return {
    setTree,
    march,
    pickAt,
    hitAt,
    /** shows or hides the SDF (the meshes alone) */
    setEnabled(on) {
      if (on === enabled) return
      enabled = on
      if (depth) depth.enabled = on && !composing.over
      if (on) camera.attachPostProcess(composer)
      else camera.detachPostProcess(composer)
    },
    hovered: () => hovered,
    /** the shape id at each pixel of the march's picture, rows from the top: { width, height, ids }, or null */
    async idPicture() {
      if (!target) return null
      const { width, height } = size()
      const floats = await read(target.texture, 0, 0, width, height)
      if (!floats) return null
      const ids = new Uint32Array(width * height)
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) ids[(height - 1 - y) * width + x] = floats[4 * (y * width + x) + 2]
      return { width, height, ids }
    },
    testVariants,
    /** the march's picture, a texel for each of its pixels from the corner */
    marched: () => target?.texture ?? null,
    /** the view in CSS pixels of the canvas: { left, top, width, height } */
    cssViewport,
    /** the march's picture size */
    size: () => size(),
    /** whether the scene's meshes hide the SDF behind them */
    occluding: () => !composing.over,
    /** which shader draws: 'own' once the structure's shader is ready, else 'general' */
    drawing: () => (!ready ? 'preparing' : trusted(plain) && owns() ? 'own' : usable(plain.general) ? 'general' : 'none'),
    /** marches drawn so far, the program's size, which shader draws, and each pass's GPU time where measured (ns) */
    /** the debug view shown ('none', 'steps' or 'nodes') and the count its ramp's top stands for */
    debugView: () => ({ view: composing.debug, scale: composing.debug === 'none' ? 0 : debugScale() }),
    // no shader of the SDF's still compiling: a WebGL driver compiles one at a time, so what waits behind them may time out
    compiled: () => usable(plain.general) && [plain.own, plain.bake].every((w) => !w || usable(w) || !!w.effect?.getCompilationError?.()),
    stats: () => ({
      marches,
      texels: program?.length ?? 0,
      cells: cells ? cells[7] - 2 : 0,
      pool: cells ? cells.length / 4 - cells[7] : 0,
      shader: trusted(plain) && owns() ? 'own' : usable(plain.general) ? 'interpreter' : 'compiling',
      check: checked,
      error: [plain.own, plain.general].map((w) => w?.effect?.getCompilationError?.()).find(Boolean) ?? null,
      size: size(),
      edged,
      resolved,
      gpu: {
        march: target?.gpuTimeInFrame?.counter.current,
        light: split && lit() ? lightTarget?.gpuTimeInFrame?.counter.current : undefined,
        depth: depth?.getDepthMap().renderTarget?.gpuTimeInFrame?.counter.current,
      },
    }),
    program: () => program,
    /** ms the GPU took for this frame's march (its edges and light pass too where drawn) and the main pass, by the
     * engine's timestamps; null where it keeps none */
    gpuTime() {
      const ns = [target?.gpuTimeInFrame, edged && edgeTarget?.gpuTimeInFrame, split && lit() && lightTarget?.gpuTimeInFrame, engine.gpuTimeInFrameForMainPass].filter(Boolean).map((t) => t.counter.current)
      return ns.length > 1 && ns.every(Number.isFinite) ? ns.reduce((a, b) => a + b, 0) / 1e6 : null
    },
    /** marches drawn so far */
    marches: () => marches,
    /** times the view (camera, scene or settings, not the picture's size) has changed */
    changes: () => changes,
    /** the volume cache's texture, its box [low x, y, z, spacing] and whether the march reads it */
    // what Babylon's materials read (src/sdf/babylon/pbr.js): the march's picture and surface, the view-sized ones of
    // its edges when it marched them, the march's size per view pixel, the view's size, and the program's slots
    surface: () => {
      const { width, height } = size()
      const { width: w, height: h } = viewSize()
      return {
        on: lit() && !!target?.textures && (!split || !!lightTarget),
        wanted: enabled && wantsPbr() && !!target?.textures,
        march: target?.textures ?? [],
        // the lights' shares and the thickness at the march's hits
        shares: (split ? lightTarget?.textures : target?.textures?.slice(2)) ?? null,
        edges: edged && edgeTarget?.textures ? edgeTarget.textures : null,
        scale: [width / w, height / h],
        view: [w, h],
        slots: program?.slots ?? [],
        lights: shadowLights(),
        // the lights' shares where Babylon's meshes show, at the march's size
        meshes: lit() && shaded && shadeTarget?.textures ? shadeTarget.textures[split ? 0 : 2] : null,
      }
    },
    volume: () => ({ texture: volumeTarget, box: volumeBox, on: volumed(), read: (x, y, width, height) => volumeTarget && read(volumeTarget.texture, x, y, width, height) }),
    /** jittered samples taken of the edges since the view last changed */
    refined: () => refined,
    /** the march's picture as it stands: { width, height, data: [packed colour, opacity, id, depth] a pixel, bottom row
     * first }; under the slice view [distance, 1, 1, depth] where the plane is, else [0, 0, 0, 3e38] */
    pixels: async () => {
      const { width, height } = size()
      return { width, height, data: await read(target.texture, 0, 0, width, height) }
    },
    dispose() {
      scene.onBeforeRenderObservable.remove(beforeRender)
      scene.onAfterRenderTargetsRenderObservable.remove(shadeMeshes)
      scene.onPointerObservable.remove(pointer)
      composer.dispose(camera)
      if (depth) depth.enabled = false
      disposeShaders(plain)
      disposeShaders(debugging)
      disposed = true
      worker?.terminate()
      pruner?.destroy()
      cellsTexture?.dispose()
      wholeTexture?.dispose()
      mask?.dispose()
      frames?.dispose()
      for (const t of [target, sampleTarget, edgeTarget, ...accums, ...histories, volumeTarget, volumeEmpty, volume3]) t?.dispose()
      unstore(resolver)
      for (const b of staging.splice(0)) b.destroy()
      unstore(accumulator)
      programTexture?.dispose()
      renderer.dispose()
    },
  }
}
