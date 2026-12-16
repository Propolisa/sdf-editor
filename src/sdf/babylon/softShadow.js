// Contact-hardening shadows from the sun's shadow map, as the SDF's rays give them (src/sdf/babylon/raymarch.js
// secondary): sharp where a caster meets the surface, wider with the depth between them by the sun's size. The nearest
// caster above a point is the least depth around it in a pyramid of the map, each texel the least of 8 by 8 below it,
// so a few reads find it however small, unless the map holds one right there; the penumbra is then filtered by hardware
// comparisons on a spiral. Its radius is half the depth difference times the sun's radius, so the whole penumbra is as
// wide as the SDF's, which spreads only outward
import { EffectRenderer, EffectWrapper } from '@babylonjs/core/Materials/effectRenderer'
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture'
import { ThinTexture } from '@babylonjs/core/Materials/Textures/thinTexture'
import { ShaderLanguage } from '@babylonjs/core/Materials/shaderLanguage'
import { Constants } from '@babylonjs/core/Engines/constants'

const STEP = 8
const NEAR = 256
const FAR = 32
const TAPS = 12

const LEAST = {
  wgsl: `varying vUV: vec2f;
uniform size: f32;
var sdfDepth: texture_2d<f32>;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let at = vec2i(fragmentInputs.position.xy) * ${STEP};
  var least = 1e30;
  for (var y = 0; y < ${STEP}; y++) {
    for (var x = 0; x < ${STEP}; x++) {
      least = min(least, textureLoad(sdfDepth, at + vec2i(x, y), 0).r);
    }
  }
  var out: FragmentOutputs;
  out.color = vec4f(least, 0.0, 0.0, 1.0);
  return out;
}`,
  glsl: `precision highp float;
varying vec2 vUV;
uniform float size;
uniform highp sampler2D sdfDepth;
void main(void) {
  ivec2 at = ivec2(gl_FragCoord.xy) * ${STEP};
  float least = 1e30;
  for (int y = 0; y < ${STEP}; y++) {
    for (int x = 0; x < ${STEP}; x++) {
      least = min(least, texelFetch(sdfDepth, at + ivec2(x, y), 0).r);
    }
  }
  gl_FragColor = vec4(least, 0.0, 0.0, 1.0);
}`,
}

// what a material's fragment declares, and the call to Babylon's PCSS it takes the place of: the ratio is the sun's
// radius times the map's depth over its width (src/sdf/babylon/world.js), so a depth difference times it is the
// penumbra's radius in the map's UV
export const SOFT_SAMPLERS = ['sdfLeastNear', 'sdfLeastFar']
export const SOFT_CALL = { '!\\bshadow\\s*=\\s*computeShadowWithPCSS(16|32|64)\\(': 'shadow = sdfSoftShadow(' }
export const SOFT = {
  wgsl: `var sdfLeastNear: texture_2d<f32>;
var sdfLeastFar: texture_2d<f32>;
// the least depth in the box of the pyramid's texels around uv that reach holds, at most 4 by 4 of them
fn sdfNearestCaster(uv: vec2f, reach: f32) -> f32 {
  let near = reach * ${NEAR}.0 <= 1.5;
  let size = select(${FAR}.0, ${NEAR}.0, near);
  let low = vec2i(floor(uv * size - min(reach * size, 1.5)));
  var least = 2.0;
  for (var y = 0; y < 4; y++) {
    for (var x = 0; x < 4; x++) {
      let t = clamp(low + vec2i(x, y), vec2i(0), vec2i(i32(size) - 1));
      if (near) { least = min(least, textureLoad(sdfLeastNear, t, 0).r); }
      else { least = min(least, textureLoad(sdfLeastFar, t, 0).r); }
    }
  }
  return least;
}
fn sdfSoftShadow(p: vec4f, depth: f32, depthTexture: texture_2d<f32>, depthSampler: sampler, shadowTexture: texture_depth_2d, shadowSampler: sampler_comparison, inverse: f32, lightSizeUV: f32, darkness: f32, falloff: f32) -> f32 {
  if (depth > 1.0 || depth < 0.0) { return 1.0; }
  let clip = p.xyz / p.w;
  let uv = 0.5 * clip.xy + vec2f(0.5);
#ifdef IS_NDC_HALF_ZRANGE
  let z = clip.z;
#else
  let z = 0.5 * clip.z + 0.5;
#endif
  let ratio = lightSizeUV * inverse;
  let direct = textureLoad(depthTexture, vec2i(uv / inverse), 0).r;
  let caster = select(sdfNearestCaster(uv, depth * ratio), direct, direct < depth);
  if (caster >= depth) { return 1.0; }
  let radius = max(0.5 * (depth - caster) * ratio, 1.5 * inverse);
  let turn = 6.2831853 * fract(52.9829189 * fract(dot(fragmentInputs.position.xy, vec2f(0.06711056, 0.00583715))));
  var lit = 0.0;
  for (var i = 0; i < ${TAPS}; i++) {
    let a = f32(i) * 2.3999632 + turn;
    let at = uv + sqrt((f32(i) + 0.5) / ${TAPS}.0) * radius * vec2f(cos(a), sin(a));
    lit += textureSampleCompareLevel(shadowTexture, shadowSampler, at, z);
  }
  let shade = mix(darkness, 1.0, lit / ${TAPS}.0);
  return mix(shade, 1.0, smoothstep(1.0 - falloff, 1.00000012, clamp(dot(clip.xy, clip.xy), 0.0, 1.0)));
}`,
  glsl: `uniform highp sampler2D sdfLeastNear;
uniform highp sampler2D sdfLeastFar;
float sdfNearestCaster(vec2 uv, float reach) {
  bool near = reach * ${NEAR}.0 <= 1.5;
  float size = near ? ${NEAR}.0 : ${FAR}.0;
  ivec2 low = ivec2(floor(uv * size - min(reach * size, 1.5)));
  float least = 2.0;
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
      ivec2 t = clamp(low + ivec2(x, y), ivec2(0), ivec2(int(size) - 1));
      least = min(least, near ? texelFetch(sdfLeastNear, t, 0).r : texelFetch(sdfLeastFar, t, 0).r);
    }
  }
  return least;
}
float sdfSoftShadow(vec4 p, float depth, sampler2D depthSampler, highp sampler2DShadow shadowSampler, float inverse, float lightSizeUV, float darkness, float falloff) {
  if (depth > 1.0 || depth < 0.0) return 1.0;
  vec3 clip = p.xyz / p.w;
  vec2 uv = 0.5 * clip.xy + vec2(0.5);
#ifdef IS_NDC_HALF_ZRANGE
  float z = clip.z;
#else
  float z = 0.5 * clip.z + 0.5;
#endif
  float ratio = lightSizeUV * inverse;
  float direct = texelFetch(depthSampler, ivec2(uv / inverse), 0).r;
  float caster = direct < depth ? direct : sdfNearestCaster(uv, depth * ratio);
  if (caster >= depth) return 1.0;
  float radius = max(0.5 * (depth - caster) * ratio, 1.5 * inverse);
  float turn = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float lit = 0.0;
  for (int i = 0; i < ${TAPS}; i++) {
    float a = float(i) * 2.3999632 + turn;
    vec2 at = uv + sqrt((float(i) + 0.5) / ${TAPS}.0) * radius * vec2(cos(a), sin(a));
    lit += texture(shadowSampler, vec3(at, z));
  }
  float shade = mix(darkness, 1.0, lit / ${TAPS}.0);
  return mix(shade, 1.0, smoothstep(1.0 - falloff, 1.00000012, clamp(dot(clip.xy, clip.xy), 0.0, 1.0)));
}`,
}

