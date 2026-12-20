// SDF surfaces shaded by Babylon's own PBRMaterial. Each material slot of a program is a PBRMaterial with this plugin,
// drawn on a quad that covers the view: its fragments read the march's G-buffer (src/sdf/babylon/raymarch.js) for the
// pixel's world position, normal, albedo, metallic, roughness and occlusion in place of a mesh's, keep only the pixels
// of their slot, and write the surface's depth, so meshes and the SDF meet in one depth buffer and every light, the
// environment and the inspector's debug modes apply to the SDF as to a mesh.
//
// The G-buffer, at the march's size (scale: its pixels per view pixel):
//   G0 [albedo packed 8 bits a channel, opacity (> 0.5 a hit), shape id, view depth]
//   G1 [normal octahedral 12 bits an axis, metallic | roughness | occlusion 8 bits each, slot | axis, 0]
// and the light pass's, at the same size: G2 the share of each shadowed light, G3 [thickness in mm, 0, 0, 0].
// On WebGL 2 all are unsigned integer targets holding the floats' bits.
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { ThinTexture } from '@babylonjs/core/Materials/Textures/thinTexture'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Matrix, Vector2 } from '@babylonjs/core/Maths/math.vector'
import { materialOf } from '../material.js'
import { environmentBRDF } from './brdf.js'
import { SOFT, SOFT_CALL, SOFT_SAMPLERS, softLevels } from './softShadow.js'
import { createLightTermPass } from './light-terms.js'

// the march's pixel at a fragment: the view fills the viewport bound as its camera draws, all of a post-process's input
// or the camera's rect of the target, and the march covers the view alone. Returns [origin, scale] for
// (fragment position - origin) * scale, the viewport placed as Babylon places it (top down on WebGPU's canvas)
const marchMapping = (engine, camera, [w, h], [sx, sy]) => {
  const [tw, th] = [engine.getRenderWidth(), engine.getRenderHeight()]
  const bound = engine._currentRenderTarget
  const full = !!bound && bound === camera._postProcesses?.find(Boolean)?.inputTexture
  const { x, y, width, height } = full ? { x: 0, y: 0, width: 1, height: 1 } : camera.viewport
  const [vw, vh] = [Math.floor(width * tw), Math.floor(height * th)]
  const bottom = Math.floor(y * th)
  const top = engine.isWebGPU && !bound ? th - bottom - vh : bottom
  return [[Math.floor(x * tw), top], [(w * sx) / vw, (h * sy) / vh]]
}

// each target's texture as a material binds one, made once
const thin = new WeakMap()
const asTexture = (internal) => thin.get(internal) ?? thin.set(internal, new ThinTexture(internal)).get(internal)

// a light's shadow map sampled where the SDF surface is: the quad's varyings hold no position (lights 0 to 7)
const GLSL_LIGHT_SPACE = [0, 1, 2, 3, 4, 5, 6, 7]
  .map((x) => `#if defined(SHADOW${x}) && !defined(SHADOWCSM${x}) && !defined(SHADOWCUBE${x})
#define vPositionFromLight${x} (lightMatrix${x} * vec4(sdfPositionW, 1.0))
#define vDepthMetric${x} sdfDepthMetric(lightMatrix${x} * vec4(sdfPositionW, 1.0), light${x}.depthValues)
#endif`)
  .join('\n')

// a light reaches a surface as far as the SDF's soft shadow lets it (sdfShares, sdfLights: the mesh's index of the light
// whose share each channel holds)
const WGSL_SHADE = `fn sdfShade(light: i32) -> f32 {
  let mine = abs(uniforms.sdfLights - vec4f(f32(light))) < vec4f(0.5);
  let s = select(vec4f(1.0), sdfShares, mine);
  return s.x * s.y * s.z * s.w;
}`
const GLSL_SHADE = `float sdfShade(int light) {
  vec4 s = mix(vec4(1.0), sdfShares, vec4(lessThan(abs(sdfLights - vec4(float(light))), vec4(0.5))));
  return s.x * s.y * s.z * s.w;
}`
// each light's share into Babylon's per-light shadow, with its shadow map's
const SHARES = {
  wgsl: {
    '!var diffuse(\\d+): vec4f=light((\\d+))\\.vLightDiffuse;': 'var diffuse$1: vec4f=light$2.vLightDiffuse;sdfLightShare=sdfShade($3);',
    '!\\baggShadow\\+=shadow;': 'shadow*=sdfLightShare;aggShadow+=shadow*1.0;',
  },
  glsl: {
    '!vec4 diffuse(\\d+)=light((\\d+))\\.vLightDiffuse;': 'vec4 diffuse$1=light$2.vLightDiffuse;sdfLightShare=sdfShade($3);',
    '!\\baggShadow\\+=shadow;': 'shadow*=sdfLightShare;aggShadow+=shadow*1.0;',
  },
}

