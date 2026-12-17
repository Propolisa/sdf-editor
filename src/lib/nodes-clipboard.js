// Copy and paste of nodes as text on the system clipboard, so another window of the editor takes them: Ctrl C copies
// the selection's tops, Ctrl V pastes them into a selected combination, beside a selected shape, else at the top level.
import { OPS } from 'src/sdf/gen/table.js'
import { groupable } from 'src/lib/group.js'

const KIND = 'sdf-editor/nodes'
const typing = (e) => e.target?.closest?.('input, textarea, [contenteditable]') || getSelection()?.toString()

/** where pasted nodes go: [combination, index] */
export function pasteTarget(scene, selected) {
  if (OPS[selected?.op]?.kind === 'combine') return [selected, selected.children.length]
  if (selected?.parent) return [selected.parent, selected.parent.children.findIndex((c) => c.id === selected.id) + 1]
  return [scene.root, scene.root.children.length]
}

/** listens for copy and paste on the page while the editor is open: answers the stop */
export function nodesClipboard(state, sdf) {
  const onCopy = (e) => {
    const nodes = typing(e) ? [] : groupable(state, sdf())
    if (!nodes.length) return
    e.clipboardData.setData('text/plain', JSON.stringify({ kind: KIND, nodes: nodes.map((n) => n.serialize(true)) }))
    e.preventDefault()
  }
  const onPaste = (e) => {
    if (typing(e)) return
    let data = null
    try {
      data = JSON.parse(e.clipboardData.getData('text/plain'))
    } catch {
      return
    }
    if (data?.kind !== KIND || !Array.isArray(data.nodes) || !data.nodes.length) return
    e.preventDefault()
    const scene = sdf()
    let [into, at] = pasteTarget(scene, scene.findNodeById(state.selected_shape_id))
    const made = data.nodes.map((cfg) => {
      const node = into.addChild(cfg)
      scene.moveNode(node.id, into.id, at++)
      return node
    })
    state.selection = made.map((n) => n.id)
    state.selected_shape_id = made.at(-1).id
  }
  document.addEventListener('copy', onCopy)
  document.addEventListener('paste', onPaste)
  return () => {
    document.removeEventListener('copy', onCopy)
    document.removeEventListener('paste', onPaste)
  }
}
