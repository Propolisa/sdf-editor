// The gate's own dev server on 5542, with no hot reload, so an edit never reloads a page under a test. Started here
// if it is not up, and left running for the next gate. node scripts/gate-server.mjs
import { spawn } from 'node:child_process'
import { openSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const GATE_URL = 'http://localhost:5542/sdf-editor/'
const root = resolve(import.meta.dirname, '..')
const up = () => fetch(GATE_URL).then((r) => r.ok, () => false)

if (!(await up())) {
  const log = openSync(resolve(tmpdir(), 'sdf-editor-gate-server.log'), 'a')
  const quasar = resolve(root, 'node_modules/@quasar/app-vite/bin/quasar.js')
  spawn(process.execPath, [quasar, 'dev', '--port', '5542'], { cwd: root, env: { ...process.env, SDF_GATE: '1' }, detached: true, stdio: ['ignore', log, log], windowsHide: true }).unref()
  const until = Date.now() + 120000
  while (!(await up())) {
    if (Date.now() > until) throw new Error('the gate server did not start on 5542; see sdf-editor-gate-server.log in the temp folder')
    await new Promise((r) => setTimeout(r, 1000))
  }
  console.log('gate server started on 5542')
}
