// Pool: WebGL Water's pool as SDF nodes, Enclosure and Agitator, whose water, caustics and look come from the scene's
// script (./pool/pool.script.js), loaded with the original's textures when the template opens (poolScripts).
const RIM = 2 / 12
const WALL = 0.06
const WHITE = { r: 1, g: 1, b: 1, metallic: 0, roughness: 1 }
const GREY = { r: 0.5, g: 0.5, b: 0.5, metallic: 0, roughness: 1 }
const box = (b, t) => ({ op: 'sdBox', args: { b }, material: WHITE, modifiers: [{ op: 'opTranslate', args: { t } }], children: [] })

export const pool = () => ({
  op: 'opUnion',
  args: {},
  name: 'Pool',
  material: {},
  modifiers: [],
  // the original's view: 4 from (0, -0.5, 0), 25 degrees above, 45 degrees across
  view: { alpha: 1.213, beta: 1.134, radius: 4, target: [0, -0.5, 0] },
  world: { sky: { kind: 'solid', zenith: { r: 0, g: 0, b: 0 }, horizon: { r: 0, g: 0, b: 0 }, ground: { r: 0, g: 0, b: 0 } }, sun: { strength: 0 }, ambient: 0 },
  children: [
    {
      op: 'opSubtract',
      name: 'Enclosure',
      args: {},
      material: WHITE,
      modifiers: [],
      children: [box([1 + WALL, (RIM + 1 + WALL) / 2, 1 + WALL], [0, (RIM - 1 - WALL) / 2, 0]), box([1, 1, 1], [0, 0, 0])],
    },
    {
      op: 'opUnion',
      name: 'Agitator',
      args: {},
      material: GREY,
      modifiers: [{ op: 'opTranslate', args: { t: [-0.4, -0.75, -0.2] } }],
      children: [{ op: 'sdSphere', args: { r: 0.25 }, material: GREY, modifiers: [], children: [] }],
    },
  ],
})

export const poolScripts = async () => (await import('./pool/scripts.js')).scripts
