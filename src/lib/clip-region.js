// Blender's clipping region (Alt+B): a rectangle dragged over a 3D Viewport keeps only what lies within its frustum,
// fixed in the world as the view moves; Alt+B again clears it. The region is the view's display.clip, up to six world
// planes [nx, ny, nz, w] keeping dot(n, p) + w >= 0, which the raymarcher cuts its rays by (scripts set it too).
import { Matrix, Vector3 } from "@babylonjs/core"

/** view: a viewport's { element, camera, settings }. Clears its region, or lets a dragged rectangle set it (Escape
 * leaves it as it was); resolves once done. */
export function clipRegion(view) {
  const display = view.settings.display
  if (display.clip) return Promise.resolve((display.clip = null))
  // over the view, taking its pointer from the view's controls and the scripts while it lasts
  const cover = Object.assign(document.createElement("div"), { style: "position:absolute;inset:0;cursor:crosshair;z-index:20" })
  const band = Object.assign(document.createElement("div"), { style: "position:absolute;border:1px dashed #fff;pointer-events:none;display:none" })
  cover.appendChild(band)
  view.element.appendChild(cover)
  const at = (e) => {
    const r = view.element.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top, r.width, r.height]
  }
  return new Promise((done) => {
    let start = null
    const end = () => {
      cover.remove()
      removeEventListener("keydown", key, true)
      done()
    }
    const key = (e) => e.key === "Escape" && end()
    addEventListener("keydown", key, true)
    // (the view's controls hear nothing of it)
    for (const type of ["pointerdown", "pointermove", "pointerup", "wheel", "click"]) cover.addEventListener(type, (e) => e.stopPropagation())
    cover.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return end()
      start = at(e)
      cover.setPointerCapture(e.pointerId)
    })
    cover.addEventListener("pointermove", (e) => {
      if (!start) return
      const [x, y] = at(e)
      Object.assign(band.style, { display: "block", left: `${Math.min(x, start[0])}px`, top: `${Math.min(y, start[1])}px`, width: `${Math.abs(x - start[0])}px`, height: `${Math.abs(y - start[1])}px` })
    })
    cover.addEventListener("pointerup", (e) => {
      if (!start) return end()
      const [x, y, width, height] = at(e)
      if (Math.abs(x - start[0]) > 2 && Math.abs(y - start[1]) > 2) display.clip = framePlanes(view.camera, [start[0], start[1], x, y], width, height)
      end()
    })
  })
}

// the four planes of the frustum through a rectangle [x0, y0, x1, y1] of a width by height view
function framePlanes(camera, [x0, y0, x1, y1], width, height) {
  const inverse = Matrix.Invert(camera.getTransformationMatrix())
  const point = (x, y, z) => Vector3.TransformCoordinates(new Vector3((2 * x) / width - 1, 1 - (2 * y) / height, z), inverse)
  const corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const centre = point((x0 + x1) / 2, (y0 + y1) / 2, 0.5)
  return corners.map(([ax, ay], i) => {
    const [bx, by] = corners[(i + 1) % 4]
    const [a, b, far] = [point(ax, ay, 0), point(bx, by, 0), point(ax, ay, 1)]
    const n = Vector3.Cross(b.subtract(a), far.subtract(a)).normalize()
    const side = Vector3.Dot(n, centre.subtract(a)) < 0 ? -1 : 1
    return [...n.scale(side).asArray(), -side * Vector3.Dot(n, a)]
  })
}
