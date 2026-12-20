import { Matrix, Quaternion, Vector2, Vector3 } from '@babylonjs/core'
import { screenViewport } from './view-camera.js'

// G, R and S as Blender's, in world space whatever the nodes' parents do: each node's mesh holds its local transform,
// so its world is that times its ancestors'; a move is a world change about the pivot (the median of the nodes'
// origins), taken back into each node's own parent space. The pointer drives it in canvas pixels, one to one.

const AXES = { x: Vector3.Right(), y: Vector3.Up(), z: Vector3.Forward() }
const meshOf = (scene, node) => scene.getMeshByName('node_' + node.id)

/** the world matrix of a node's parent: its ancestors' local matrices composed */
export function parentWorld(scene, node) {
  let world = Matrix.Identity()
  for (let p = node.parent; p; p = p.parent) {
    const mesh = meshOf(scene, p)
    if (mesh) world = world.multiply(mesh.computeWorldMatrix(true))
  }
  return world
}

// m about the point c
const about = (c, m) => Matrix.Translation(-c.x, -c.y, -c.z).multiply(m).multiply(Matrix.Translation(c.x, c.y, c.z))
// a scale by f along the unit vector a
function along(a, f) {
  const k = f - 1
  return Matrix.FromValues(1 + k * a.x * a.x, k * a.x * a.y, k * a.x * a.z, 0, k * a.y * a.x, 1 + k * a.y * a.y, k * a.y * a.z, 0, k * a.z * a.x, k * a.z * a.y, 1 + k * a.z * a.z, 0, 0, 0, 0, 1)
}

/** nodes: the selection's tops. Returns the transform to drive: pivot's canvas point, set({ mode, axis, local, amount,
 * from, to }) to place the nodes (from, to: pointer points in canvas pixels; amount: typed), cancel() */
export function worldTransform({ scene, camera, nodes }) {
  const engine = scene.getEngine()
  const targets = nodes.map((node) => {
    const mesh = meshOf(scene, node)
    if (!mesh) return null
    const local = mesh.computeWorldMatrix(true).clone(), parent = parentWorld(scene, node)
    return { mesh, local, parentInverse: parent.clone().invert(), world: local.multiply(parent) }
  }).filter(Boolean)
  const pivot = targets.reduce((sum, t) => sum.addInPlace(t.world.getTranslation()), Vector3.Zero()).scaleInPlace(1 / Math.max(1, targets.length))
  const viewport = () => screenViewport(camera, engine.getRenderWidth(), engine.getRenderHeight())
  const project = (p) => { const s = Vector3.Project(p, Matrix.Identity(), camera.getTransformationMatrix(), viewport()); return new Vector3(s.x, s.y, s.z) }
  const unproject = (x, y, z) => { const v = viewport(); return Vector3.Unproject(new Vector3(x - v.x, y - v.y, z), v.width, v.height, Matrix.Identity(), camera.getViewMatrix(), camera.getProjectionMatrix()) }
  const centre = project(pivot)
  const flat = (v) => new Vector2(v.x, v.y)

  // a target's axis: the world's, or its own (local), or the view's when none
  const axisOf = (t, axis, local) => {
    if (!axis) return pivot.subtract(camera.globalPosition).normalize()
    return local ? Vector3.TransformNormal(AXES[axis], t.world).normalize() : AXES[axis].clone()
  }
  // the sign that turns a rotation about axis the way the pointer turns round the pivot on screen
  function turning(axis) {
    const side = Vector3.Cross(axis, Math.abs(axis.y) < 0.9 ? Vector3.Up() : Vector3.Right()).normalize()
    const a = flat(project(pivot.add(side))).subtract(flat(centre))
    const b = flat(project(pivot.add(Vector3.TransformNormal(side, Matrix.RotationAxis(axis, 0.01))))).subtract(flat(centre))
    const cross = a.x * b.y - a.y * b.x
    return Math.abs(cross) < 1e-9 ? 1 : Math.sign(cross)
  }

  function place(deltaOf) {
    for (const t of targets) {
      const local = t.world.multiply(deltaOf(t)).multiply(t.parentInverse)
      const scaling = new Vector3(), rotation = new Quaternion(), position = new Vector3()
      local.decompose(scaling, rotation, position)
      t.mesh.scaling.copyFrom(scaling)
      t.mesh.rotationQuaternion = rotation
      t.mesh.position.copyFrom(position)
    }
  }

  /** places the nodes; returns the amount shown (distance, degrees or factor; a free move's world delta) */
  function set({ mode, axis, local, amount, from, to }) {
    const active = targets[0]
    if (!active) return 0
    const typed = amount !== undefined
    if (mode === 'translate') {
      if (!axis && !typed) {
        const delta = unproject(to.x, to.y, centre.z).subtract(unproject(from.x, from.y, centre.z))
        place(() => Matrix.Translation(delta.x, delta.y, delta.z))
        return delta.asArray()
      }
      const name = axis ?? 'x', dir = axisOf(active, name, local)
      const screen = flat(project(pivot.add(dir))).subtract(flat(centre))
      const distance = typed ? amount : Vector2.Dot(to.subtract(from), screen) / Math.max(screen.lengthSquared(), 1e-9)
      place((t) => { const d = axisOf(t, name, local).scale(distance); return Matrix.Translation(d.x, d.y, d.z) })
      return distance
    }
    if (mode === 'rotate') {
      const sign = turning(axisOf(active, axis, local))
      const angle = typed ? (amount * Math.PI) / 180 : Math.atan2(to.y - centre.y, to.x - centre.x) - Math.atan2(from.y - centre.y, from.x - centre.x)
      place((t) => about(pivot, Matrix.RotationAxis(axisOf(t, axis, local), sign * angle)))
      return (angle * 180) / Math.PI
    }
    const factor = typed ? amount : to.subtract(flat(centre)).length() / Math.max(from.subtract(flat(centre)).length(), 1)
    place((t) => about(pivot, axis ? along(axisOf(t, axis, local), factor) : Matrix.Scaling(factor, factor, factor)))
    return factor
  }

  return {
    pivot: flat(centre),
    set,
    cancel: () => place(() => Matrix.Identity()),
  }
}
