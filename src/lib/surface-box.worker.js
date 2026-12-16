// fineBox in a worker, answered with the id it was asked with
import { fineBox } from './surface-box.js'

self.onmessage = ({ data: { id, program } }) => self.postMessage({ id, box: fineBox(program) })
