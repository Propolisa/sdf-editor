// A frame drawn offscreen and shown with one copy, so a canvas drawn without compositing (desynchronized WebGL)
// never shows a frame half drawn: the scene, its post-processes and overlays such as the gizmos all go to the
// cameras' output target, each in its viewport, and the canvas gets a single full-screen draw at the end of the frame.
import { RenderTargetTexture } from '@babylonjs/core/Materials/Textures/renderTargetTexture'
import { EffectRenderer, EffectWrapper } from '@babylonjs/core/Materials/effectRenderer'
import { Constants } from '@babylonjs/core/Engines/constants'

const COPY = `varying vec2 vUV;
uniform sampler2D frame;
void main(void) {
  gl_FragColor = texture2D(frame, vUV);
}`

/** scene, cameras(): the views' cameras. Returns { dispose } */
export function presentOnce(scene, cameras) {
  const engine = scene.getEngine()
  let target = null
  const ensure = () => {
    const width = engine.getRenderWidth()
    const height = engine.getRenderHeight()
    if (target?.getSize().width !== width || target.getSize().height !== height) {
      target?.dispose()
      target = new RenderTargetTexture('present', { width, height }, scene, { generateMipMaps: false, samplingMode: Constants.TEXTURE_NEAREST_SAMPLINGMODE })
    }
    for (const camera of cameras()) camera.outputRenderTarget = target
  }
  ensure()
  const renderer = new EffectRenderer(engine)
  const copy = new EffectWrapper({ engine, name: 'present', fragmentShader: COPY, samplerNames: ['frame'] })
  copy.onApplyObservable.add(() => copy.effect.setTexture('frame', target))
  const before = scene.onBeforeRenderObservable.add(ensure)
  // after the overlays, which draw after the scene too
  const after = scene.onAfterRenderObservable.add(() => {
    if (!copy.effect.isReady()) return
    engine.restoreDefaultFramebuffer()
    renderer.render(copy)
  })
  return {
    dispose() {
      scene.onBeforeRenderObservable.remove(before)
      scene.onAfterRenderObservable.remove(after)
      for (const camera of cameras()) camera.outputRenderTarget = null
      target?.dispose()
      copy.dispose()
      renderer.dispose()
    },
  }
}
