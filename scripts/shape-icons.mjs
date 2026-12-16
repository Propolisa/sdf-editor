// Draws each op's icon into public/op-icons (see src/lib/op-icons.js): <op>.png, <op>@2x.png and <op>@3x.png, from the Library
// scene (src/lib/scenes/library.js) in Wireframe, every cell seen straight on in an orthographic view at exactly the
// icon's size, still and refined, then cut out with a stroke round its silhouette.
// node scripts/shape-icons.mjs [dev or gate server, default http://localhost:5542/sdf-editor/]
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const { realBrowser } = await import('file:///C:/Users/nifty/Documents/dev/Aya/scripts/browser.mjs')

const [url = 'http://localhost:5542/sdf-editor/'] = process.argv.slice(2)
// each set: CSS pixels a side, its folder, the stroke's width, the wireframe lattice's cells in pixels (the small set
// without a lattice, its outlines alone, to stay legible)
const SETS = [
  { side: 48, folder: '', stroke: 1.5, cell: 8 },
  { side: 18, folder: 'small/', stroke: 0.5, cell: 1e4 },
]
// the share of the icon a shape spans
const SPAN = 0.8
const SCALES = [1, 2, 3]
const out = resolve(import.meta.dirname, '../public/op-icons')
for (const { folder } of SETS) mkdirSync(`${out}/${folder}`, { recursive: true })

const { browser, page } = await realBrowser({ size: [2400, 2000], viewport: { width: 2400, height: 2000 }, deviceScaleFactor: 1 })
page.on('pageerror', (e) => console.log('pageerror', e.message))
await page.goto(url)
await page.waitForFunction(() => document.querySelector('[data-storage-status]')?.textContent.includes('Untitled') || document.querySelector('[data-start]'), null, { timeout: 60000 })
const store = await page.evaluate(() => performance.getEntriesByType('resource').map((e) => e.name).find((n) => n.includes('/src/stores/scenes.js')))
const cells = await page.evaluate(async (store) => {
  const { newScene, ui } = await import(store)
  ui.examples = false
  await newScene('LIBRARY')
  const { libraryCells, LIBRARY } = await import(store.replace('/src/stores/scenes.js', '/src/lib/scenes/library.js'))
  return { pitch: LIBRARY.pitch, cells: libraryCells().map((c, index) => ({ ...c, index })) }
}, store)
await page.waitForFunction(() => window.__editor?.scene.getEngine().scenes.includes(window.__editor.scene) && window.__editor.sdf())
// the view alone, at its full size, without what is drawn over it
await page.addStyleTag({ content: '#canvas ~ *, .viewport-toolbar, [data-narrow-bar] { visibility: hidden !important; }' })
await page.evaluate(() => {
  const d = window.__editor.global_settings.display
  Object.assign(d, { shading: 'wireframe', show_world_grid: false })
  Object.assign(d.wireframe, { xray: false, outlines: true })
  Object.assign(d.optimise, { dynamic: false, temporal: false })
})

// the view looking straight at the wall, centred on a point, a pitch to side pixels
async function look(at, side, cell = 8) {
  const before = await page.evaluate(() => window.__editor.raymarcher.marches())
  await page.evaluate(([at, perPixel, cell]) => {
    const { camera, scene, global_settings } = window.__editor
    global_settings.display.wireframe.contour = cell * perPixel
    camera.mode = 1
    camera.alpha = -Math.PI / 2
    camera.beta = Math.PI / 2
    camera.radius = 50
    camera.target.set(at[0], at[1], at[2])
    const engine = scene.getEngine()
    const [w, h] = [engine.getRenderWidth(), engine.getRenderHeight()]
    Object.assign(camera, { orthoLeft: (-w / 2) * perPixel, orthoRight: (w / 2) * perPixel, orthoTop: (h / 2) * perPixel, orthoBottom: (-h / 2) * perPixel })
  }, [at, cells.pitch / side, cell])
  await page.waitForFunction((before) => window.__editor.raymarcher.marches() > before, before, { timeout: 3000, polling: 50 }).catch(() => {})
  await page.waitForFunction(() => window.__editor.raymarcher.refined() >= 16, null, { timeout: 60000, polling: 100 })
}

