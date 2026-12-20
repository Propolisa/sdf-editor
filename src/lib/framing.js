// Framing the view on what a scene or node shows: the camera keeps its angles, looks at the centre of the surface's
// box and stands back until every cell of the surface (or, unknown, every corner of the box) lies within FILL of the
// view. It frames on the box known at once,
// then on the measured one if the view has not moved since.
import { surfaceBox } from './surface-box.js'
import { compile } from 'src/sdf/program.js'
import { verticalFov } from './view-camera.js'

const FILL = 0.8

/** frames the camera on the surface of a tree (a scene's root or any node under it), in the view above the share
 * inset of its height that a sheet covers */
export function frameTree(camera, tree, aspect, inset = 0) {
  const place = (box) => {
    camera.setTarget(camera.target.copyFromFloats(...box.centre))
    camera.radius = distanceToFit({ alpha: camera.alpha, beta: camera.beta, fov: verticalFov(camera) }, box, aspect / (1 - inset), FILL * (1 - inset))
    return poseOf(camera)
  }
  const placed = place(surfaceBox(compile(tree), (box) => poseOf(camera) === placed && place(box)))
}

/** the distance from the box's centre at which each point's offset across the view, over its depth, is within fill */
export function distanceToFit({ alpha, beta, fov }, { centre, half, points }, aspect, fill = FILL) {
  const back = [Math.cos(alpha) * Math.sin(beta), Math.cos(beta), Math.sin(alpha) * Math.sin(beta)]
  const right = normalised([back[2], 0, -back[0]])
  const up = cross(back, right)
  const tall = fill * Math.tan(fov / 2)
  const wide = tall * aspect
  let distance = 0
  for (const offset of offsets(centre, half, points)) {
    const across = Math.max(Math.abs(dot(offset, right)) / wide, Math.abs(dot(offset, up)) / tall)
    distance = Math.max(distance, dot(offset, back) + across)
  }
  return distance
}

function* offsets(centre, half, points) {
  if (points?.length) for (let i = 0; i < points.length; i += 3) yield [points[i] - centre[0], points[i + 1] - centre[1], points[i + 2] - centre[2]]
  else for (let corner = 0; corner < 8; corner++) yield half.map((h, a) => (corner & (1 << a) ? h : -h))
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const normalised = (v) => {
  const length = Math.hypot(...v) || 1
  return v.map((x) => x / length)
}
const poseOf = (camera) => [camera.alpha, camera.beta, camera.radius, ...camera.target.asArray()].join()
