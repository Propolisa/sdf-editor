// B_LIB: the Babylon things a scene's tree holds beside its SDF shapes, shaped as SD_LIB: categories of ops, each with
// its title, typed args and defaults, and getInstance() for the node Add makes. A light's args and defaults are read
// from a Babylon instance of its class. create() makes the object under the root src/lib/babylon-nodes.js places.
import { Color3, DirectionalLight, EngineStore, MeshBuilder, PointLight, SceneLoader, SpotLight, Vector3 } from '@babylonjs/core'
import '@babylonjs/loaders/glTF'

// an arg's type as SD_LIB's from a Babylon value: a string, a colour or vector (vec3f), else a number
const typeOf = (v) => (typeof v === 'string' ? 'string' : v instanceof Color3 || v instanceof Vector3 ? 'vec3f' : 'f32')
const plain = (v) => (v?.asArray ? v.asArray() : v)
const babylon = (v, was) => (Array.isArray(v) ? (was instanceof Color3 ? Color3.FromArray(v) : Vector3.FromArray(v)) : v)

// a light: the named properties of one made on first use, so the types and defaults are Babylon's
function light(title, Class, keys, ...made) {
  let probed = null
  const probe = () => {
    if (probed) return probed
    const one = new Class('probe', ...made.map((m) => m()), EngineStore.LastCreatedScene)
    probed = { args: Object.fromEntries(keys.map((k) => [k, typeOf(one[k])])), defaults: Object.fromEntries(keys.map((k) => [k, plain(one[k])])) }
    one.dispose()
    return probed
  }
  return {
    title,
    get args() { return probe().args },
    get defaults() { return probe().defaults },
    create: (scene, args, root) => Object.assign(new Class(root.name, ...made.map((m) => m()), scene), { parent: root }),
    update: (one, args) => Object.entries(args).forEach(([k, v]) => (one[k] = babylon(v, one[k]))),
  }
}

// a mesh: a MeshBuilder's options, at Babylon's defaults
const mesh = (title, build, defaults) => ({
  title,
  // coloured as an SDF shape is (its Material tab)
  material: { r: 0.8, g: 0.8, b: 0.8, a: 1 },
  args: Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, typeOf(v)])),
  defaults,
  create: (scene, args, root) => Object.assign(MeshBuilder[build](root.name, { ...args }, scene), { parent: root }),
})

const B_LIB = {
  IMPORTS: {
    bjsGltf: {
      title: 'glTF model',
      args: { url: 'string' },
      defaults: { url: '' },
      create(scene, { url }, root) {
        if (!url) return null
        // a dropped file's data URL names no extension
        const data = url.startsWith('data:')
        SceneLoader.ImportMeshAsync('', data ? '' : url, data ? url : '', scene, null, data ? (url.includes('gltf+json') ? '.gltf' : '.glb') : undefined).then(({ meshes }) =>
          meshes.filter((m) => !m.parent).forEach((m) => (root.isDisposed() ? m.dispose() : (m.parent = root))),
        )
        return null
      },
    },
  },
  MESHES: {
    bjsBox: mesh('Box', 'CreateBox', { size: 1 }),
    bjsSphere: mesh('Sphere', 'CreateSphere', { diameter: 1, segments: 32 }),
    bjsCylinder: mesh('Cylinder', 'CreateCylinder', { height: 2, diameter: 1, tessellation: 24 }),
    bjsGround: mesh('Ground', 'CreateGround', { width: 1, height: 1 }),
  },
  LIGHTS: {
    bjsPointLight: light('Point light', PointLight, ['intensity', 'range', 'diffuse', 'specular'], () => Vector3.Zero()),
    bjsSpotLight: light('Spot light', SpotLight, ['intensity', 'range', 'angle', 'exponent', 'diffuse'], () => Vector3.Zero(), () => Vector3.Down(), () => Math.PI / 3, () => 2),
    bjsSunLight: light('Directional light', DirectionalLight, ['intensity', 'diffuse', 'specular'], () => Vector3.Down()),
  },
}

// every op by name, with its category and getInstance, as SD_LIB's
export const B_OPS = {}
for (const [category, ops] of Object.entries(B_LIB))
  for (const [fn_name, def] of Object.entries(ops))
    B_OPS[fn_name] = Object.assign(def, { fn_name, category, getInstance: () => ({ op: fn_name, args: structuredClone(def.defaults), material: { ...def.material }, modifiers: [] }) })

export const isBabylonOp = (op) => op in B_OPS
export default B_LIB
