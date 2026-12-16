// Framing the view on what a scene or node shows: the camera keeps its angles and looks at the surface's box from
// where the box fills FILL of the view's shorter side.
import { surfaceBox } from './node-preview.js'
import { compile } from 'src/sdf/program.js'

const FILL = 0.8

/** frames the camera on the surface of a tree (a scene's root or any node under it) */
export function frameTree(camera, tree, aspect) {
  const box = surfaceBox(compile(tree))
  camera.setTarget(camera.target.copyFromFloats(...box.centre))
  const half = Math.hypot(...box.half)
  const shorter = Math.tan(camera.fov / 2) * Math.min(1, aspect)
  camera.radius = half / (FILL * shorter)
}
