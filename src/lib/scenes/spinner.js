// Spinner: a scene with a script (src/lib/scripts). The script turns a shape over the floor each frame, offers a sidebar
// panel (Spinner tab) whose enum swaps the shape's subtree and whose slider sets its speed, and turns the shape by hand
// when a drag starts on it, consuming that drag so the view neither orbits nor selects.

const SPINNER = `// Spinner: turns the node named Shape; its kind and speed are in the sidebar's Spinner tab.
export default (ctx) => {
  const { z } = ctx
  const TAU = Math.PI * 2
  const SHAPES = {
    SPHERE: { op: 'sdSphere', args: { r: 0.7 } },
    BOX: { op: 'sdBox', args: { b: [0.55, 0.55, 0.55] } },
    TORUS: { op: 'sdTorus', args: { R: 0.6, r: 0.22 } },
  }
  const shapeOf = (kind) => ({
    ...SHAPES[kind],
    name: 'Shape',
    material: { r: 0.93, g: 0.5, b: 0.2, metallic: 0, roughness: 0.35 },
    modifiers: [{ op: 'opTranslate', args: { t: [0, 1.1, 0] } }, { op: 'opRotateY', args: { a: 0 } }, { op: 'opRotateX', args: { a: 0.5 } }],
  })

  const props = ctx.properties(z.object({
    shape: z.enum(['SPHERE', 'BOX', 'TORUS']).default('BOX').meta({
      description: 'What turns over the floor',
      names: { SPHERE: 'Sphere', BOX: 'Cube', TORUS: 'Torus' },
      descriptions: { SPHERE: 'A ball', BOX: 'A cube on its corner', TORUS: 'A ring' },
      icons: { SPHERE: 'sdSphere', BOX: 'sdBox', TORUS: 'sdTorus' },
    }),
    speed: z.number().min(-10).max(10).default(0.25).meta({ soft_min: -2, soft_max: 2, description: 'Turns a second' }),
    spinning: z.boolean().default(true).meta({ description: 'Turn on its own' }),
  }), { update: (values, key) => key === 'shape' && ctx.replace('Shape', shapeOf(values.shape)) })

  ctx.ui.definePanel({
    bl_idname: 'VIEW3D_PT_spinner', bl_space_type: 'VIEW_3D', bl_region_type: 'UI', bl_category: 'Spinner', bl_label: 'Spinner',
    draw: (layout) => {
      layout.prop(props, 'shape')
      layout.prop(props, 'speed')
      layout.prop(props, 'spinning')
      layout.label('Drag the shape to turn it by hand')
    },
  })

  const turn = (by) => {
    const spin = ctx.node('Shape')?.modifiers.find((m) => m.op === 'opRotateY')
    if (spin) spin.args.a = (spin.args.a + by) % TAU
  }
  ctx.on('beforeFrame', (dt) => props.values.spinning && turn(dt * props.values.speed * TAU))

  let dragging = null
  ctx.on('pointerdown', (e) => {
    if (e.button !== 0 || e.view.raymarcher.hovered() !== ctx.node('Shape')?.id) return
    dragging = e.x
    e.consume()
  })
  ctx.on('pointermove', (e) => {
    if (dragging === null) return
    turn(((e.x - dragging) / e.width) * TAU)
    dragging = e.x
  })
  ctx.on('pointerup', () => (dragging = null))
}
`

export const spinner = () => ({
  op: 'opUnion',
  args: {},
  name: 'Spinner',
  material: {},
  modifiers: [],
  view: { alpha: -Math.PI / 2 + 0.6, beta: 1.15, radius: 6, target: [0, 0.8, 0] },
  children: [
    { op: 'sdPlane', name: 'Floor', args: { n: [0, 1, 0], h: 0 }, material: { r: 0.25, g: 0.26, b: 0.29, metallic: 0, roughness: 0.6 }, modifiers: [], children: [] },
    {
      op: 'sdBox',
      name: 'Shape',
      args: { b: [0.55, 0.55, 0.55] },
      material: { r: 0.93, g: 0.5, b: 0.2, metallic: 0, roughness: 0.35 },
      modifiers: [{ op: 'opTranslate', args: { t: [0, 1.1, 0] } }, { op: 'opRotateY', args: { a: 0 } }, { op: 'opRotateX', args: { a: 0.5 } }],
      children: [],
    },
  ],
  scripts: [{ name: 'Spinner', source: SPINNER }],
})
