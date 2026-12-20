import { Color3, MeshBuilder, Scene, ShaderLanguage, ShaderMaterial, ShaderStore, Vector3 } from '@babylonjs/core'
import { watch } from 'vue'
import { DISPLAY_MODES } from './enums'

// lines every unit and stronger every ten, on a plane's local xz; written for both backends so WebGPU needs no
// GLSL translation (Babylon's GridMaterial is GLSL alone, converted by glslang on the main thread)
const GRID = {
  GLSL: {
    vertex: `precision highp float;
attribute vec3 position;
uniform mat4 world;
uniform mat4 viewProjection;
varying vec2 vPlane;
void main(void) {
  vPlane = position.xz;
  gl_Position = viewProjection * world * vec4(position, 1.0);
}`,
    fragment: `precision highp float;
uniform vec3 mainColor;
uniform vec3 lineColor;
uniform float opacity;
varying vec2 vPlane;
float lines(vec2 p) {
  vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
  return 1.0 - min(min(g.x, g.y), 1.0);
}
void main(void) {
  float grid = max(lines(vPlane * 0.1), lines(vPlane) * 0.33);
  gl_FragColor = vec4(mix(mainColor, lineColor, grid), opacity * mix(0.15, 1.0, grid));
}`,
  },
  WGSL: {
    vertex: `attribute position: vec3f;
uniform world: mat4x4f;
uniform viewProjection: mat4x4f;
varying vPlane: vec2f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vPlane = vertexInputs.position.xz;
  vertexOutputs.position = uniforms.viewProjection * uniforms.world * vec4f(vertexInputs.position, 1.0);
}`,
    fragment: `uniform mainColor: vec3f;
uniform lineColor: vec3f;
uniform opacity: f32;
varying vPlane: vec2f;
fn lines(p: vec2f) -> f32 {
  let g = abs(fract(p - 0.5) - 0.5) / fwidth(p);
  return 1.0 - min(min(g.x, g.y), 1.0);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let grid = max(lines(fragmentInputs.vPlane * 0.1), lines(fragmentInputs.vPlane) * 0.33);
  fragmentOutputs.color = vec4f(mix(uniforms.mainColor, uniforms.lineColor, grid), uniforms.opacity * mix(0.15, 1.0, grid));
}`,
  },
}

function gridMaterial(name, scene) {
  const webgpu = scene.getEngine().isWebGPU
  const code = GRID[webgpu ? 'WGSL' : 'GLSL']
  const store = webgpu ? ShaderStore.ShadersStoreWGSL : ShaderStore.ShadersStore
  store.editorGridVertexShader = code.vertex
  store.editorGridFragmentShader = code.fragment
  const material = new ShaderMaterial(name, scene, 'editorGrid', {
    attributes: ['position'],
    uniforms: ['world', 'viewProjection', 'mainColor', 'lineColor', 'opacity'],
    needAlphaBlending: true,
    shaderLanguage: webgpu ? ShaderLanguage.WGSL : ShaderLanguage.GLSL,
  })
  material.backFaceCulling = false
  material.setColor3('mainColor', new Color3(0.18, 0.18, 0.27))
  material.setColor3('lineColor', new Color3(0.3, 0.3, 0.3))
  return material
}

export function setupSceneGrid(scene, { global_settings }) {
  // the grid reaches the views' clip end (view-settings.js), fading out on the way
  const gridSize = 20000
  scene.fogMode = Scene.FOGMODE_LINEAR
  scene.fogStart = 20.0
  scene.fogEnd = gridSize

  const baseOpacity = 0.25

  // Define your 6 plane‐normals (+Y only once)
  const planeDefs = [
    { name: 'grid_Y+', normal: new Vector3(0, 1, 0), rotation: Vector3.Zero() },
    { name: 'grid_Y-', normal: new Vector3(0, -1, 0), rotation: new Vector3(Math.PI, 0, 0) },
    { name: 'grid_X+', normal: new Vector3(1, 0, 0), rotation: new Vector3(0, 0, -Math.PI / 2) },
    { name: 'grid_X-', normal: new Vector3(-1, 0, 0), rotation: new Vector3(0, 0, Math.PI / 2) },
    { name: 'grid_Z+', normal: new Vector3(0, 0, 1), rotation: new Vector3(Math.PI / 2, 0, 0) },
    { name: 'grid_Z-', normal: new Vector3(0, 0, -1), rotation: new Vector3(-Math.PI / 2, 0, 0) },
  ]

  // Create grids
  const grids = planeDefs.map((def) => {
    const mesh = MeshBuilder.CreateGround(def.name, { width: gridSize, height: gridSize }, scene)
    mesh.rotation = def.rotation
    mesh.position = Vector3.Zero()

    const mat = gridMaterial(def.name + 'Mat', scene)
    mat.setFloat('opacity', baseOpacity)

    mesh.material = mat
    return { normal: def.normal, mesh, material: mat }
  })

  // Define & create axes
  const axisDefs = [
    {
      name: 'axisX',
      points: [new Vector3(-gridSize / 2, 0, 0), new Vector3(gridSize / 2, 0, 0)],
      color: new Color3(1, 0, 0),
      dir: new Vector3(1, 0, 0),
    },
    {
      name: 'axisY',
      points: [new Vector3(0, -gridSize / 2, 0), new Vector3(0, gridSize / 2, 0)],
      color: new Color3(0, 1, 0),
      dir: new Vector3(0, 1, 0),
    },
    {
      name: 'axisZ',
      points: [new Vector3(0, 0, -gridSize / 2), new Vector3(0, 0, gridSize / 2)],
      color: new Color3(0, 0, 1),
      dir: new Vector3(0, 0, 1),
    },
  ]

  const axes = axisDefs.map((def) => {
    const lines = MeshBuilder.CreateLines(
      def.name,
      { useVertexAlpha: true, points: def.points },
      scene,
    )
    lines.color = def.color
    lines.alpha = baseOpacity
    return { dir: def.dir, mesh: lines }
  })

  // Helper to toggle visibility
  function toggleAll(show) {
    grids.forEach(({ mesh }) => mesh.setEnabled(show))
    axes.forEach(({ mesh }) => mesh.setEnabled(show))
  }

  // the SDF's view draws its own grid, by depth with the SDF
  const shown = () => global_settings.display.overlays !== false && global_settings.display.show_world_grid && global_settings.display.mode === DISPLAY_MODES.poly
  watch(shown, toggleAll, { immediate: true })

  // Fade logic per frame
  scene.onBeforeRenderObservable.add(() => {
    if (!shown()) {
      return
    }

    const forward = camera.getTarget().subtract(camera.position).normalize()
    const thresholdDot = 0.99
    const exponent = 2

    // Fade grids
    grids.forEach(({ normal, material }) => {
      const d = Math.abs(Vector3.Dot(forward, normal))
      const t = (d - thresholdDot) / (1 - thresholdDot)
      const m = Math.max(0, Math.min(1, t))
      material.setFloat('opacity', baseOpacity * Math.pow(m, exponent))
    })

    // Fade axes when edge‐on
    const thresholdPerp = 0.4
    axes.forEach(({ dir, mesh }) => {
      const d = Math.abs(Vector3.Dot(forward, dir))
      const dPerp = 1 - d
      const t = (dPerp - thresholdPerp) / (1 - thresholdPerp)
      const m = Math.max(0, Math.min(1, t))
      mesh.alpha = 0.5 * Math.pow(m, exponent)
    })
  })
}