const size = await page.evaluate(() => [window.__editor.scene.getEngine().getRenderWidth(), window.__editor.scene.getEngine().getRenderHeight()])
// the wall in tiles of cells that fit the view, each seen at side pixels a cell
async function eachTile(side, draw, cell) {
  const across = Math.max(1, Math.floor(size[0] / side) - 1), down = Math.max(1, Math.floor(size[1] / side) - 1)
  const columns = Math.max(...cells.cells.map((c) => c.at[0])) / cells.pitch + 1
  const rows = -Math.min(...cells.cells.map((c) => c.at[1])) / cells.pitch + 1
  for (let r0 = 0; r0 < rows; r0 += down)
    for (let c0 = 0; c0 < columns; c0 += across) {
      const tile = cells.cells.filter((c) => {
        const [col, row] = [c.at[0] / cells.pitch, -c.at[1] / cells.pitch]
        return col >= c0 && col < c0 + across && row >= r0 && row < r0 + down
      })
      if (!tile.length) continue
      const centre = [(c0 + (across - 1) / 2) * cells.pitch, -(r0 + (down - 1) / 2) * cells.pitch, 0]
      await look(centre, side, cell)
      await draw(tile, centre)
    }
}

// each cell scaled to span its share of the icon, measured on a small view
const MEASURE = 64
const spans = {}
await eachTile(MEASURE, async (tile, centre) =>
  Object.assign(
    spans,
    await page.evaluate(
      async ([tile, centre, pitch, side]) => {
        const { width, height, data } = await window.__editor.raymarcher.pixels()
        const found = {}
        for (const c of tile) {
          const left = Math.round(width / 2 + ((c.at[0] - centre[0]) / pitch) * side - side / 2)
          const top = Math.round(height / 2 - ((c.at[1] - centre[1]) / pitch) * side - side / 2)
          let [x0, y0, x1, y1] = [side, side, -1, -1]
          for (let y = 0; y < side; y++)
            for (let x = 0; x < side; x++)
              if (data[4 * ((height - 1 - (top + y)) * width + left + x) + 2] > 0.5) (x0 = Math.min(x0, x)), (y0 = Math.min(y0, y)), (x1 = Math.max(x1, x)), (y1 = Math.max(y1, y))
          found[c.op] = x1 < 0 ? 0 : Math.max(x1 - x0, y1 - y0) + 1
        }
        return found
      },
      [tile, centre, cells.pitch, MEASURE],
    ),
  ),
)
// the scales kept for the scene (src/lib/scenes/library-fit.js), each the one it had times what this view still
// asks, and used now
const fit = await page.evaluate(
  ([spans, ops, share]) => {
    const scene = window.__editor.sdf()
    const fit = Object.fromEntries(
      ops.map((op, i) => {
        const cell = scene.root.children[i]
        const scale = cell.modifiers.find((m) => m.op === 'opScale')
        const s = spans[op] ? share / spans[op] : 1
        if (scale) scale.args.s *= s
        else cell.addModifier('opScale', { s })
        return [op, Number(((scale?.args.s ?? s)).toFixed(3))]
      }),
    )
    scene.onNeedsRedrawObservable?.notifyObservers(true)
    return fit
  },
  [spans, cells.cells.map((c) => c.op), SPAN * MEASURE],
)