const pyramids = new WeakMap()

/** the pyramid's two levels a material binds for the scene, or a texel that holds no caster */
export function softLevels(scene) {
  const made = pyramids.get(scene)
  if (made) return made.levels
  const none = RawTexture.CreateRTexture(new Float32Array([2]), 1, 1, scene, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, Constants.TEXTURETYPE_FLOAT)
  pyramids.set(scene, { levels: [none, none], none })
  return pyramids.get(scene).levels
}

/** made with the sun's ShadowGenerator: rebuilds the pyramid each time its map is drawn */
export function createSoftShadow(scene, generator) {
  const engine = scene.getEngine()
  const shaderLanguage = engine.isWebGPU ? ShaderLanguage.WGSL : ShaderLanguage.GLSL
  const renderer = new EffectRenderer(engine)
  const least = new EffectWrapper({ engine, name: 'sdfLeastDepth', fragmentShader: LEAST[engine.isWebGPU ? 'wgsl' : 'glsl'], useShaderStore: false, uniformNames: ['size'], samplerNames: ['sdfDepth'], shaderLanguage })
  const target = (size) =>
    engine.createRenderTargetTexture(size, { type: Constants.TEXTURETYPE_FLOAT, format: Constants.TEXTUREFORMAT_R, samplingMode: Constants.TEXTURE_NEAREST_SAMPLINGMODE, generateDepthBuffer: false, generateMipMaps: false })
  const near = target(NEAR)
  const far = target(FAR)
  const levels = [near, far].map((t) => new ThinTexture(t.texture))
  softLevels(scene)
  const entry = pyramids.get(scene)
  let source = null
  let size = 0
  least.onApplyObservable.add(() => {
    least.effect.setTexture('sdfDepth', source)
    least.effect.setFloat('size', size)
  })
  const map = generator.getShadowMap()
  const build = () => {
    // until the first is built, materials see no caster
    if (!least.effect.isReady()) return
    ;[[map, near, NEAR], [levels[0], far, FAR]].forEach(([from, into, s]) => {
      source = from
      size = s
      renderer.render(least, into)
    })
    entry.levels = levels
  }
  const observer = map.onAfterRenderObservable.add(build)
  return {
    dispose() {
      map.onAfterRenderObservable.remove(observer)
      entry.levels = [entry.none, entry.none]
      least.dispose()
      renderer.dispose()
      near.dispose()
      far.dispose()
    },
  }
}
