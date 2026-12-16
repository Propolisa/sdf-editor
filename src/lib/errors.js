// Errors and warnings shown on the page: repeats within a moment gather into one notice with their counts.
import { Notify } from 'quasar'

const WAIT_MS = 600
const SHOWN = 3
const pending = new Map()
let timer = 0

const counted = ([message, n]) => (n > 1 ? `${message} (×${n})` : message)

function flush() {
  timer = 0
  const all = [...pending]
  pending.clear()
  const more = all.length - SHOWN
  const lines = all.slice(0, SHOWN).map(counted).concat(more > 0 ? [`and ${more} more, in the console`] : [])
  Notify.create({ type: 'negative', message: lines.join('\n'), multiLine: true, classes: 'notice-lines', timeout: 8000, group: false, actions: [{ icon: 'close', color: 'white', round: true }] })
}

/** shows message on the page, once for its repeats; cause goes to the console */
export function report(message, cause) {
  if (cause !== undefined) console.error(cause)
  pending.set(message, (pending.get(message) ?? 0) + 1)
  timer ||= setTimeout(flush, WAIT_MS)
}
