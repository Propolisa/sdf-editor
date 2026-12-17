import {
  MeshBuilder,
  Matrix,
  Quaternion,
  Vector3,
  UtilityLayerRenderer,
  SixDofDragBehavior,
  MultiPointerScaleBehavior,
} from '@babylonjs/core'

const PARTS = ['opTranslate', 'opRotateX', 'opRotateY', 'opRotateZ', 'opScale']
// a node's modifiers without those of ops, their ids freed
const without = (node, ops) => node.modifiers.filter((m) => !ops.includes(m.op) || void node.scene.releaseId(m.id))

// --- Adapter: keeps a Babylon.js scene in sync with an SDFScene and manages bounding-box gizmos ---
export class SDFBabylonAdapter {
  /**
   * @param {SDFScene} sdfScene
   * @param {BABYLON.Scene} babylonScene
   */
  constructor(sdfScene, babylonScene) {
    this.sdfScene = sdfScene
    this.babylonScene = babylonScene
    this.nodeMap = new Map() // SDFNode -> Mesh

    // // Utility layer for all gizmos
    // this._utilLayer = new UtilityLayerRenderer(this.babylonScene)
    // this._utilLayer.setRenderCamera(babylonScene.activeCamera)
    // this._utilLayer.utilityLayerScene.autoClearDepthAndStencil = false

    this.sync()
  }

  // Traverses SDF graph to create/remove meshes as needed
  sync() {
    // Create meshes for new nodes, and their gizmos
    this.sdfScene.traverse((node) => {
      if (!this.nodeMap.has(node)) {
        this.nodeMap.set(node, this._createMeshFromNode(node))
      }
    })
    // Dispose meshes & gizmos whose nodes have been removed
    for (let [node, mesh] of this.nodeMap) {
      if (!this._nodeStillInScene(node)) {
        mesh.dispose()
        this.nodeMap.delete(node)
      }
    }
  }

  _nodeStillInScene(node) {
    let found = false
    this.sdfScene.traverse((n) => {
      if (n === node) found = true
    })
    return found
  }

  _getNodeById(id) {
    let result = null
    this.sdfScene.traverse((n) => {
      if (n.id === id || n.name === id) {
        result = n
      }
    })
    return result
  }

  _createMeshFromNode(node) {
    // 1) Create a unit cube centered at (0,0,0)
    const mesh = MeshBuilder.CreateBox(
      node.id || node.name || 'bbox',
      { size: 1 },
      this.babylonScene,
    )
    // a handle for the transform gizmo, never drawn
    mesh.isVisible = false
    mesh.isPickable = false
    mesh.name = `node_${node.id}`

    // 2) Apply any existing SDF modifiers (translate/rotate/scale)
    this._applyModifiersToMesh(node, mesh)

    // 3) Re-apply transforms on modifier change
    for (let mod of node.modifiers) {
      mod.onChange = () => this._applyModifiersToMesh(node, mesh)
    }

    // 4) Update node modifiers after world-matrix changes
    // (read from the world matrix, as a mesh may be held for a while by the selection's pivot)
    mesh.registerAfterWorldMatrixUpdate(() => {
      // the mesh following its node, or recomputed where its node put it, is no change to write back (angles never
      // round-trip exactly, so it would loop, and a restored scene would differ from its snapshot)
      if (this._applying || mesh.getWorldMatrix().equals(mesh.metadata.placed)) return
      const scaling = new Vector3(), rotation = new Quaternion(), position = new Vector3()
      mesh.getWorldMatrix().decompose(scaling, rotation, position)
      const { x: px, y: py, z: pz } = position
      const { x: rx, y: ry, z: rz } = rotation.toEulerAngles()
      const { x: sx } = scaling

      function almostEquals(val, target, threshold=0.00001){
        return Math.abs(target - val) < threshold
      }
      const need = {
        opTranslate: !almostEquals(px, 0) || !almostEquals(py, 0)  || !almostEquals(pz, 0) ,
        opRotateX: !almostEquals(rx, 0),
        opRotateY: !almostEquals(ry, 0),
        opRotateZ: !almostEquals(rz, 0),
        opScale: !almostEquals(sx, 1),
      }
      const hasMod = (op) => node.modifiers.some((m) => m.op === op)
      const missingAny = Object.entries(need).some(([op, needed]) => needed && !hasMod(op))

      if (missingAny || hasMod('opTransform')) {
        // Use full transform matrix
        node.modifiers = without(node, PARTS)
        const inv = mesh.getWorldMatrix().clone().invert()
        const M = inv.m
        const transform = [...M]
        let tf = node.modifiers.find((m) => m.op === 'opTransform')
        if (tf) {
          tf.args.transform = transform
        } else {
          // a modifier of the scene's, with an id of its own: a plain object had none, and the next restore gave it one
          // already taken
          node.modifiers.push(new SDFModifier({ op: 'opTransform', args: { transform } }, node.scene, node))
        }
      } else {
        this._writeBackModifier(node, 'opTranslate', [px, py, pz])
        this._writeBackModifier(node, 'opRotateX', rx)
        this._writeBackModifier(node, 'opRotateY', ry)
        this._writeBackModifier(node, 'opRotateZ', rz)
        this._writeBackModifier(node, 'opScale', sx)
        if (hasMod('opTransform')) node.modifiers = without(node, ['opTransform'])
      }
    })

    return mesh
  }

