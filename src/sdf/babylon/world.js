// The scene's World as Babylon's own lighting, so Babylon's materials (on meshes and on the SDF, src/sdf/babylon/pbr.js)
// see what the World says: the sun a directional light, the sky an environment for image-based light (its irradiance
// from spherical harmonics, its reflections prefiltered by roughness), ambient the environment's intensity, and fog.
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight'
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator'
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent'
import { createSoftShadow } from './softShadow.js'
import { RawCubeTexture } from '@babylonjs/core/Materials/Textures/rawCubeTexture'
import { HDRFiltering } from '@babylonjs/core/Materials/Textures/Filtering/hdrFiltering'
import { CubeMapToSphericalPolynomialTools } from '@babylonjs/core/Misc/HighDynamicRange/cubemapToSphericalPolynomial'
import { Constants } from '@babylonjs/core/Engines/constants'
import { Scene } from '@babylonjs/core/scene'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { skyColour, worldUniforms } from '../world.js'

// texels a side of the environment's faces: the sky is smooth
const SIZE = 64
// each face's normal and the directions its file's x and y run, as Babylon reads a cube
const FACES = [
  [[1, 0, 0], [0, 0, -1], [0, -1, 0]],
  [[-1, 0, 0], [0, 0, 1], [0, -1, 0]],
  [[0, 1, 0], [1, 0, 0], [0, 0, 1]],
  [[0, -1, 0], [1, 0, 0], [0, 0, -1]],
  [[0, 0, 1], [1, 0, 0], [0, -1, 0]],
  [[0, 0, -1], [-1, 0, 0], [0, -1, 0]],
]

// the sky as six faces of linear light, without the sun's disc (the sun is its own light)
function skyFaces(u) {
  return FACES.map(([n, x, y]) => {
    const face = new Float32Array(SIZE * SIZE * 4)
    for (let j = 0; j < SIZE; j++)
      for (let i = 0; i < SIZE; i++) {
        const [a, b] = [((i + 0.5) / SIZE) * 2 - 1, ((j + 0.5) / SIZE) * 2 - 1]
        const d = [0, 1, 2].map((k) => n[k] + x[k] * a + y[k] * b)
        const l = Math.hypot(...d)
        face.set([...skyColour(u, d.map((v) => v / l), { disc: false }), 1], 4 * (j * SIZE + i))
      }
    return face
  })
}

/** Babylon's lights and environment following world(), in every shading mode (the World is the Babylon scene's
 * lighting); settled() once they are in place, so materials made then compile once, not again for each light, fog and
 * sky that arrives */
