// A 3D Viewport's settings: Blender's View3D shading and overlays, and its camera, kept per viewport; the rest of the
// display settings stay global. viewSettings gives an object shaped as the global settings, whose display reads and
// writes the viewport's own keys and passes the others to the global ones, so code written for one view reads either.
import { reactive } from "vue"

// the display keys each viewport keeps for itself
export const VIEW_KEYS = ["shading", "wireframe", "overlays", "show_world_grid", "rendered_grid", "rendered_selection", "overlay", "outline", "debug", "clip"]

// a camera as Blender's View3D keeps it: projection, lens, clipping (its start automatic while null, its end as far as
// the grid reaches) and where it looks from
export const defaultCamera = () => ({ projection: "perspective", lens: 50, sensor: 72, clipStart: null, clipEnd: 20000, alpha: (135 * Math.PI) / 180, beta: 1.3, radius: 11, target: [0, 0, 0] })

/** A viewport's own display, filled from the global display's current values. */
export const ownDisplay = (display) => JSON.parse(JSON.stringify(Object.fromEntries(VIEW_KEYS.map((k) => [k, display[k]]))))

/** global: the editor's settings; own: the viewport's reactive { display, camera }. */
export function viewSettings(global, own) {
  const display = new Proxy(global.display, {
    get: (target, key) => (VIEW_KEYS.includes(key) ? own.display[key] : target[key]),
    set: (target, key, value) => ((VIEW_KEYS.includes(key) ? own.display : target)[key] = value, true),
  })
  return new Proxy(global, { get: (target, key) => (key === "display" ? display : target[key]) })
}

/** A new viewport's own settings: the global display's view keys and the given camera, or the default one. */
export const newView = (display, camera = defaultCamera()) => reactive({ display: ownDisplay(display), camera })
