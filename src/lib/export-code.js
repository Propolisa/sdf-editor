// The editor's side of exporting code (src/sdf/export.js): a node's title and the view's camera.
import { exportScene } from 'src/sdf/export.js'

export const exportTitle = (node) => node?.name || node?.def?.title || node?.op || 'Scene'

/** the editor's orbit camera as an export's camera, or null where it has none */
export function editorCameraOf(engine) {
  const camera = engine?.scenes?.[0]?.activeCamera
  if (camera?.alpha === undefined) return null
  const { x, y, z } = camera.target
  return { target: [x, y, z], alpha: camera.alpha, beta: camera.beta, radius: camera.radius, fov: camera.fov }
}

/** a node and what lies under it as code for a platform, in the inlined form with colours: the whole scene from the
 * editor's camera, a subtree framed as its own root */
export const quickExport = (node, platform, engine) =>
  exportScene(node.serialize(true), { platform, title: exportTitle(node), camera: node.parent ? null : editorCameraOf(engine), world: node.scene?.world })
