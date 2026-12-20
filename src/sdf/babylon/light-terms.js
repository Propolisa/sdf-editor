// Light terms: light a script adds to the SDF's surfaces where Babylon's materials shade them (Rendered). A term is GLSL:
// `code` declares its uniforms and samplers and a function vec3 <name>(vec3 positionW, vec3 normalW) giving the light
// arriving at a surface point, which the surface's albedo colours (src/sdf/babylon/pbr.js adds it to the diffuse).
// Every term runs in one pass per view over the march's G-buffer, written in GLSL, which Babylon ports to WGSL on WebGPU.
// A term: { name, code, uniforms?: [names], samplers?: [names], bind?(effect) before each pass }.
import { EffectRenderer, EffectWrapper } from '@babylonjs/core/Materials/effectRenderer'
import { ShaderLanguage } from '@babylonjs/core/Materials/shaderLanguage'
import { Constants } from '@babylonjs/core/Engines/constants'
import { ThinTexture } from '@babylonjs/core/Materials/Textures/thinTexture'
import { Matrix } from '@babylonjs/core/Maths/math.vector'

const registries = new WeakMap()
const IDENTIFIER = /^[A-Za-z_]\w*$/

/** the scene's terms: { list, version, add(term) → remove } */
export function lightTermsOf(scene) {
  if (!registries.has(scene)) {
    const terms = {
      list: [],
      version: 0,
      add(term) {
        if (!IDENTIFIER.test(term.name ?? "")) throw new Error(`a light term needs a GLSL function name, not "${term.name}"`)
        terms.list = [...terms.list, term]
        terms.version++
        return () => {
          terms.list = terms.list.filter((t) => t !== term)
          terms.version++
        }
      },
    }
    registries.set(scene, terms)
  }
  return registries.get(scene)
}

const UNIFORMS = ["sdfInvView", "sdfInvProjection", "sdfSize", "sdfOrtho"]
const source = (list) => `precision highp float;
varying vec2 vUV;
#ifdef SDF_UINT
uniform highp usampler2D sdfG0;
uniform highp usampler2D sdfG1;
#define sdfFetch(t, p) uintBitsToFloat(texelFetch(t, p, 0))
#else
uniform highp sampler2D sdfG0;
uniform highp sampler2D sdfG1;
#define sdfFetch(t, p) texelFetch(t, p, 0)
#endif
uniform mat4 sdfInvView;
uniform mat4 sdfInvProjection;
uniform vec2 sdfSize;
uniform float sdfOrtho;
vec3 sdfOctahedral(float v) {
  vec2 e = vec2(mod(v, 4096.0), floor(v / 4096.0)) / 4095.0 * 2.0 - 1.0;
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}
${list.map((t) => t.code).join("\n")}
void main(void) {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 a = sdfFetch(sdfG0, p);
  if (a.y < 0.5) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec2 f = gl_FragCoord.xy / sdfSize;
  vec2 ndc = f * 2.0 - 1.0;
  vec4 v = sdfInvProjection * vec4(ndc, 0.0, 1.0);
  v /= v.w;
  vec3 at = sdfOrtho > 0.5 ? vec3(v.xy, a.w) : vec3(v.xy / v.z * a.w, a.w);
  vec3 positionW = (sdfInvView * vec4(at, 1.0)).xyz;
  vec3 normalW = sdfOctahedral(sdfFetch(sdfG1, p).x);
  vec3 light = vec3(0.0);
${list.map((t) => `  light += ${t.name}(positionW, normalW);`).join("\n")}
  gl_FragColor = vec4(light, 1.0);
}`

const thin = new WeakMap()
const asTexture = (internal) => thin.get(internal) ?? thin.set(internal, new ThinTexture(internal)).get(internal)

/** The terms' pass for the views: render(camera, surface) draws them over that view's march (surface: the raymarcher's
 * surface()); texture() is what it last drew, null before its first draw. A pass compiling for changed terms leaves the
 * last drawing in place. */
export function createLightTermPass(scene) {
  const engine = scene.getEngine()
  const terms = lightTermsOf(scene)
  const renderer = new EffectRenderer(engine)
  let wrapper = null
  let builtFor = -1
  let target = null
  const build = () => {
    wrapper?.dispose()
    builtFor = terms.version
    const list = terms.list
    wrapper = list.length
      ? new EffectWrapper({
          engine,
          name: "sdfLightTerms",
          fragmentShader: source(list),
          uniformNames: [...UNIFORMS, ...list.flatMap((t) => t.uniforms ?? [])],
          samplerNames: ["sdfG0", "sdfG1", ...list.flatMap((t) => t.samplers ?? [])],
          defines: engine.isWebGPU ? "" : "#define SDF_UINT",
          shaderLanguage: ShaderLanguage.GLSL,
        })
      : null
  }
  const sized = ({ width, height }) => {
    if (target?.width === width && target?.height === height) return target
    target?.dispose()
    return (target = engine.createRenderTargetTexture({ width, height }, { type: Constants.TEXTURETYPE_HALF_FLOAT, format: Constants.TEXTUREFORMAT_RGBA, generateMipMaps: false, generateDepthBuffer: false, samplingMode: Constants.TEXTURE_NEAREST_SAMPLINGMODE }))
  }
  return {
    active: () => terms.list.length > 0,
    render(camera, surface) {
      if (builtFor !== terms.version) build()
      const [g0, g1] = surface.march
      if (!wrapper?.isReady() || !g1) return
      const into = sized(g0)
      const effect = wrapper.effect
      const [w, h] = surface.view
      const [sx, sy] = surface.scale
      const apply = wrapper.onApplyObservable.addOnce(() => {
        effect.setTexture("sdfG0", asTexture(g0))
        effect.setTexture("sdfG1", asTexture(g1))
        effect.setMatrix("sdfInvView", Matrix.Invert(camera.getViewMatrix()))
        effect.setMatrix("sdfInvProjection", Matrix.Invert(camera.getProjectionMatrix()))
        effect.setFloat2("sdfSize", w * sx, h * sy)
        effect.setFloat("sdfOrtho", camera.mode === 1 ? 1 : 0)
        for (const t of terms.list) t.bind?.(effect)
      })
      try {
        renderer.render(wrapper, into)
      } finally {
        wrapper.onApplyObservable.remove(apply)
      }
    },
    texture: () => target?.texture ?? null,
    dispose() {
      wrapper?.dispose()
      target?.dispose()
      renderer.dispose()
    },
  }
}