const WGSL = {
  CUSTOM_FRAGMENT_DEFINITIONS: `varying sdfNdc: vec2f;
var sdfG0: texture_2d<f32>;
var sdfG1: texture_2d<f32>;
var sdfE0: texture_2d<f32>;
var sdfE1: texture_2d<f32>;
var sdfG2: texture_2d<f32>;
var sdfG3: texture_2d<f32>;
// the light scripts add (src/sdf/babylon/light-terms.js), at the march's size
var sdfTerms: texture_2d<f32>;
var<private> sdfPositionW: vec3f;
var<private> sdfNormalW: vec3f;
var<private> sdfAlbedo: vec3f;
var<private> sdfMaterial: vec3f;
var<private> sdfShares: vec4f;
var<private> sdfLightShare: f32;
// the light's path through the SDF where its material lets light through, measured by the march (0 elsewhere)
var<private> sdfThickness: f32;
var<private> sdfAxis: vec3f;
var<private> sdfRound: f32 = 1.0;
// the slot and the shape's own up axis (src/sdf/program.js slotWithAxis)
fn sdfSlotOf(w: f32) -> f32 { return w - 64.0 * floor(w / 64.0); }
fn sdfAxisOf(w: f32) -> vec3f {
  let q = floor(w / 64.0);
  let p = vec2f(q - 512.0 * floor(q / 512.0), floor(q / 512.0)) / 511.0 * 2.0 - 1.0;
  var a = vec3f(p.x, 1.0 - abs(p.x) - abs(p.y), p.y);
  if (a.y < 0.0) { a = vec3f((1.0 - abs(p.y)) * select(-1.0, 1.0, p.x >= 0.0), a.y, (1.0 - abs(p.x)) * select(-1.0, 1.0, p.y >= 0.0)); }
  return normalize(a);
}
fn sdfDepthMetric(p: vec4f, d: vec2f) -> f32 {
#ifdef USE_REVERSE_DEPTHBUFFER
  return (-p.z + d.x) / d.y;
#else
  return (p.z + d.x) / d.y;
#endif
}
${WGSL_SHADE}
// a tangent frame from the normal alone, its tangent round the shape's axis, as a sphere's or a torus's run; where the
// normal lies along the axis that way is undefined, so anisotropy fades there (sdfRound)
fn sdfFrame(n: vec3f) -> mat3x3f {
  let round = cross(sdfAxis, n);
  sdfRound = smoothstep(0.05, 0.25, length(round));
  let t = normalize(select(round, cross(sdfAxis.yzx, n), length(round) < 1e-4));
  return mat3x3f(t, cross(n, t), n);
}
fn sdfUnpack8(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn sdfOctahedral(v: f32) -> vec3f {
  let e = vec2f(v % 4096.0, floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  var n = vec3f(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) { n = vec3f((1.0 - abs(n.yx)) * select(vec2f(-1.0), vec2f(1.0), n.xy >= vec2f(0.0)), n.z); }
  return normalize(n);
}`,
  CUSTOM_FRAGMENT_MAIN_BEGIN: `let sdfPixel = vec2i((fragmentInputs.position.xy - uniforms.sdfOrigin) * uniforms.sdfScale);
let sdfEdgePixel = vec2i((fragmentInputs.position.xy - uniforms.sdfOrigin) * uniforms.sdfEdgeScale);
var sdfA = textureLoad(sdfG0, sdfPixel, 0);
var sdfB = textureLoad(sdfG1, sdfPixel, 0);
// the light pass's soft shadows and thickness, at the march's size, which an edge's pixel keeps too
sdfShares = textureLoad(sdfG2, sdfPixel, 0);
sdfThickness = textureLoad(sdfG3, sdfPixel, 0).x / 1000.0;
// a pixel by an edge was marched at the view's own size
if (uniforms.sdfEdged > 0.5) {
  let sdfEdge = textureLoad(sdfE0, sdfEdgePixel, 0);
  if (sdfEdge.y >= 0.0) {
    sdfA = sdfEdge;
    sdfB = textureLoad(sdfE1, sdfEdgePixel, 0);
  }
}
if (sdfA.y < 0.5 || abs(sdfSlotOf(sdfB.z) - uniforms.sdfSlot) > 0.5) { discard; }
sdfAxis = sdfAxisOf(sdfB.z);
let sdfNdc = fragmentInputs.sdfNdc;
var sdfView = uniforms.sdfInvProjection * vec4f(sdfNdc, 0.0, 1.0);
sdfView = sdfView / sdfView.w;
let sdfAt = select(vec3f(sdfView.xy / sdfView.z * sdfA.w, sdfA.w), vec3f(sdfView.xy, sdfA.w), uniforms.sdfOrtho > 0.5);
sdfPositionW = (uniforms.sdfInvView * vec4f(sdfAt, 1.0)).xyz;
sdfNormalW = sdfOctahedral(sdfB.x);
sdfAlbedo = pow(sdfUnpack8(sdfA.x), vec3f(2.2));
sdfMaterial = sdfUnpack8(sdfB.y);
let sdfClip = scene.viewProjection * vec4f(sdfPositionW, 1.0);
fragmentOutputs.fragDepth = clamp(sdfClip.z / sdfClip.w, 0.0, 1.0);`,
  CUSTOM_FRAGMENT_UPDATE_ALBEDO: 'surfaceAlbedo = sdfAlbedo;',
  CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness = vec2f(sdfMaterial.x, sdfMaterial.y);',
  CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION: `#ifdef SDF_TERMS
finalDiffuse += textureLoad(sdfTerms, sdfPixel, 0).rgb * surfaceAlbedo;
#endif`,
  '!cotangent_frame\\(normalW,(input|fragmentInputs)\\.vPositionW,TBNUV, vec2f\\(1\\.,1\\.\\)\\);': 'sdfFrame(normalW);',
  '!\\b(input|fragmentInputs)\\.vPositionW\\b': 'sdfPositionW',
  ...SHARES.wgsl,
  '!var anisotropy: f32=vAnisotropy\\.b;': 'var anisotropy: f32=vAnisotropy.b*sdfRound;',
  '!var thickness: f32=vThicknessParam\\.y;': 'var thickness: f32=select(vThicknessParam.y, sdfThickness, sdfThickness > 0.0);',
  '!\\b(input|fragmentInputs)\\.vNormalW\\b': 'sdfNormalW',
  '!\\b(input|fragmentInputs)\\.vPositionFromLight(\\d+)\\b': '(uniforms.lightMatrix$2 * vec4f(sdfPositionW, 1.0))',
  '!\\b(input|fragmentInputs)\\.vDepthMetric((\\d+))\\b': 'sdfDepthMetric(uniforms.lightMatrix$2 * vec4f(sdfPositionW, 1.0), light$3.depthValues)',
  '!outParams\\.ambientOcclusionColor=ambientOcclusionColor;': 'outParams.ambientOcclusionColor=ambientOcclusionColor*sdfMaterial.z;',
}