// the kinds' hues, as the Scene list shows them
const hues = await page.evaluate(async (store) => {
  const { KINDS } = await import(store.replace('/src/stores/scenes.js', '/src/lib/op-icons.js'))
  return Object.fromEntries(Object.entries(KINDS).map(([k, { color }]) => [k, [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16))]))
}, store)
for (const set of SETS)
for (const scale of SCALES) {
  // drawn at `ss` times its size and averaged down, so silhouettes and strokes are smooth
  // two icons and the margin fit across the view's height
  const ss = Math.max(1, Math.min(4, Math.floor(Math.min(...size) / (3 * set.side * scale))))
  const side = set.side * scale * ss
  await eachTile(side, async (tile, centre) => {
      const shot = await page.screenshot({ clip: await page.locator('#canvas').boundingBox() })
      const icons = await page.evaluate(
        async ([shot, tile, centre, pitch, side, stroke, classColour, ss]) => {
          const { width, height, data } = await window.__editor.raymarcher.pixels()
          const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${shot}`)).blob())
          const view = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })
          view.drawImage(image, 0, 0)
          const reach = Math.ceil(stroke + 0.5)
          // the squared distance to the nearest of the points with f 0 along a line, and which it is (Felzenszwalb and
          // Huttenlocher's transform)
          const line = (f, n, d, arg) => {
            const v = new Int32Array(n), z = new Float64Array(n + 1)
            let k = 0
            z[0] = -Infinity
            z[1] = Infinity
            const cut = (q, p) => (f[q] + q * q - (f[p] + p * p)) / (2 * q - 2 * p)
            for (let q = 1; q < n; q++) {
              let c = cut(q, v[k])
              while (c <= z[k]) c = cut(q, v[--k])
              v[++k] = q
              z[k] = c
              z[k + 1] = Infinity
            }
            k = 0
            for (let q = 0; q < n; q++) {
              while (z[k + 1] < q) k++
              d[q] = (q - v[k]) ** 2 + f[v[k]]
              arg[q] = v[k]
            }
          }
          // each pixel's nearest hit, as an index into the n² region, and its distance
          const nearestHit = (hit, n) => {
            const across = new Float64Array(n * n), from = new Int32Array(n * n)
            const f = new Float64Array(n), d = new Float64Array(n), arg = new Int32Array(n)
            for (let y = 0; y < n; y++) {
              for (let x = 0; x < n; x++) f[x] = hit[y * n + x] ? 0 : 1e20
              line(f, n, d, arg)
              for (let x = 0; x < n; x++) (across[y * n + x] = d[x]), (from[y * n + x] = arg[x])
            }
            const distance = new Float64Array(n * n), nearest = new Int32Array(n * n)
            for (let x = 0; x < n; x++) {
              for (let y = 0; y < n; y++) f[y] = across[y * n + x]
              line(f, n, d, arg)
              for (let y = 0; y < n; y++) (distance[y * n + x] = Math.sqrt(d[y])), (nearest[y * n + x] = arg[y] * n + from[arg[y] * n + x])
            }
            return { distance, nearest }
          }
          const made = {}
          const cellsOf = window.__editor.sdf().root.children
          const under = (n) => [n, ...(n.children ?? []).flatMap(under)]
          for (const c of tile) {
            // the pixels this cell's own nodes drew, none of a neighbour's, each as strongly as its material's alpha
            // asks (a ghost faint)
            const nodes = under(cellsOf[c.index])
            const strength = new Map(nodes.map((n) => [n.id, n.material?.a ?? 1]))
            // each node's wires in its material's colour, by role
            const tint = new Map(nodes.map((n) => [n.id, n.material?.r === undefined ? [1, 1, 1] : [n.material.r, n.material.g, n.material.b]]))
            const id = (x, y) => data[4 * ((height - 1 - y) * width + x) + 2]
            const weight = (x, y) => (x >= 0 && y >= 0 && x < width && y < height && strength.get(data[4 * ((height - 1 - y) * width + x) + 2])) || 0
            const hit = (x, y) => weight(x, y) > 0
            const left = Math.round(width / 2 + ((c.at[0] - centre[0]) / pitch) * side - side / 2)
            const top = Math.round(height / 2 - ((c.at[1] - centre[1]) / pitch) * side - side / 2)
            const shown = view.getImageData(left, top, side, side).data
            const icon = new ImageData(side, side)
            // the outside: what the icon's edge reaches without crossing the shape, so a hole gets no stroke
            const outside = new Uint8Array(side * side)
            const queue = []
            for (let k = 0; k < side; k++) queue.push([k, 0], [k, side - 1], [0, k], [side - 1, k])
            while (queue.length) {
              const [x, y] = queue.pop()
              if (x < 0 || y < 0 || x >= side || y >= side || outside[y * side + x] || hit(left + x, top + y)) continue
              outside[y * side + x] = 1
              queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
            }
            // the icon and a margin the stroke reaches into from outside it
            const n = side + 2 * reach
            const region = new Uint8Array(n * n)
            for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) region[y * n + x] = hit(left - reach + x, top - reach + y)
            const { distance, nearest } = nearestHit(region, n)
            for (let y = 0; y < side; y++)
              for (let x = 0; x < side; x++) {
                const i = 4 * (y * side + x)
                const [vx, vy] = [left + x, top + y]
                const w = weight(vx, vy)
                // the stroke round the silhouette, by distance from the nearest pixel hit, antialiased over a pixel, as
                // strong as what it surrounds
                let a = 0
                const r = (y + reach) * n + x + reach
                if (w < 1 && (w > 0 || outside[y * side + x]) && distance[r] <= reach) {
                  const near = nearest[r]
                  a = weight(left - reach + (near % n), top - reach + Math.floor(near / n)) * Math.max(0, Math.min(1, stroke + 0.5 - distance[r]))
                }
                if (w > 0 && w >= a) {
                  const lum = 0.3 * shown[i] + 0.59 * shown[i + 1] + 0.11 * shown[i + 2]
                  const k = tint.get(id(vx, vy))
                  icon.data.set([0, 1, 2].map((j) => Math.min(255, lum * (0.25 + 1.05 * k[j]))).concat(255 * w), i)
                }
                else icon.data.set([...classColour[c.kind], 255 * a], i)
              }
            // each ss² block averaged, weighted by its alpha
            const out = side / ss
            const small = new ImageData(out, out)
            for (let y = 0; y < out; y++)
              for (let x = 0; x < out; x++) {
                const sum = [0, 0, 0, 0]
                for (let dy = 0; dy < ss; dy++)
                  for (let dx = 0; dx < ss; dx++) {
                    const i = 4 * ((y * ss + dy) * side + x * ss + dx)
                    const a = icon.data[i + 3]
                    for (let j = 0; j < 3; j++) sum[j] += icon.data[i + j] * a
                    sum[3] += a
                  }
                small.data.set(sum[3] ? [sum[0] / sum[3], sum[1] / sum[3], sum[2] / sum[3], sum[3] / (ss * ss)] : [0, 0, 0, 0], 4 * (y * out + x))
              }
            const canvas = new OffscreenCanvas(out, out)
            canvas.getContext('2d').putImageData(small, 0, 0)
            const bytes = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer())
            let text = ''
            for (const b of bytes) text += String.fromCharCode(b)
            made[c.op] = btoa(text)
          }
          return made
        },
        [shot.toString('base64'), tile, centre, cells.pitch, side, set.stroke * scale * ss, hues, ss],
      )
      for (const [op, png] of Object.entries(icons)) writeFileSync(`${out}/${set.folder}${op}${scale > 1 ? `@${scale}x` : ''}.png`, Buffer.from(png, 'base64'))
      console.log(`${set.side} ${scale}x`, Object.keys(icons).length)
  }, set.cell * scale * ss)
}
await browser.close()
// written last: the dev server reloads the page on a change to the scene
writeFileSync(
  resolve(import.meta.dirname, '../src/lib/scenes/library-fit.js'),
  `// Each Library cell's scale, so its op spans the same share of its icon: written by scripts/shape-icons.mjs.\nexport const FIT = ${JSON.stringify(fit, null, 2)}\n`,
)