export function createBabylonWorld({ scene, world }) {
  const engine = scene.getEngine()
  const sun = new DirectionalLight('sdfWorldSun', new Vector3(0, -1, 0), scene)
  // its penumbra on the SDF (src/sdf/babylon/raymarch.js secondary): a directional light's radius is the tangent of its
  // angular radius
  sun.radius = 0.125
  // the scene's meshes (src/sdf/babylon/meshes.js) shadow everything by the sun's shadow map, made while there are any;
  // the SDF shadows itself and them by its own rays
  let shadows = null
  let soft = null
  let fitting = null
  // the map's depth runs from just before the casters to one of its widths beyond them, where the sun's disc has worn
  // most shadows away (the SDF floor may lie further). The penumbra (src/sdf/babylon/softShadow.js) is the depth below
  // the caster, as a share of that range, times the ratio: the sun's radius times the range over the map's width. The
  // bias is about 1 cm of the range, so a mesh standing on a surface still shadows it (only meshes write the map, so the
  // SDF never shadows itself by it; normalBias keeps a mesh from doing so)
  const fit = () => {
    const d = sun.direction.normalizeToNew()
    const x = Vector3.Cross(Math.abs(d.y) > 0.999 ? Vector3.Forward() : Vector3.Up(), d).normalize()
    const y = Vector3.Cross(d, x)
    const low = [Infinity, Infinity, Infinity]
    const high = [-Infinity, -Infinity, -Infinity]
    for (const mesh of shadows.getShadowMap().renderList) {
      if (!mesh.isEnabled()) continue
      for (const c of mesh.getBoundingInfo().boundingBox.vectorsWorld) {
        const v = c.subtract(sun.position)
        ;[Vector3.Dot(v, x), Vector3.Dot(v, y), Vector3.Dot(v, d)].forEach((t, i) => {
          low[i] = Math.min(low[i], t)
          high[i] = Math.max(high[i], t)
        })
      }
    }
    if (low[2] === Infinity) return
    const width = Math.max(high[0] - low[0], high[1] - low[1], 0.01) * (1 + 2 * sun.shadowOrthoScale)
    const near = Math.max(low[2] - 0.5, 0.1)
    const far = high[2] + width
    if (sun.shadowMinZ !== near || sun.shadowMaxZ !== far) Object.assign(sun, { shadowMinZ: near, shadowMaxZ: far })
    shadows.contactHardeningLightSizeUVRatio = (sun.radius * (far - near)) / width
    shadows.bias = 0.01 / (far - near)
  }
  const casters = () => {
    // made with the meshes, before any material compiles: one made later compiles each again (a disabled mesh casts nothing)
    const cast = scene.meshes.filter((m) => m.metadata?.sdfScene)
    if (cast.length && !shadows) {
      shadows = new ShadowGenerator(2048, sun)
      // Babylon's contact hardening binds the map's depths as well as its comparisons; the lookup is our own
      Object.assign(shadows, { useContactHardeningShadow: true, normalBias: 0.01 })
      soft = createSoftShadow(scene, shadows)
      fitting = scene.onBeforeRenderObservable.add(fit)
    }
    if (!cast.length && shadows) {
      scene.onBeforeRenderObservable.remove(fitting)
      soft.dispose()
      shadows = void shadows.dispose()
    }
    if (shadows) shadows.getShadowMap().renderList = cast
  }
  let shown = null
  let environment = null
  let pending = 0
  const apply = (w) => {
    const u = worldUniforms(w)
    sun.direction = new Vector3(...u.sunDirection).negate()
    sun.position = sun.direction.scale(-200)
    sun.diffuse = new Color3(...u.sunColour)
    sun.specular = sun.diffuse
    sun.intensity = 1
    scene.environmentIntensity = u.ambient
    scene.fogMode = u.fogDensity > 0 ? Scene.FOGMODE_EXP : Scene.FOGMODE_NONE
    scene.fogDensity = u.fogDensity
    scene.fogColor = new Color3(...u.fogColour)
    const faces = skyFaces(u)
    const cube = new RawCubeTexture(scene, faces, SIZE, Constants.TEXTUREFORMAT_RGBA, Constants.TEXTURETYPE_FLOAT, true, false, Constants.TEXTURE_TRILINEAR_SAMPLINGMODE)
    // linear light: the filter reads it as it is
    cube.gammaSpace = false
    const [right, left, up, down, front, back] = faces
    cube.sphericalPolynomial = CubeMapToSphericalPolynomialTools.ConvertCubeMapToSphericalPolynomial({ size: SIZE, right, left, up, down, front, back, format: Constants.TEXTUREFORMAT_RGBA, type: Constants.TEXTURETYPE_FLOAT, gammaSpace: false })
    // the newest sky wins: one still filtering is dropped when it ends
    const mine = ++pending
    new HDRFiltering(engine).prefilter(cube).then(() => {
      if (mine !== pending) return cube.dispose()
      environment?.dispose()
      environment = cube
      scene.environmentTexture = cube
    })
  }
  const observer = scene.onBeforeRenderObservable.add(() => {
    casters()
    const key = JSON.stringify(world())
    if (key === shown) return
    shown = key
    apply(world())
  })
  return {
    sun,
    settled: () => !!environment && scene.environmentTexture === environment,
    dispose() {
      scene.onBeforeRenderObservable.remove(observer)
      scene.onBeforeRenderObservable.remove(fitting)
      soft?.dispose()
      shadows?.dispose()
      sun.dispose()
      environment?.dispose()
    },
  }
}