const GLSL = {
  CUSTOM_FRAGMENT_DEFINITIONS: `varying vec2 sdfNdcV;
uniform highp usampler2D sdfG0;
uniform highp usampler2D sdfG1;
uniform highp usampler2D sdfE0;
uniform highp usampler2D sdfE1;
uniform highp usampler2D sdfG2;
uniform highp usampler2D sdfG3;
#ifdef SDF_TERMS
uniform sampler2D sdfTerms;
#endif
vec3 sdfPositionW;
vec3 sdfNormalW;
// every later use of the mesh's varyings reads the SDF's (a regex key would also rename their declarations)
#define vPositionW sdfPositionW
#define vNormalW sdfNormalW
vec3 sdfAlbedo;
vec3 sdfMaterial;
vec4 sdfShares;
float sdfLightShare;
float sdfThickness;
vec3 sdfAxis;
float sdfRound = 1.0;
// the slot and the shape's own up axis (src/sdf/program.js slotWithAxis)
float sdfSlotOf(float w) { return w - 64.0 * floor(w / 64.0); }
vec3 sdfAxisOf(float w) {
  float q = floor(w / 64.0);
  vec2 p = vec2(q - 512.0 * floor(q / 512.0), floor(q / 512.0)) / 511.0 * 2.0 - 1.0;
  vec3 a = vec3(p.x, 1.0 - abs(p.x) - abs(p.y), p.y);
  if (a.y < 0.0) a = vec3((1.0 - abs(p.y)) * (p.x >= 0.0 ? 1.0 : -1.0), a.y, (1.0 - abs(p.x)) * (p.y >= 0.0 ? 1.0 : -1.0));
  return normalize(a);
}
float sdfDepthMetric(vec4 p, vec2 d) {
#ifdef USE_REVERSE_DEPTHBUFFER
  return (-p.z + d.x) / d.y;
#else
  return (p.z + d.x) / d.y;
#endif
}
${GLSL_LIGHT_SPACE}
${GLSL_SHADE}
// a tangent frame round the shape's axis (see the WGSL's sdfFrame)
mat3 sdfFrame(vec3 n) {
  vec3 round = cross(sdfAxis, n);
  sdfRound = smoothstep(0.05, 0.25, length(round));
  vec3 t = normalize(length(round) < 1e-4 ? cross(sdfAxis.yzx, n) : round);
  return mat3(t, cross(n, t), n);
}
vec3 sdfUnpack8(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec3 sdfOctahedral(float v) {
  vec2 e = vec2(mod(v, 4096.0), floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}`,
  CUSTOM_FRAGMENT_MAIN_BEGIN: `ivec2 sdfPixel = ivec2((gl_FragCoord.xy - sdfOrigin) * sdfScale);
ivec2 sdfEdgePixel = ivec2((gl_FragCoord.xy - sdfOrigin) * sdfEdgeScale);
vec4 sdfA = uintBitsToFloat(texelFetch(sdfG0, sdfPixel, 0));
vec4 sdfB = uintBitsToFloat(texelFetch(sdfG1, sdfPixel, 0));
// the light pass's soft shadows and thickness, at the march's size, which an edge's pixel keeps too
sdfShares = uintBitsToFloat(texelFetch(sdfG2, sdfPixel, 0));
sdfThickness = uintBitsToFloat(texelFetch(sdfG3, sdfPixel, 0)).x / 1000.0;
// a pixel by an edge was marched at the view's own size
if (sdfEdged > 0.5) {
  vec4 sdfEdge = uintBitsToFloat(texelFetch(sdfE0, sdfEdgePixel, 0));
  if (sdfEdge.y >= 0.0) {
    sdfA = sdfEdge;
    sdfB = uintBitsToFloat(texelFetch(sdfE1, sdfEdgePixel, 0));
  }
}
if (sdfA.y < 0.5 || abs(sdfSlotOf(sdfB.z) - sdfSlot) > 0.5) discard;
sdfAxis = sdfAxisOf(sdfB.z);
vec4 sdfViewAt = sdfInvProjection * vec4(sdfNdcV, 0.0, 1.0);
sdfViewAt /= sdfViewAt.w;
vec3 sdfAt = sdfOrtho > 0.5 ? vec3(sdfViewAt.xy, sdfA.w) : vec3(sdfViewAt.xy / sdfViewAt.z * sdfA.w, sdfA.w);
sdfPositionW = (sdfInvView * vec4(sdfAt, 1.0)).xyz;
sdfNormalW = sdfOctahedral(sdfB.x);
sdfAlbedo = pow(sdfUnpack8(sdfA.x), vec3(2.2));
sdfMaterial = sdfUnpack8(sdfB.y);
vec4 sdfClip = viewProjection * vec4(sdfPositionW, 1.0);
gl_FragDepth = clamp(sdfClip.z / sdfClip.w * 0.5 + 0.5, 0.0, 1.0);`,
  CUSTOM_FRAGMENT_UPDATE_ALBEDO: 'surfaceAlbedo = sdfAlbedo;',
  CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness = vec2(sdfMaterial.x, sdfMaterial.y);',
  CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION: `#ifdef SDF_TERMS
finalDiffuse += texelFetch(sdfTerms, sdfPixel, 0).rgb * surfaceAlbedo;
#endif`,
  '!cotangent_frame\\(normalW,\\s*vPositionW,\\s*TBNUV,\\s*vec2\\(1\\.,\\s*1\\.\\)\\);': 'sdfFrame(normalW);',
  ...SHARES.glsl,
  '!float anisotropy=vAnisotropy\\.b;': 'float anisotropy=vAnisotropy.b*sdfRound;',
  '!float thickness=vThicknessParam\\.y;': 'float thickness=sdfThickness > 0.0 ? sdfThickness : vThicknessParam.y;',
  '!outParams\\.ambientOcclusionColor=ambientOcclusionColor;': 'outParams.ambientOcclusionColor=ambientOcclusionColor*sdfMaterial.z;',
}

