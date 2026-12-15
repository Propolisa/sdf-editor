// pruneLevels in a worker: posts each level's cells as it is made, transferred, with the id they were asked with
import { pruneLevels } from './prune.cpu.js'

self.onmessage = ({ data: { id, program, options } }) => {
  for (const cells of pruneLevels(program, options)) self.postMessage({ id, cells }, [cells.buffer])
}
