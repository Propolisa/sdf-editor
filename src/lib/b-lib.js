// B_LIB: the Babylon things a scene's tree holds beside its SDF shapes, shaped as SD_LIB: categories of ops, each with
// its title, typed args and defaults, and getInstance() for the node Add makes. A light's args and defaults are read
// from a Babylon instance of its class. create() makes the object under the root src/lib/babylon-nodes.js places.
import { Color3, DirectionalLight, EngineStore, Mesh, MeshBuilder, PointLight, SceneLoader, SpotLight, TransformNode, Vector3 } from '@babylonjs/core'
import '@babylonjs/loaders/glTF'
import { assetUrl } from './assets.js'

// an arg's type as SD_LIB's from a Babylon value: a string, a colour or vector (vec3f), else a number
const typeOf = (v) => (typeof v === 'string' ? 'string' : v instanceof Color3 || v instanceof Vector3 ? 'vec3f' : 'f32')
const plain = (v) => (v?.asArray ? v.asArray() : v)
const babylon = (v, was) => (Array.isArray(v) ? (was instanceof Color3 ? Color3.FromArray(v) : Vector3.FromArray(v)) : v)

// a circle of radius r in the xy plane, or the xz plane (flat), as a closed line
const ring = (r, flat = false, n = 32) =>
  Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * 2 * Math.PI, c = r * Math.cos(a), s = r * Math.sin(a); return flat ? new Vector3(c, 0, s) : new Vector3(c, s, 0) })
const lines = (scene, name, parent, ...paths) => Object.assign(MeshBuilder.CreateLineSystem(name, { lines: paths }, scene), { parent, isPickable: false })

// a light drawn as in Blender's viewport: an icon facing the view at a fixed size on screen (its outer and inner ring,
// a sun's rays), its type's shape (a sun's direction, a spot's cone) and a dashed line down to the floor. The lines'
// colour and the floor line's end are kept by src/lib/babylon-nodes.js. A light shines down its node's -Y.
function lightGizmo(scene, type, args, root) {
  const icon = Object.assign(new TransformNode(root.name + '_icon', scene), { parent: root, billboardMode: TransformNode.BILLBOARDMODE_ALL })
  icon.metadata = { screen: 11 }
  const rays = type === 'sun' ? Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * Math.PI, d = new Vector3(Math.cos(a), Math.sin(a), 0); return [d.scale(1.6), d.scale(2.2)] }) : []
  lines(scene, root.name + '_iconLines', icon, ring(1), ring(0.62), ...rays)
  // its target for a click and for box select: the icon's disc, never drawn
  Object.assign(MeshBuilder.CreateDisc(root.name + '_hit', { radius: 1.2, tessellation: 12, sideOrientation: Mesh.DOUBLESIDE }, scene), { parent: icon, isVisible: false })
  const down = new Vector3(0, -1, 0)
  if (type === 'sun') lines(scene, root.name + '_shape', root, [Vector3.Zero(), down.scale(1.5)])
  if (type === 'spot') {
    const r = Math.tan(args.angle / 2), base = ring(r, true).map((p) => p.add(down))
    lines(scene, root.name + '_shape', root, base, ...[0, 8, 16, 24].map((i) => [Vector3.Zero(), base[i]]))
  }
  if (type !== 'sun') lines(scene, root.name + '_ground', root, [Vector3.Zero(), down]).metadata = { ground: true }
}

// a light: the named properties of one made on first use, so the types and defaults are Babylon's
function light(title, Class, kind, keys, ...made) {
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
    create(scene, args, root) {
      const one = Object.assign(new Class(root.name, ...made.map((m) => m()), scene), { parent: root })
      Object.entries(args).forEach(([k, v]) => (one[k] = babylon(v, one[k])))
      lightGizmo(scene, kind, args, root)
      return one
    },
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
        // an asset's object URL names no extension: its name does
        const kind = url.match(/^asset:.*(\.gltf|\.glb)$/)?.[1]
        const at = assetUrl(url)
        if (!at) return null
        SceneLoader.ImportMeshAsync('', kind ? '' : at, kind ? at : '', scene, null, kind).then(({ meshes }) =>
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
    bjsPointLight: light('Point light', PointLight, 'point', ['intensity', 'range', 'diffuse', 'specular'], () => Vector3.Zero()),
    bjsSpotLight: light('Spot light', SpotLight, 'spot', ['intensity', 'range', 'angle', 'exponent', 'diffuse'], () => Vector3.Zero(), () => Vector3.Down(), () => Math.PI / 3, () => 2),
    bjsSunLight: light('Directional light', DirectionalLight, 'sun', ['intensity', 'diffuse', 'specular'], () => Vector3.Down()),
  },
}

// every op by name, with its category and getInstance, as SD_LIB's
export const B_OPS = {}
for (const [category, ops] of Object.entries(B_LIB))
  for (const [fn_name, def] of Object.entries(ops))
    B_OPS[fn_name] = Object.assign(def, { fn_name, category, getInstance: () => ({ op: fn_name, args: structuredClone(def.defaults), material: { ...def.material }, modifiers: [] }) })

export const isBabylonOp = (op) => op in B_OPS
export default B_LIB