// the quad covers the view whatever the camera: its corners are placed in clip space, and carry it as the camera's
// NDC, which Babylon's flip of a render target's y comes after
const VERTEX = {
  wgsl: {
    CUSTOM_VERTEX_DEFINITIONS: 'varying sdfNdc: vec2f;',
    CUSTOM_VERTEX_MAIN_END: 'vertexOutputs.position = vec4f(vertexInputs.position.xy, 0.5, 1.0);\nvertexOutputs.sdfNdc = vertexInputs.position.xy;',
  },
  glsl: {
    CUSTOM_VERTEX_DEFINITIONS: 'varying vec2 sdfNdcV;',
    CUSTOM_VERTEX_MAIN_END: 'gl_Position = vec4(position.xy, 0.5, 1.0);\nsdfNdcV = position.xy;',
  },
}

// the sun's contact-hardening shadow (src/sdf/babylon/softShadow.js) in place of Babylon's, on the SDF and on meshes
const withSoft = (code, language, call = SOFT_CALL) => ({ ...code, CUSTOM_FRAGMENT_DEFINITIONS: `${code.CUSTOM_FRAGMENT_DEFINITIONS}\n${SOFT[language]}`, ...call })
const bindSoft = (ubo, scene) => SOFT_SAMPLERS.forEach((name, i) => ubo.setTexture(name, softLevels(scene)[i]))
// on the SDF the call takes its light-space position and depth from the surface (WGSL's rewrite of the varyings misses
// the call as Babylon writes it; GLSL's are macros). Babylon fills each $n once, so the index is caught twice
const SURFACE_CALL = {
  '!\\bshadow\\s*=\\s*computeShadowWithPCSS(16|32|64)\\(\\s*(input|fragmentInputs)\\.vPositionFromLight(\\d+)\\s*,\\s*(input|fragmentInputs)\\.vDepthMetric((\\d+))':
    'shadow = sdfSoftShadow((uniforms.lightMatrix$3 * vec4f(sdfPositionW, 1.0)), sdfDepthMetric(uniforms.lightMatrix$5 * vec4f(sdfPositionW, 1.0), light$6.depthValues)',
}
const SURFACE_SOFT = { wgsl: withSoft(WGSL, 'wgsl', SURFACE_CALL), glsl: withSoft(GLSL, 'glsl') }

