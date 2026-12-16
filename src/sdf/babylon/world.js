// The scene's World as Babylon's own lighting, so Babylon's materials (on meshes and on the SDF, src/sdf/babylon/pbr.js)
// see what the World says: the sun a directional light, the sky an environment for image-based light (its irradiance
// from spherical harmonics, its reflections prefiltered by roughness), ambient the environment's intensity, and fog.
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight'
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator'
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent'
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
  // its shadow map's depth runs from far up the light: the SDF floor may lie beyond the meshes it frames
  Object.assign(sun, { shadowMinZ: 1, shadowMaxZ: 400 })
  // the scene's meshes (src/sdf/babylon/meshes.js) shadow everything by the sun's shadow map, made while there are any;
  // the SDF shadows itself and them by its own rays
  let shadows = null
  const casters = () => {
    // made with the meshes, before any material compiles: one made later compiles each again (a disabled mesh casts nothing)
    const cast = scene.meshes.filter((m) => m.metadata?.sdfScene)
    if (cast.length && !shadows) {
      shadows = new ShadowGenerator(2048, sun)
      // the bias is a share of the depth's 399 m: about 1 cm, so a mesh standing on a surface still shadows it (only
      // meshes write the map, so the SDF never shadows itself by it; normalBias keeps a mesh from doing so)
      Object.assign(shadows, { usePercentageCloserFiltering: true, filteringQuality: ShadowGenerator.QUALITY_MEDIUM, bias: 0.000025, normalBias: 0.01 })
    }
    if (!cast.length && shadows) shadows = void shadows.dispose()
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
      shadows?.dispose()
      sun.dispose()
      environment?.dispose()
    },
  }
}