  _applyModifiersToMesh(node, mesh) {
    // a mesh the selection's pivot holds is moved by it, and the node follows the mesh
    if (mesh.parent) return
    const tfMod = node.modifiers.find((m) => m.op === 'opTransform')
    if (tfMod) {
      const invMat = Matrix.FromArray(tfMod.args.transform)
      const worldMat = invMat.clone().invert()
      const scaling = new Vector3(),
        rotationQuaternion = new Quaternion(),
        translation = new Vector3()
      worldMat.decompose(scaling, rotationQuaternion, translation)
      mesh.position.copyFrom(translation)
      mesh.scaling.copyFrom(scaling)
      mesh.rotationQuaternion = rotationQuaternion
      return this._follow(mesh)
    }
    const get = (op) => node.modifiers.find((m) => m.op === op)?.args
    const t = get('opTranslate')?.t ?? [0, 0, 0]
    const rx = get('opRotateX')?.a ?? 0
    const ry = get('opRotateY')?.a ?? 0
    const rz = get('opRotateZ')?.a ?? 0
    const sArg = get('opScale')?.s ?? 1
    const s = sArg != null ? [sArg, sArg, sArg] : [1, 1, 1]
    mesh.position.set(...t)
    mesh.rotation.set(rx, ry, rz)
    mesh.scaling.set(...s)
    this._follow(mesh)
  }

  // the mesh takes its node's place, which is no move to write back
  _follow(mesh) {
    this._applying = true
    try {
      mesh.metadata = { ...mesh.metadata, placed: mesh.computeWorldMatrix(true).clone() }
    } finally {
      this._applying = false
    }
  }

  _writeBackModifier(node, op, value) {
    const mod = node.modifiers.find((m) => m.op === op)
    if (!mod) return
    const same = (oldVal, newVal) =>
      Array.isArray(oldVal)
        ? oldVal.length === newVal.length && oldVal.every((v, i) => v === newVal[i])
        : oldVal === newVal
    let current = op === 'opTranslate' ? mod.args.t : op === 'opScale' ? mod.args.s : mod.args.a
    if (same(current, value)) return
    if (op === 'opTranslate') mod.args.t = value
    else if (op === 'opScale') mod.args.s = value
    else mod.args.a = value
  }
}

import { SDFScene, SDFModifier } from './classes'
import { BLOBBY } from './scenes'

export function generateSceneAndBabylonAdapter(sdfScene, babylonScene) {
  const adapter = new SDFBabylonAdapter(sdfScene, babylonScene)
  return { sdf: sdfScene, adapter }
}