/** surface: the raymarcher's surface() (src/sdf/babylon/raymarch.js), read as each frame binds; terms(): the light terms'
 * texture, null while none adds light */
export class SdfSurfacePlugin extends MaterialPluginBase {
  constructor(material, surface, slot, terms = () => null) {
    super(material, 'SdfSurface', 300, { SDF_SURFACE: false, SDF_TERMS: false }, true, true)
    this.surface = surface
    this.slot = slot
    this.terms = terms
    this.termed = false
    // the environment's irradiance per pixel: the quad's vertices know nothing of the surface
    material.forceIrradianceInFragment = true
  }
  getClassName() {
    return 'SdfSurfacePlugin'
  }
  isCompatible() {
    return true
  }
  prepareDefines(defines) {
    defines.SDF_SURFACE = true
    defines.SDF_TERMS = this.termed
  }
  /** whether the light terms add to this material: a change compiles it again */
  setTermed(on) {
    if (on === this.termed) return
    this.termed = on
    this.markAllDefinesAsDirty()
  }
  getUniforms() {
    return {
      ubo: [
        { name: 'sdfInvView', size: 16, type: 'mat4' },
        { name: 'sdfInvProjection', size: 16, type: 'mat4' },
        { name: 'sdfScale', size: 2, type: 'vec2' },
        { name: 'sdfOrigin', size: 2, type: 'vec2' },
        { name: 'sdfEdgeScale', size: 2, type: 'vec2' },
        { name: 'sdfView', size: 2, type: 'vec2' },
        { name: 'sdfSlot', size: 1, type: 'float' },
        { name: 'sdfOrtho', size: 1, type: 'float' },
        { name: 'sdfEdged', size: 1, type: 'float' },
        { name: 'sdfLights', size: 4, type: 'vec4' },
      ],
      fragment: `uniform mat4 sdfInvView;
uniform mat4 sdfInvProjection;
uniform vec2 sdfScale;
uniform vec2 sdfOrigin;
uniform vec2 sdfEdgeScale;
uniform vec2 sdfView;
uniform float sdfSlot;
uniform float sdfOrtho;
uniform float sdfEdged;
uniform vec4 sdfLights;`,
    }
  }
  getSamplers(samplers) {
    samplers.push('sdfG0', 'sdfG1', 'sdfG2', 'sdfG3', 'sdfE0', 'sdfE1', 'sdfTerms', ...SOFT_SAMPLERS)
  }
  bindForSubMesh(ubo, scene, engine, subMesh) {
    const camera = scene.activeCamera
    const { march, shares, edges, scale, view, lights } = this.surface()
    ubo.updateMatrix('sdfInvView', Matrix.Invert(camera.getViewMatrix()))
    ubo.updateMatrix('sdfInvProjection', Matrix.Invert(camera.getProjectionMatrix()))
    const [origin, pixels] = marchMapping(engine, camera, view, scale)
    ubo.updateFloat2('sdfScale', ...pixels)
    ubo.updateFloat2('sdfOrigin', ...origin)
    // the edges are the view's size
    ubo.updateFloat2('sdfEdgeScale', ...marchMapping(engine, camera, view, [1, 1])[1])
    ubo.updateFloat2('sdfView', ...view)
    ubo.updateFloat('sdfSlot', this.slot)
    ubo.updateFloat('sdfOrtho', camera.mode === 1 ? 1 : 0)
    ubo.updateFloat('sdfEdged', edges ? 1 : 0)
    // which of the mesh's lights each channel of the march's shares is (src/sdf/babylon/raymarch.js secondary)
    const sources = subMesh.getMesh().lightSources
    const [a, b, c, d] = [0, 1, 2, 3].map((i) => (lights[i] ? sources.indexOf(lights[i]) : -1))
    ubo.updateFloat4('sdfLights', a, b, c, d)
    ubo.setTexture('sdfG0', asTexture(march[0]))
    ubo.setTexture('sdfG1', asTexture(march[1]))
    ubo.setTexture('sdfE0', asTexture((edges ?? march)[0]))
    ubo.setTexture('sdfE1', asTexture((edges ?? march)[1]))
    ubo.setTexture('sdfG2', asTexture((shares ?? march)[0]))
    ubo.setTexture('sdfG3', asTexture((shares ?? march)[1]))
    // (unread while no term adds light)
    ubo.setTexture('sdfTerms', asTexture(this.terms() ?? (shares ?? march)[0]))
    bindSoft(ubo, scene)
  }
  getCustomCode(shaderType, language) {
    const wgsl = language === 1
    if (shaderType === 'vertex') return VERTEX[wgsl ? 'wgsl' : 'glsl']
    return wgsl ? SURFACE_SOFT.wgsl : SURFACE_SOFT.glsl
  }
}

