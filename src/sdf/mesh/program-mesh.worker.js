// meshProgram in a worker: posts back each mesh asked for, its arrays transferred
import { meshProgram } from './program-mesh.cpu.js'

self.onmessage = ({ data: { program, options } }) => {
  const mesh = meshProgram(program, options)
  const arrays = ['positions', 'normals', 'colours', 'ids', 'indices'].map((name) => mesh[name].buffer)
  self.postMessage(mesh, arrays)
}
