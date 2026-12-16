// The PBR Gallery: Babylon's materials on Babylon's own primitives and on their SDF twins, side by side. Each pedestal
// holds a pair, the Babylon mesh on the left and the SDF shape on the right, alike in size, turn and material, so they
// should look alike; the materials are those Babylon's PBR guide shows off. Made by script whenever it is opened.

const TAU = Math.PI * 2
const srgb = (hex) => ({ r: parseInt(hex.slice(1, 3), 16) / 255, g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255 })

const MATERIALS = {
  gold: { ...srgb('#ffc76b'), metallic: 1, roughness: 0.16 },
  brushed: { ...srgb('#d2d4d8'), metallic: 1, roughness: 0.32, anisotropy: { isEnabled: true, intensity: 0.9 } },
  paint: { ...srgb('#b0101a'), metallic: 0.25, roughness: 0.42, clearCoat: { isEnabled: true, intensity: 1, roughness: 0.03 } },
  velvet: { ...srgb('#3d0b55'), roughness: 0.92, sheen: { isEnabled: true, intensity: 1, color: srgb('#ff8fd0'), roughness: 0.35 } },
  soap: { ...srgb('#101114'), metallic: 1, roughness: 0.1, iridescence: { isEnabled: true, intensity: 1, indexOfRefraction: 1.3, minimumThickness: 100, maximumThickness: 600 } },
  jade: { ...srgb('#3f9e6a'), roughness: 0.28, subSurface: { isTranslucencyEnabled: true, translucencyIntensity: 1, tintColor: srgb('#6fe0a0') } },
  glass: { ...srgb('#f4f8ff'), roughness: 0.03, subSurface: { isRefractionEnabled: true, refractionIntensity: 1, indexOfRefraction: 1.5, tintColor: srgb('#d8ecff') } },
  clay: { ...srgb('#c4673f'), roughness: 0.86 },
}
const STONE = { ...srgb('#ddd6cc'), roughness: 0.62 }
const FLOOR = { ...srgb('#1d1e22'), roughness: 0.28 }

// each primitive as Babylon builds it and as the SDF draws it, about its centre
const SHAPES = {
  sphere: { mesh: { kind: 'sphere', options: { diameter: 0.74, segments: 64 } }, sdf: [{ op: 'sdSphere', args: { r: 0.37 } }], half: 0.37 },
  torus: { mesh: { kind: 'torus', options: { diameter: 0.6, thickness: 0.22, tessellation: 96 } }, sdf: [{ op: 'sdTorus', args: { R: 0.3, r: 0.11 } }], half: 0.41, upright: true },
  capsule: { mesh: { kind: 'capsule', options: { height: 0.84, radius: 0.22, tessellation: 48, capSubdivisions: 16 } }, sdf: [{ op: 'sdVerticalCapsule', args: { h: 0.4, r: 0.22 } }, [0, -0.2, 0]], half: 0.42 },
  box: { mesh: { kind: 'box', options: { size: 0.58 } }, sdf: [{ op: 'sdBox', args: { b: [0.29, 0.29, 0.29] } }], half: 0.29, turn: 0.6 },
  cylinder: { mesh: { kind: 'cylinder', options: { height: 0.7, diameter: 0.6, tessellation: 96 } }, sdf: [{ op: 'sdCylinder', args: { a: [0, -0.35, 0], b: [0, 0.35, 0], r: 0.3 } }], half: 0.35 },
}

const STATIONS = [
  ['sphere', 'gold'],
  ['torus', 'brushed'],
  ['capsule', 'paint'],
  ['sphere', 'velvet'],
  ['torus', 'soap'],
  ['box', 'jade'],
  ['sphere', 'glass'],
  ['cylinder', 'clay'],
]
// the pedestals on an arc bowed toward the view, the second row behind the first
const PEDESTAL = { r: 1.0, h: 0.5 }
const station = (i) => {
  const row = i < 4 ? 0 : 1
  const k = (i % 4) - 1.5
  const a = k * 0.32 + (row ? 0.16 : 0)
  const radius = 9 + row * 3
  return [Math.sin(a) * radius, 0, row * 2.8 - (1 - Math.cos(a)) * radius, -a]
}

const node = (op, args, modifiers, material, children) => ({ op, args, modifiers, material, ...(children ? { children } : {}) })
const moved = (t, turn = 0, upright = false) => [
  { op: 'opTranslate', args: { t } },
  ...(turn ? [{ op: 'opRotateY', args: { a: turn } }] : []),
  ...(upright ? [{ op: 'opRotateX', args: { a: TAU / 4 } }] : []),
]

export const gallery = () => {
  const children = [node('sdPlane', { n: [0, 1, 0], h: 0 }, [], FLOOR)]
  const meshes = []
  STATIONS.forEach(([shape, material], i) => {
    const [x, , z, facing] = station(i)
    const s = SHAPES[shape]
    children.push(node('sdCylinder', { a: [0, 0, 0], b: [0, PEDESTAL.h, 0], r: PEDESTAL.r }, moved([x, 0, z]), STONE))
    const y = PEDESTAL.h + s.half
    // the pair across the pedestal, square to the view
    const side = [Math.cos(facing) * 0.46, 0, -Math.sin(facing) * 0.46]
    const turn = facing + (s.turn ?? 0)
    const [sdf, offset = [0, 0, 0]] = s.sdf
    children.push(node(sdf.op, sdf.args, moved([x + side[0] + offset[0], y + offset[1], z + side[2] + offset[2]], turn, s.upright), MATERIALS[material]))
    meshes.push({ ...s.mesh, position: [x - side[0], y, z - side[2]], rotation: [s.upright ? TAU / 4 : 0, turn, 0], material: MATERIALS[material] })
  })
  return {
    ...node('opUnion', {}, [], {}, children),
    meshes,
    world: {
      sky: { kind: 'sky', zenith: srgb('#2d4f86'), horizon: srgb('#f2c49a'), ground: srgb('#4a3a33') },
      sun: { elevation: 22, azimuth: 235, colour: srgb('#ffd9ad'), strength: 3, size: 2, visible: true },
      ambient: 0.9,
      fog: { colour: srgb('#f2c49a'), density: 0.004 },
    },
  }
}
