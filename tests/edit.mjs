// The headless scene edits and session: ids kept and unique, the old scene untouched, undo through a host's store
import assert from 'node:assert/strict'
import * as edit from '../src/sdf/edit.js'
import { createSession, historyStore } from '../src/sdf/session.js'
import { CATALOGUE, opsOf } from '../src/sdf/catalogue.js'
import { compile } from '../src/sdf/program.js'

const ids = (s) => { const out = []; edit.walk(s, (n) => { out.push(n.id); n.modifiers.forEach((m) => out.push(m.id)) }); return out }
const root = edit.withIds({ op: 'opSmoothUnion', args: { k: 0.03 }, material: {}, modifiers: [], children: [edit.nodeFor('sdSphere')] })
assert.deepEqual(ids(root), [1, 2], 'withIds numbers every node')

const { scene: a, id: cone } = edit.add(root, 1, edit.nodeFor('sdRoundCone'))
assert.equal(root.children.length, 1, 'an edit leaves the old scene as it was')
assert.equal(a.children[0], root.children[0], 'and shares what it did not change')
const { scene: b, id: copy } = edit.duplicate(a, cone)
assert.equal(new Set(ids(b)).size, ids(b).length, 'a duplicate takes new ids')
assert.deepEqual(edit.find(b, copy).args, edit.find(b, cone).args, 'and the same arguments')
const { scene: c, id: mod } = edit.addModifier(b, cone, 'opTranslate')
const d = edit.setArg(c, mod, 't', [0, 1, 0])
assert.deepEqual(edit.find(d, mod).args.t, [0, 1, 0], 'a modifier argument is set by its id')
assert.equal(edit.move(d, 1, cone), d, 'a node does not move into its own subtree')
assert.equal(edit.remove(d, copy).children.length, 2, 'remove takes the node out')
assert.ok(compile(d).length > 0, 'an edited scene compiles')

const store = historyStore(root)
const session = createSession(store)
session.select(2)
const added = session.add('sdCapsule')
assert.equal(store.read().children.length, 2, 'a session edit goes through the store')
assert.equal(session.selected(), added, 'and selects what it added')
store.undo()
assert.equal(store.read(), root, 'the store undoes it')
store.redo()
assert.equal(store.read().children.length, 2, 'and redoes it')

const writes = []
const host = createSession({ read: () => root, write: (next, label) => writes.push(label) })
host.select(2)
host.setArg(2, 'r', 0.2)
assert.deepEqual(writes, ['Set r'], 'a host store receives each change with a label, for its own undo')

assert.ok(opsOf('shape', { safe: true }).every((o) => CATALOGUE[o.op].safe), 'safe ops are those that keep a distance')
assert.deepEqual(CATALOGUE.opTransform.args, [['transform', 'mat4']], 'a transform is one matrix in a scene')
console.log('edit: ok')

// a modal tool previews each change and keeps one undoable write on confirm
import { startTool } from '../src/sdf/tools.js'
{
  const capsule = edit.withIds({ op: 'opUnion', args: {}, material: {}, modifiers: [], children: [edit.nodeFor('sdCapsule')] })
  const store = historyStore(capsule)
  const previews = []
  const host = { read: store.read, write: (next, label, o) => (o?.preview ? previews.push(next) : store.write(next, label)) }
  // an orthographic view down -z: screen x, y are world x, y
  const view = { toScreen: (p) => [p[0], p[1]], ray: (x, y) => ({ origin: [x, y, 10], dir: [0, 0, -1] }) }
  const grab = startTool({ store: host, view, id: 2, mode: 'grab', pointer: [0, 0] })
  grab.axis('x')
  grab.pointer(0.5, 0.3)
  assert.deepEqual(edit.find(previews.at(-1), 2).args.a, [0.5, 0, 0], 'grab along x follows the pointer on that axis alone')
  grab.type('2')
  grab.confirm()
  assert.deepEqual(edit.find(store.read(), 2).args.b, [2, 0.3, 0], 'typed numbers set the distance')
  store.undo()
  assert.equal(store.read(), capsule, 'and the whole grab undoes as one step')
  const spin = startTool({ store: host, view, id: 2, mode: 'scale', pointer: [1, 0.15] })
  spin.type('2')
  spin.confirm()
  assert.equal(edit.find(store.read(), 2).args.r, 0.2, 'a uniform scale scales the radius')
  // a sphere is placed by its move modifier
  const ball = edit.withIds({ op: 'opUnion', args: {}, material: {}, modifiers: [], children: [{ ...edit.nodeFor('sdSphere'), modifiers: [{ op: 'opTranslate', args: { t: [1, 2, 0] } }] }] })
  const balls = historyStore(ball)
  const roll = startTool({ store: { read: balls.read, write: (next, label, o) => !o?.preview && balls.write(next, label) }, view, id: 2, mode: 'grab', pointer: [1, 2] })
  roll.pointer(1.5, 1.75)
  roll.confirm()
  assert.deepEqual(edit.find(balls.read(), 2).modifiers[0].args.t, [1.5, 1.75, 0], 'grab moves a sphere by its move modifier')
}
console.log('tools: ok')
