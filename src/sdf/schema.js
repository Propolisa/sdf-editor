// Plain-data schemas: each leaf a default with its range or choices. repair fills what a value leaves out with the
// defaults and brings what does not fit back in range, so old data loads and bad data mends.

export const rgb = (r, g, b) => ({ r, g, b })

const isLeaf = (s) => 'default' in s
const isColour = (v) => v && typeof v === 'object' && 'r' in v
const isVector = (v) => v && typeof v === 'object' && 'x' in v
const num = (v, d) => (Number.isFinite(v) ? v : d)

export function repair(schema, value) {
  if (!isLeaf(schema)) return Object.fromEntries(Object.entries(schema).map(([k, s]) => [k, repair(s, value?.[k])]))
  const d = schema.default
  if (schema.choices) return schema.choices.includes(value) ? value : d
  if (typeof d === 'boolean') return typeof value === 'boolean' ? value : d
  if (isVector(d)) return isVector(value) ? { x: num(value.x, d.x), y: num(value.y, d.y) } : { ...d }
  if (isColour(d)) return isColour(value) ? { r: num(value.r, d.r), g: num(value.g, d.g), b: num(value.b, d.b) } : { ...d }
  return Math.min(schema.max, Math.max(schema.min, num(value, d)))
}

