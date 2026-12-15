// An SDF scene drawn into a Babylon camera's view, on WebGPU (WGSL) or WebGL 2 (GLSL) alike.
// The march draws only when the camera, the scene or a setting changed, into one float texture per pixel:
// [lit colour packed in 24 bits, opacity, shape id, view depth]. A post-process on the camera then lays it over the
// meshes by depth with the selection outline and hover, from that one texture, so overlays always align with it.
// A scene's structure gets a shader of its own, compiled in the background while the interpreter draws.
import { EffectRenderer, EffectWrapper } from '@babylonjs/core/Materials/effectRenderer'
import { PostProcess } from '@babylonjs/core/PostProcesses/postProcess'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { ShaderLanguage } from '@babylonjs/core/Materials/shaderLanguage'
import { Constants } from '@babylonjs/core/Engines/constants'
import { Camera } from '@babylonjs/core/Cameras/camera'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import '@babylonjs/core/Shaders/postprocess.vertex'
import '@babylonjs/core/ShadersWGSL/postprocess.vertex'
import '@babylonjs/core/Rendering/depthRendererSceneComponent'
import { compile, image } from '../program.js'
import { interpreter, specialised } from '../shader.js'
import { OPS } from '../gen/table.js'
import { wgsl } from '../dialect/wgsl.js'
import { glsl } from '../dialect/glsl.js'
import { LIBRARY as libraryW } from '../gen/library.wgsl.js'
import { LIBRARY as libraryG } from '../gen/library.glsl.js'
import * as raymarchW from '../gen/raymarch.wgsl.js'
import * as raymarchG from '../gen/raymarch.glsl.js'

// copied where given to Babylon, which adds its own names to the list
const MARCH_UNIFORMS = ['camInverse', 'camPosition', 'camForward', 'camRight', 'camUp', 'ortho', 'orthoHalf', 'near', 'far', 'eps', 'pixel', 'steps', 'relax', 'aoSamples', 'light', 'bound']
// a program longer than this (in texels) stays with the interpreter: its own shader would take too long to make
const SPECIALISE_UP_TO = 2000
const COMPOSE_UNIFORMS = ['selected', 'hovered', 'outline']

