// A shape's material: Babylon's PBRMaterial (metallic and roughness) with its property names, so a material moves
// between the SDF and Babylon as it is. Colour and opacity stay flat (r, g, b, a) as before. The schema is the source of
// truth: materialOf fills what a material leaves out with Babylon's defaults, so an old colour-only material loads as a
// plain dielectric.
import { repair, rgb } from './schema.js'

const unit = (d) => ({ default: d, min: 0, max: 1 })
const white = { default: rgb(1, 1, 1) }

export const MATERIAL_SCHEMA = {
  r: unit(1),
  g: unit(1),
  b: unit(1),
  a: unit(1),
  metallic: unit(0),
  roughness: unit(0.5),
  emissiveColor: { default: rgb(0, 0, 0) },
  emissiveIntensity: { default: 1, min: 0, max: 100 },
  clearCoat: {
    isEnabled: { default: false },
    intensity: unit(1),
    roughness: unit(0),
    indexOfRefraction: { default: 1.5, min: 1, max: 3 },
    isTintEnabled: { default: false },
    tintColor: white,
    tintThickness: { default: 1, min: 0, max: 10 },
  },
  sheen: {
    isEnabled: { default: false },
    intensity: unit(1),
    color: white,
    roughness: unit(0.5),
  },
  anisotropy: {
    isEnabled: { default: false },
    intensity: unit(1),
    direction: { default: { x: 1, y: 0 } },
  },
  iridescence: {
    isEnabled: { default: false },
    intensity: unit(1),
    indexOfRefraction: { default: 1.3, min: 1, max: 3 },
    minimumThickness: { default: 100, min: 0, max: 2000 },
    maximumThickness: { default: 400, min: 0, max: 2000 },
  },
  subSurface: {
    isRefractionEnabled: { default: false },
    refractionIntensity: unit(1),
    indexOfRefraction: { default: 1.5, min: 1, max: 3 },
    isTranslucencyEnabled: { default: false },
    translucencyIntensity: unit(1),
    tintColor: white,
    tintColorAtDistance: { default: 1, min: 0.001, max: 100 },
    minimumThickness: { default: 0, min: 0, max: 10 },
    maximumThickness: { default: 1, min: 0, max: 10 },
  },
}

/** a material with every field there and in range */
export const materialOf = (material) => repair(MATERIAL_SCHEMA, material)

// what a shape's texels carry, blended where shapes blend; the rest is its slot's, shared by every shape that has it
const PER_SHAPE = new Set(['r', 'g', 'b', 'a', 'metallic', 'roughness'])

const shared = (material) => Object.fromEntries(Object.entries(materialOf(material)).filter(([k]) => !PER_SHAPE.has(k)))
// most shapes have only per-shape values: their slot is the default's, found without a repair
const plain = (material) => !material || Object.keys(material).every((k) => PER_SHAPE.has(k))
const DEFAULT_SLOT = JSON.stringify(shared({}))

/** what makes a material's slot: all it has beyond the per-shape values, as a key */
export const slotOf = (material) => (plain(material) ? DEFAULT_SLOT : JSON.stringify(shared(material)))

const unitOr = (v, d) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : d)
/** a shape's own values, as its texels carry them: [r, g, b, a, metallic, roughness] */
export const shapeValues = (m = {}) => [unitOr(m.r, 1), unitOr(m.g, 1), unitOr(m.b, 1), unitOr(m.a, 1), unitOr(m.metallic, 0), unitOr(m.roughness, 0.5)]
