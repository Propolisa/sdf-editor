// Handles on the selection for touch: arrows, rings or boxes on its axes, as the tool chooses, sized for a finger.
import { GizmoManager } from '@babylonjs/core/Gizmos/gizmoManager'

// the handles' size against Babylon's default, for a fingertip
const SIZE = 1.8

/** scene; selected(): the selected node's id; tool(): 'move', 'rotate' or 'scale'; redraw(): after a handle moves it.
 * Returns { update() after the selection or tool changes, hit(x, y) whether a CSS point is on a handle, dispose } */
export function createTouchGizmo({ scene, selected, tool, redraw }) {
  const gizmos = new GizmoManager(scene)
  gizmos.usePointerToAttachGizmos = false
  const kinds = { move: 'positionGizmo', rotate: 'rotationGizmo', scale: 'scaleGizmo' }

  function update() {
    gizmos.positionGizmoEnabled = tool() === 'move'
    gizmos.rotationGizmoEnabled = tool() === 'rotate'
    gizmos.scaleGizmoEnabled = tool() === 'scale'
    const gizmo = gizmos.gizmos[kinds[tool()]]
    if (gizmo && !gizmo.__wired) {
      gizmo.__wired = true
      gizmo.scaleRatio = SIZE
      gizmo.onDragObservable.add(redraw)
    }
    gizmos.attachToMesh(scene.getMeshByName('node_' + selected()) ?? null)
  }

  return {
    update,
    hit(x, y) {
      const layer = gizmos.utilityLayer.utilityLayerScene
      return !!layer.pick(x, y, (mesh) => mesh.isPickable && mesh.isEnabled()).hit
    },
    dispose: () => gizmos.dispose(),
  }
}