const GLUE = {
  wgsl: {
    target: wgsl,
    library: libraryW,
    raymarch: raymarchW.CODE,
    march: (sdf) => `varying vUV: vec2f;
${MARCH_UNIFORMS.map((u) => `uniform ${u}: ${{ camInverse: 'mat4x4f', camPosition: 'vec3f', camForward: 'vec3f', camRight: 'vec3f', camUp: 'vec3f', light: 'vec3f', orthoHalf: 'vec2f', bound: 'vec4f' }[u] ?? 'f32'};`).join('\n')}
var sdfProgram: texture_2d<f32>;
${sdf}
${raymarchW.CODE}
// a pixel's cone along dir: [radius at the origin, growth per unit]. pixel is a pixel's width in ortho, else its
// angle at the view's centre, which narrows by cos² off axis
fn pixelCone(dir: vec3f) -> vec2f {
  let c = dot(dir, uniforms.camForward);
  return select(vec2f(0.0, 0.5 * uniforms.pixel * c * c), vec2f(0.5 * uniforms.pixel, 0.0), uniforms.ortho > 0.5);
}
fn packColour(c: vec3f) -> f32 {
  let b = floor(clamp(c, vec3f(0.0), vec3f(1.0)) * 255.0 + 0.5);
  return b.r + b.g * 256.0 + b.b * 65536.0;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let ns = input.vUV * 2.0 - 1.0;
  var origin = uniforms.camPosition;
  var dir = uniforms.camForward;
  if (uniforms.ortho > 0.5) {
    origin = origin + uniforms.camForward * uniforms.near + uniforms.camRight * (ns.x * uniforms.orthoHalf.x) + uniforms.camUp * (ns.y * uniforms.orthoHalf.y);
  } else {
    let a = uniforms.camInverse * vec4f(ns, -1.0, 1.0);
    let b = uniforms.camInverse * vec4f(ns, 1.0, 1.0);
    dir = normalize(b.xyz / b.w - a.xyz / a.w);
  }
  let span = clipped(origin, dir, uniforms.bound, uniforms.far);
  let cone = pixelCone(dir);
  var m = vec4f(0.0);
  if (span.x < span.y) { m = march(origin, dir, span.x, span.y, uniforms.eps, cone.x, cone.y, uniforms.steps, uniforms.relax); }
  var out: FragmentOutputs;
  if (m.y < 0.5) {
    out.color = vec4f(0.0, 0.0, 0.0, 3.0e38);
    return out;
  }
  let p = origin + dir * m.x;
  let s = sdfSurface(p);
  let n = normalAt(p, 0.001);
  var open = 1.0;
  if (uniforms.aoSamples > 0.5) { open = occlusion(p, n, uniforms.aoSamples, 0.1); }
  out.color = vec4f(packColour(lit(s.colour.rgb, n, dir, uniforms.light, open)), s.colour.a, s.id, m.x * dot(dir, uniforms.camForward));
  return out;
}`,
    compose: `varying vUV: vec2f;
uniform selected: f32;
uniform hovered: f32;
uniform outline: f32;
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
var sceneDepthSampler: sampler;
var sceneDepth: texture_2d<f32>;
var sdfMarch: texture_2d<f32>;
fn unpackColour(v: f32) -> vec3f {
  return vec3f(v % 256.0, floor(v / 256.0) % 256.0, floor(v / 65536.0)) / 255.0;
}
fn marchAt(px: vec2i) -> vec4f {
  let size = vec2i(textureDimensions(sdfMarch));
  return textureLoad(sdfMarch, clamp(px, vec2i(0), size - 1), 0);
}
// how much of the selected shape covers uv, filtered bilinearly from the march's texels: the outline's anti-aliasing
fn selectedAt(uv: vec2f) -> f32 {
  let f = uv * vec2f(textureDimensions(sdfMarch)) - 0.5;
  let base = vec2i(floor(f));
  let t = fract(f);
  let picked = vec4f(
    select(0.0, 1.0, marchAt(base).z == uniforms.selected),
    select(0.0, 1.0, marchAt(base + vec2i(1, 0)).z == uniforms.selected),
    select(0.0, 1.0, marchAt(base + vec2i(0, 1)).z == uniforms.selected),
    select(0.0, 1.0, marchAt(base + vec2i(1, 1)).z == uniforms.selected));
  return mix(mix(picked.x, picked.y, t.x), mix(picked.z, picked.w, t.x), t.y);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let px = vec2i(input.vUV * vec2f(textureDimensions(sdfMarch)));
  let m = marchAt(px);
  var colour = textureSample(textureSampler, textureSamplerSampler, input.vUV);
  let meshDepth = textureSample(sceneDepth, sceneDepthSampler, input.vUV).r;
  if (m.z > 0.5 && m.w < meshDepth) {
    colour = vec4f(mix(colour.rgb, unpackColour(m.x), m.y), 1.0);
    if (m.z == uniforms.hovered) {
      let grey = dot(colour.rgb, vec3f(0.299, 0.587, 0.114));
      colour = vec4f(mix(vec3f(grey), colour.rgb, 1.8) * 1.5, 1.0);
    }
  }
  let inside = selectedAt(input.vUV);
  if (inside > 0.0 && uniforms.selected > 0.5) {
    let texel = 1.0 / vec2f(textureDimensions(sdfMarch));
    var edge = 0.0;
    for (var i = 0; i < 8; i++) {
      let a = f32(i) * 0.785398;
      edge = edge + 0.25 * (1.0 - selectedAt(input.vUV + vec2f(cos(a), sin(a)) * uniforms.outline * texel));
    }
    colour = mix(colour, vec4f(1.0, 0.0, 0.0, 1.0), min(edge, 1.0) * inside);
  }
  var out: FragmentOutputs;
  out.color = colour;
  return out;
}`,
  },
  glsl: {
    target: glsl,
    library: libraryG,
    raymarch: raymarchG.CODE,
    march: (sdf) => `precision highp float;
precision highp int;
varying vec2 vUV;
${MARCH_UNIFORMS.map((u) => `uniform ${{ camInverse: 'mat4', camPosition: 'vec3', camForward: 'vec3', camRight: 'vec3', camUp: 'vec3', light: 'vec3', orthoHalf: 'vec2', bound: 'vec4' }[u] ?? 'float'} ${u};`).join('\n')}
${sdf}
${raymarchG.CODE}
float packColour(vec3 c) {
  vec3 b = floor(clamp(c, 0.0, 1.0) * 255.0 + 0.5);
  return b.r + b.g * 256.0 + b.b * 65536.0;
}
void main(void) {
  vec2 ns = vUV * 2.0 - 1.0;
  vec3 origin = camPosition;
  vec3 dir = camForward;
  if (ortho > 0.5) {
    origin += camForward * near + camRight * (ns.x * orthoHalf.x) + camUp * (ns.y * orthoHalf.y);
  } else {
    vec4 a = camInverse * vec4(ns, -1.0, 1.0);
    vec4 b = camInverse * vec4(ns, 1.0, 1.0);
    dir = normalize(b.xyz / b.w - a.xyz / a.w);
  }
  vec2 span = clipped(origin, dir, bound, far);
  float c = dot(dir, camForward);
  vec2 cone = ortho > 0.5 ? vec2(0.5 * pixel, 0.0) : vec2(0.0, 0.5 * pixel * c * c);
  vec4 m = span.x < span.y ? march(origin, dir, span.x, span.y, eps, cone.x, cone.y, steps, relax) : vec4(0.0);
  if (m.y < 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 3.0e38);
    return;
  }
  vec3 p = origin + dir * m.x;
  SdfSurface s = sdfSurface(p);
  vec3 n = normalAt(p, 0.001);
  float open = aoSamples > 0.5 ? occlusion(p, n, aoSamples, 0.1) : 1.0;
  gl_FragColor = vec4(packColour(lit(s.colour.rgb, n, dir, light, open)), s.colour.a, s.id, m.x * dot(dir, camForward));
}`,
    compose: `precision highp float;
precision highp int;
varying vec2 vUV;
uniform float selected;
uniform float hovered;
uniform float outline;
uniform sampler2D textureSampler;
uniform sampler2D sceneDepth;
uniform highp sampler2D sdfMarch;
vec3 unpackColour(float v) {
  return vec3(mod(v, 256.0), mod(floor(v / 256.0), 256.0), floor(v / 65536.0)) / 255.0;
}
vec4 marchAt(ivec2 px) {
  ivec2 size = textureSize(sdfMarch, 0);
  return texelFetch(sdfMarch, clamp(px, ivec2(0), size - 1), 0);
}
float selectedAt(vec2 uv) {
  vec2 f = uv * vec2(textureSize(sdfMarch, 0)) - 0.5;
  ivec2 base = ivec2(floor(f));
  vec2 t = fract(f);
  vec4 picked = vec4(
    marchAt(base).z == selected ? 1.0 : 0.0,
    marchAt(base + ivec2(1, 0)).z == selected ? 1.0 : 0.0,
    marchAt(base + ivec2(0, 1)).z == selected ? 1.0 : 0.0,
    marchAt(base + ivec2(1, 1)).z == selected ? 1.0 : 0.0);
  return mix(mix(picked.x, picked.y, t.x), mix(picked.z, picked.w, t.x), t.y);
}
void main(void) {
  ivec2 px = ivec2(vUV * vec2(textureSize(sdfMarch, 0)));
  vec4 m = marchAt(px);
  vec4 colour = texture2D(textureSampler, vUV);
  if (m.z > 0.5 && m.w < texture2D(sceneDepth, vUV).r) {
    colour = vec4(mix(colour.rgb, unpackColour(m.x), m.y), 1.0);
    if (m.z == hovered) {
      float grey = dot(colour.rgb, vec3(0.299, 0.587, 0.114));
      colour = vec4(mix(vec3(grey), colour.rgb, 1.8) * 1.5, 1.0);
    }
  }
  float inside = selectedAt(vUV);
  if (inside > 0.0 && selected > 0.5) {
    vec2 texel = 1.0 / vec2(textureSize(sdfMarch, 0));
    float edge = 0.0;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398;
      edge += 0.25 * (1.0 - selectedAt(vUV + vec2(cos(a), sin(a)) * outline * texel));
    }
    colour = mix(colour, vec4(1.0, 0.0, 0.0, 1.0), min(edge, 1.0) * inside);
  }
  gl_FragColor = colour;
}`,
  },
}

