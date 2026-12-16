// A scene's Babylon meshes, beside its SDF: plain data, each { kind, options, position, rotation, material }, kind a
// MeshBuilder primitive and options its own (diameter, thickness, size, height, ...), rotation in radians about x, y
// and z, material an SDF material (src/sdf/material.js) made a PBRMaterial. Made again when the list changes.
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder'
import { CreateTorus } from '@babylonjs/core/Meshes/Builders/torusBuilder'
import { CreateBox } from '@babylonjs/core/Meshes/Builders/boxBuilder'
import { CreateCylinder } from '@babylonjs/core/Meshes/Builders/cylinderBuilder'
import { CreateCapsule } from '@babylonjs/core/Meshes/Builders/capsuleBuilder'
import { babylonMaterial } from './pbr.js'

const BUILDERS = { sphere: CreateSphere, torus: CreateTorus, box: CreateBox, cylinder: CreateCylinder, capsule: CreateCapsule }

/** meshes(): the scene's list, read each frame; shown once the lighting has settled() */
export function createSceneMeshes({ scene, meshes, settled = () => true }) {
  let made = []
  let key = null
  const observer = scene.onBeforeRenderObservable.add(() => {
    for (const m of made) m.setEnabled(settled())
    const list = meshes() ?? []
    const now = JSON.stringify(list)
    if (now === key) return
    key = now
    for (const m of made) m.dispose(false, true)
    made = list.map((d, i) => {
      const mesh = BUILDERS[d.kind](`mesh${i}`, d.options ?? {}, scene)
      mesh.position.set(...(d.position ?? [0, 0, 0]))
      mesh.rotation.set(...(d.rotation ?? [0, 0, 0]))
      mesh.material = babylonMaterial(scene, `mesh${i}`, d.material)
      Object.assign(mesh, { isPickable: false, receiveShadows: true, metadata: { sdfScene: true } })
      mesh.setEnabled(settled())
      return mesh
    })
  })
  return {
    dispose() {
      scene.onBeforeRenderObservable.remove(observer)
      for (const m of made) m.dispose(false, true)
    },
  }
}
