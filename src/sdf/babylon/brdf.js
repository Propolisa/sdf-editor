// Babylon's environment BRDF (its own image, RGBD), decoded here and uploaded as raw half floats: Babylon's image upload
// waits on the GPU process, for as long as the page's shaders take to compile
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { Constants } from '@babylonjs/core/Engines/constants'

const SIZE = 256
const PNG = new URL('./brdf.png', import.meta.url)
let decoded = null

/** the scene's BRDF texture, made the first time: not ready until its data lands */
export function environmentBRDF(scene) {
  if (scene.environmentBRDFTexture) return scene.environmentBRDFTexture
  const texture = new RawTexture(null, SIZE, SIZE, Constants.TEXTUREFORMAT_RGBA, scene, false, false, Texture.BILINEAR_SAMPLINGMODE, Constants.TEXTURETYPE_HALF_FLOAT)
  texture.name = 'EnvironmentBRDFTexture'
  texture.wrapU = texture.wrapV = Texture.CLAMP_ADDRESSMODE
  texture.getInternalTexture().isReady = false
  scene.environmentBRDFTexture = texture
  ;(decoded ??= decode()).then((data) => scene.isDisposed || texture.update(data))
  return texture
}

// RGBA bytes to linear RGB as Babylon's fromRGBD: pow(rgb, 2.2) / a
async function decode() {
  const rgbd = await pixels(new Uint8Array(await (await fetch(PNG)).arrayBuffer()))
  const out = new Float16Array(SIZE * SIZE * 4)
  for (let i = 0; i < out.length; i += 4) {
    const a = rgbd[i + 3] / 255
    for (let c = 0; c < 3; c++) out[i + c] = (rgbd[i + c] / 255) ** 2.2 / a
    out[i + 3] = 1
  }
  // as their bits, which WebGL takes for half floats
  return new Uint16Array(out.buffer)
}

// an 8-bit RGBA PNG's pixels: its IDAT chunks inflated, then each row unfiltered
async function pixels(png) {
  const view = new DataView(png.buffer)
  const idat = []
  for (let at = 8; at < png.length; ) {
    const length = view.getUint32(at)
    if (String.fromCharCode(...png.subarray(at + 4, at + 8)) === 'IDAT') idat.push(png.subarray(at + 8, at + 8 + length))
    at += 12 + length
  }
  const raw = new Uint8Array(await new Response(new Blob(idat).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())
  const stride = SIZE * 4
  const out = new Uint8Array(SIZE * stride)
  for (let y = 0; y < SIZE; y++) {
    const filter = raw[y * (stride + 1)], row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1))
    for (let x = 0; x < stride; x++) {
      const i = y * stride + x
      const left = x >= 4 ? out[i - 4] : 0, up = y ? out[i - stride] : 0, corner = x >= 4 && y ? out[i - stride - 4] : 0
      out[i] = (row[x] + [0, left, up, (left + up) >> 1, paeth(left, up, corner)][filter]) & 255
    }
  }
  return out
}

function paeth(a, b, c) {
  const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c)
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c
}
