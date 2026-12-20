// A viewport's Babylon camera as Blender's View3D keeps it: perspective with a lens of so many mm on a sensor, or
// orthographic framing what the lens frames at the target's distance, so switching keeps the framing and both zoom by
// the distance; clipping, its start automatic (null) or set; and where it looks from. The view drives the live camera;
// the settings are its saved copy.
import { Camera, Vector3, Viewport } from "@babylonjs/core"

/** the field of view across the wider side, from a lens and sensor in mm: Blender's viewport takes a 72 mm sensor */
export const fovOf = ({ lens, sensor }) => 2 * Math.atan(sensor / 2 / lens)

// Blender's 1 cm near clip at a 2 m orbit, in step with the orbit, so depth keeps its precision far out
const autoNear = (camera) => Math.min(Math.max(camera.radius * 0.005, 1e-4), 1)

/** Fits camera to its viewport each frame: aspect is the viewport's width over height. */
export function fitCamera(camera, settings, aspect) {
  camera.fovMode = aspect >= 1 ? Camera.FOVMODE_HORIZONTAL_FIXED : Camera.FOVMODE_VERTICAL_FIXED
  camera.fov = fovOf(settings)
  camera.maxZ = settings.clipEnd
  if (camera.mode !== Camera.ORTHOGRAPHIC_CAMERA) return (camera.minZ = settings.clipStart ?? autoNear(camera))
  // as Blender's, an orthographic view clips as far before the eye as half its reach beyond
  camera.minZ = -camera.maxZ / 2
  const half = camera.radius * Math.tan(camera.fov / 2)
  const [x, y] = aspect >= 1 ? [half, half / aspect] : [half * aspect, half]
  Object.assign(camera, { orthoLeft: -x, orthoRight: x, orthoBottom: -y, orthoTop: y })
}

/** the vertical field of view a perspective camera shows, whichever side its fov holds */
export const verticalFov = (camera) => 2 * Math.atan(1 / camera.getProjectionMatrix(true).m[5])

/** camera's viewport in pixels of a width by height canvas, from the top left as Vector3.Project and Unproject take it */
export function screenViewport(camera, width, height) {
  const v = camera.viewport
  return new Viewport(v.x * width, (1 - v.y - v.height) * height, v.width * width, v.height * height)
}

/** The camera as its settings keep it: projection and where it looks from. */
export const cameraOf = (camera) => ({ projection: camera.mode === Camera.ORTHOGRAPHIC_CAMERA ? "orthographic" : "perspective", alpha: camera.alpha, beta: camera.beta, radius: camera.radius, target: camera.target.asArray() })

/** Puts camera where a kept view says, in its projection. */
export function goTo(camera, view) {
  if (view.projection) camera.mode = view.projection === "orthographic" ? Camera.ORTHOGRAPHIC_CAMERA : Camera.PERSPECTIVE_CAMERA
  camera.setTarget(Vector3.FromArray(view.target))
  Object.assign(camera, { alpha: view.alpha, beta: view.beta, radius: view.radius })
}
