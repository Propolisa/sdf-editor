// Every op's picture and its kind's hue, shared by the Scene list, the Add menu and scripts/shape-icons.mjs, which draws
// the pictures from the Library scene: public/op-icons/<op>.png at 48 px and small/<op>.png at 18 px, each with @2x and
// @3x.
export const KINDS = {
  shape: { color: '#f2a65a' },
  combine: { color: '#6aa9ff' },
  warp: { color: '#b993f5' },
  modify: { color: '#5fd08f' },
}

const BASE = `${import.meta.env?.BASE_URL ?? '/'}op-icons/`
const at = (op, scale, small) => `${BASE}${small ? 'small/' : ''}${op}${scale > 1 ? `@${scale}x` : ''}.png`
// an op's picture as src and srcset, large or small
export const opIcon = (op, small = false) =>
  op?.startsWith('bjs') ? { src: `${BASE}babylon.svg` } : { src: at(op, 1, small), srcset: `${at(op, 2, small)} 2x, ${at(op, 3, small)} 3x` }