// the SDF's shadows on a Babylon mesh: each light's share where it shows (src/sdf/babylon/raymarch.js meshShadow)
let MESH_SOFT = null
const MESH = {
  wgsl: {
    CUSTOM_FRAGMENT_DEFINITIONS: `var sdfMeshShares: texture_2d<f32>;
var<private> sdfShares: vec4f = vec4f(1.0);
var<private> sdfLightShare: f32 = 1.0;
${WGSL_SHADE}`,
    CUSTOM_FRAGMENT_MAIN_BEGIN: `if (uniforms.sdfOn > 0.5) { sdfShares = textureLoad(sdfMeshShares, vec2i((fragmentInputs.position.xy - uniforms.sdfOrigin) * uniforms.sdfScale), 0); }`,
    ...SHARES.wgsl,
  },
  glsl: {
    CUSTOM_FRAGMENT_DEFINITIONS: `uniform highp usampler2D sdfMeshShares;
vec4 sdfShares = vec4(1.0);
float sdfLightShare = 1.0;
${GLSL_SHADE}`,
    CUSTOM_FRAGMENT_MAIN_BEGIN: `if (sdfOn > 0.5) sdfShares = uintBitsToFloat(texelFetch(sdfMeshShares, ivec2((gl_FragCoord.xy - sdfOrigin) * sdfScale), 0));`,
    ...SHARES.glsl,
  },
}