/**
 * scene: the Babylon scene; camera: its camera; settings (read each frame): { epsilon, adaptive_epsilon, max_steps,
 * max_dist, relax, ao_samples, selected, resolution_multiplier }; light: a direction.
 * Returns { setTree(tree), march(force), setEnabled(on), hovered(), drawing(), dispose() }:
 * setTree takes the scene tree ({ op, args, material, modifiers, children, id }) after any edit.
 */
export function createRaymarcher({ scene, camera, settings, light = new Vector3(0, 1, 0) }) {
  const engine = scene.getEngine()
  const glue = GLUE[engine.isWebGPU ? 'wgsl' : 'glsl']
  const shaderLanguage = engine.isWebGPU ? ShaderLanguage.WGSL : ShaderLanguage.GLSL
  const renderer = new EffectRenderer(engine)
  const wrapper = (sdf) => {
    const w = new EffectWrapper({ engine, name: 'sdfMarch', fragmentShader: glue.march(sdf), useShaderStore: false, uniformNames: [...MARCH_UNIFORMS], samplerNames: ['sdfProgram'], shaderLanguage })
    w.onApplyObservable.add(() => apply(w.effect))
    return w
  }
  const usable = (w) => !!w?.effect.isReady()

  // every op's interpreter, ready for any structure until its own shader is made
  const general = wrapper(interpreter(glue.target, glue.library, new Set(Object.keys(OPS))))
  let own = null
  let structure = ''
  let program = null
  let programTexture = null
  let target = null
  let marches = 0
  let drawn = ''
  let hovered = 0

  const depth = scene.enableDepthRenderer(camera, false, true, undefined, true)

  function setTree(tree) {
    program = compile(tree)
    const { width, height, data } = image(program)
    if (!programTexture || programTexture.height !== height) {
      programTexture?.dispose()
      programTexture = engine.createRawTexture(data, width, height, Constants.TEXTUREFORMAT_RGBA, false, false, Constants.TEXTURE_NEAREST_SAMPLINGMODE, null, Constants.TEXTURETYPE_FLOAT)
    } else engine.updateRawTexture(programTexture, data, Constants.TEXTUREFORMAT_RGBA, false, null, Constants.TEXTURETYPE_FLOAT)
    if (program.structure !== structure) {
      structure = program.structure
      own?.dispose()
      own = program.length <= SPECIALISE_UP_TO ? wrapper(specialised(glue.target, glue.library, program)) : null
    }
    drawn = ''
  }

  const size = () => ({ width: engine.getRenderWidth(), height: engine.getRenderHeight() })
  function ensureTarget() {
    const { width, height } = size()
    if (target && target.width === width && target.height === height) return
    target?.dispose()
    target = engine.createRenderTargetTexture({ width, height }, { type: Constants.TEXTURETYPE_FLOAT, format: Constants.TEXTUREFORMAT_RGBA, samplingMode: Constants.TEXTURE_NEAREST_SAMPLINGMODE, generateDepthBuffer: false, generateMipMaps: false })
    drawn = ''
  }

  // what the march's picture depends on: when it is unchanged, the last picture stands
  const state = () => {
    const s = settings()
    return [camera.getViewMatrix().asArray().join(), camera.getProjectionMatrix().asArray().join(), s.epsilon, s.adaptive_epsilon, s.max_steps, s.max_dist, s.relax, s.ao_samples, light.asArray().join(), (usable(own) ? 'own' : 'general'), size().width, size().height].join('|')
  }

  function apply(e) {
    const s = settings()
    const world = camera.getWorldMatrix()
    e.setMatrix('camInverse', camera.getTransformationMatrix().clone().invert())
    e.setVector3('camPosition', camera.globalPosition)
    e.setVector3('camForward', Vector3.TransformNormal(Vector3.Forward(), world).normalize())
    e.setVector3('camRight', Vector3.TransformNormal(Vector3.Right(), world).normalize())
    e.setVector3('camUp', Vector3.TransformNormal(Vector3.Up(), world).normalize())
    e.setFloat('ortho', camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? 1 : 0)
    e.setFloat2('orthoHalf', ((camera.orthoRight ?? 0) - (camera.orthoLeft ?? 0)) / 2, ((camera.orthoTop ?? 0) - (camera.orthoBottom ?? 0)) / 2)
    e.setFloat('near', camera.minZ)
    e.setFloat('far', s.max_dist)
    e.setFloat('eps', s.epsilon)
    const view = camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? (camera.orthoTop ?? 0) - (camera.orthoBottom ?? 0) : 2 * Math.tan(camera.fov / 2)
    e.setFloat('pixel', s.adaptive_epsilon ? view / size().height : 0)
    e.setFloat('steps', s.max_steps)
    e.setFloat('relax', s.relax ?? 1)
    e.setFloat('aoSamples', s.ao_samples ?? 16)
    e.setVector3('light', light)
    const b = program.bound
    e.setFloat4('bound', ...(b ? [b[0], b[1], b[2], b[3] + s.epsilon] : [0, 0, 0, 3e38]))
    e._bindTexture('sdfProgram', programTexture)
  }

  /** draws the march if what it shows changed (or always, given force) */
  function march(force = false) {
    if (!program) return
    ensureTarget()
    const key = state()
    if (key === drawn && !force) return
    const w = usable(own) ? own : usable(general) ? general : null
    if (!w) return
    renderer.render(w, target)
    drawn = key
    marches++
  }

  const store = engine.isWebGPU ? ShaderStore.ShadersStoreWGSL : ShaderStore.ShadersStore
  store.sdfComposeFragmentShader = glue.compose
  const compose = new PostProcess('sdfCompose', 'sdfCompose', {
    uniforms: [...COMPOSE_UNIFORMS],
    samplers: ['sceneDepth', 'sdfMarch'],
    size: 1,
    camera,
    engine,
    shaderLanguage,
  })
  compose.onApplyObservable.add((e) => {
    e.setFloat('selected', settings().selected ?? 0)
    e.setFloat('hovered', hovered)
    e.setFloat('outline', (settings().outline ?? 4) / (settings().resolution_multiplier ?? 1))
    e.setTexture('sceneDepth', depth.getDepthMap())
    e._bindTexture('sdfMarch', target?.texture)
  })

  let enabled = true
  const beforeRender = scene.onBeforeRenderObservable.add(() => enabled && march())

  // the shape under the pointer, read from the march's picture
  let reading = false
  async function pick() {
    if (reading || !target) return
    reading = true
    const { width, height } = size()
    // the pointer is in CSS pixels, the target in render pixels (fewer under hardware scaling)
    const scale = 1 / engine.getHardwareScalingLevel()
    const x = Math.min(width - 1, Math.max(0, Math.floor(scene.pointerX * scale)))
    const y = Math.min(height - 1, Math.max(0, Math.floor(height - 1 - scene.pointerY * scale)))
    try {
      const texel = await engine._readTexturePixels(target.texture, 1, 1, -1, 0, null, true, false, x, y)
      hovered = new Float32Array(texel.buffer, texel.byteOffset, 4)[2]
    } finally {
      reading = false
    }
  }
  const pointer = scene.onPointerObservable.add(() => pick())

  return {
    setTree,
    march,
    /** shows or hides the SDF (the meshes alone) */
    setEnabled(on) {
      if (on === enabled) return
      enabled = on
      if (on) camera.attachPostProcess(compose)
      else camera.detachPostProcess(compose)
    },
    hovered: () => hovered,
    /** which shader draws: 'own' once the structure's shader is ready, else 'general' */
    drawing: () => (usable(own) ? 'own' : usable(general) ? 'general' : 'none'),
    /** marches drawn so far, the program's size, which shader draws, and each pass's GPU time where measured (ns) */
    stats: () => ({
      marches,
      texels: program?.length ?? 0,
      shader: usable(own) ? 'own' : usable(general) ? 'interpreter' : 'compiling',
      size: size(),
      gpu: {
        march: target?.gpuTimeInFrame?.counter.current,
        depth: depth.getDepthMap().renderTarget?.gpuTimeInFrame?.counter.current,
      },
    }),
    program: () => program,
    dispose() {
      scene.onBeforeRenderObservable.remove(beforeRender)
      scene.onPointerObservable.remove(pointer)
      compose.dispose(camera)
      general.dispose()
      own?.dispose()
      target?.dispose()
      programTexture?.dispose()
    },
  }
}