/** the SDF's soft shadows on a Babylon mesh that receives shadows, any material; surface: the raymarcher's surface() */
export class SdfShadowPlugin extends MaterialPluginBase {
  constructor(material, surface) {
    super(material, 'SdfShadow', 300, { SDF_SHADOW: false }, true, true)
    this.surface = surface
  }
  getClassName() {
    return 'SdfShadowPlugin'
  }
  isCompatible() {
    return true
  }
  prepareDefines(defines) {
    defines.SDF_SHADOW = true
  }
  getUniforms() {
    return {
      ubo: [
        { name: 'sdfScale', size: 2, type: 'vec2' },
        { name: 'sdfOrigin', size: 2, type: 'vec2' },
        { name: 'sdfOn', size: 1, type: 'float' },
        { name: 'sdfLights', size: 4, type: 'vec4' },
      ],
      fragment: `uniform vec2 sdfScale;
uniform vec2 sdfOrigin;
uniform float sdfOn;
uniform vec4 sdfLights;`,
    }
  }
  getSamplers(samplers) {
    samplers.push('sdfMeshShares', ...SOFT_SAMPLERS)
  }
  bindForSubMesh(ubo, scene, engine, subMesh) {
    const { march, shares, meshes, scale, view, lights } = this.surface()
    const [origin, pixels] = marchMapping(engine, scene.activeCamera, view, scale)
    ubo.updateFloat2('sdfScale', ...pixels)
    ubo.updateFloat2('sdfOrigin', ...origin)
    ubo.updateFloat('sdfOn', meshes ? 1 : 0)
    const sources = subMesh.getMesh().lightSources
    ubo.updateFloat4('sdfLights', ...[0, 1, 2, 3].map((i) => (lights[i] ? sources.indexOf(lights[i]) : -1)))
    // never unbound: the march's shares stand in until the meshes' are drawn
    ubo.setTexture('sdfMeshShares', asTexture(meshes ?? (shares ?? march)[0]))
    bindSoft(ubo, scene)
  }
  getCustomCode(shaderType, language) {
    if (shaderType !== 'fragment') return null
    MESH_SOFT ??= { wgsl: withSoft(MESH.wgsl, 'wgsl'), glsl: withSoft(MESH.glsl, 'glsl') }
    return MESH_SOFT[language === 1 ? 'wgsl' : 'glsl']
  }
}

// a material's colours as Babylon takes them: linear, from the sRGB the editor shows
const linear = ({ r, g, b }) => new Color3(r, g, b).toLinearSpace()
// a slot's fields onto a PBRMaterial, by Babylon's own names (src/sdf/material.js), its layers into their objects
function assign(target, fields) {
  for (const [key, value] of Object.entries(fields)) {
    if (value && typeof value === 'object' && 'r' in value) target[key] = linear(value)
    else if (value && typeof value === 'object' && 'x' in value) target[key] = new Vector2(value.x, value.y)
    else if (value && typeof value === 'object') assign(target[key], value)
    else target[key] = value
  }
}

/** a PBRMaterial as an SDF shape's material (src/sdf/material.js) says, for a Babylon mesh beside the SDF */
export function babylonMaterial(scene, name, material) {
  const m = materialOf(material)
  environmentBRDF(scene)
  const pbr = new PBRMaterial(name, scene)
  const { r, g, b, a, metallic, roughness, ...layers } = m
  Object.assign(pbr, { albedoColor: linear({ r, g, b }), alpha: a, metallic, roughness })
  assign(pbr, layers)
  return pbr
}

/** Babylon's materials for the raymarcher's SDF: a quad and a PBRMaterial for each of its program's slots, shown while
 * its surface is on (Rendered, lit by Babylon). Returns { materials(): each slot's PBRMaterial, dispose() } */
export function createSdfMaterials({ scene, raymarcher, settled = () => true }) {
  const quads = []
  const terms = createLightTermPass(scene)
  // the program's slots at the last sync
  let shown = 0
  const quad = (slot) => {
    const mesh = new Mesh(`sdfSurface${slot}`, scene)
    const data = new VertexData()
    data.positions = [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]
    data.normals = [0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1]
    data.indices = [0, 2, 1, 0, 3, 2]
    data.applyToMesh(mesh)
    Object.assign(mesh, { alwaysSelectAsActiveMesh: true, isPickable: false, doNotSerialize: true, receiveShadows: true, metadata: { sdfSurface: true } })
    environmentBRDF(scene)
    const material = new PBRMaterial(`sdfSurface${slot}`, scene)
    // the metallic workflow, its numbers the G-buffer's
    Object.assign(material, { metallic: 0, roughness: 0.5, backFaceCulling: false })
    const plugin = new SdfSurfacePlugin(material, raymarcher.surface, slot, terms.texture)
    mesh.material = material
    return { mesh, material, plugin, key: null }
  }
  const sync = () => {
    const { on, wanted, slots, march } = raymarcher.surface()
    shown = slots.length
    // every mesh that receives shadows takes the SDF's too
    if (wanted && march.length)
      for (const m of scene.meshes)
        if (m.receiveShadows && m.material && !m.metadata?.sdfSurface && !m.material.pluginManager?.getPlugin('SdfShadow')) new SdfShadowPlugin(m.material, raymarcher.surface)
    while (quads.length < slots.length) quads.push(quad(quads.length))
    const termed = on && terms.active() && !!terms.texture()
    quads.forEach((q, i) => {
      q.plugin.setTermed(termed)
      q.mesh.setEnabled(wanted && settled() && i < slots.length)
      // made while wanted, drawn once lit: until the light pass is ready the march shades the SDF itself
      q.mesh.isVisible = on
      const key = i < slots.length ? JSON.stringify(slots[i]) : null
      if (key && key !== q.key) {
        assign(q.material, slots[i])
        q.key = key
      }
    })
  }
  // before each camera's draw: views shade apart, one Rendered and another Solid
  const observer = scene.onBeforeCameraRenderObservable.add(sync)
  // the light terms over the camera's march, once its render targets are drawn and before its own draw
  const termsObserver = scene.onAfterRenderTargetsRenderObservable.add(() => {
    const surface = raymarcher.surface()
    if (!surface.on || !terms.active() || !surface.march.length) return
    terms.render(scene.activeCamera, surface)
    // the camera's own framebuffer and viewport back for its draw, as Babylon rebinds after its render targets
    scene._bindFrameBuffer(scene.activeCamera, false)
  })
  return {
    materials: () => quads.map((q) => q.material),
    // every slot's material made, so the SDF can hand its shading over
    // whichever view drew last (another may be Solid) left the quads enabled or not: only their materials count
    ready: () => shown > 0 && quads.slice(0, shown).every((q) => q.material.isReady(q.mesh)),
    dispose() {
      scene.onBeforeCameraRenderObservable.remove(observer)
      scene.onAfterRenderTargetsRenderObservable.remove(termsObserver)
      terms.dispose()
      for (const q of quads) q.mesh.dispose(false, true)
    },
  }
}
