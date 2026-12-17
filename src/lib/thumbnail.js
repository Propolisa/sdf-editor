// A picture of the view as it next ends a frame, with no render of its own: small enough to keep with every recovery
// (about a kilobyte). A view that draws no frame for a while gives none.
const WIDTH = 64

export function nextFrameThumbnail(engine, { wait = 500 } = {}) {
  return new Promise((resolve) => {
    const canvas = engine.getRenderingCanvas()
    const done = (picture) => {
      clearTimeout(timer)
      engine.onEndFrameObservable.remove(observer)
      resolve(picture)
    }
    const timer = setTimeout(() => done(null), wait)
    // (in the frame's own task, before the browser shows it and lets the canvas go)
    const observer = engine.onEndFrameObservable.add(() => {
      if (!canvas?.width) return done(null)
      const small = document.createElement("canvas")
      small.width = WIDTH
      small.height = Math.max(1, Math.round((WIDTH * canvas.height) / canvas.width))
      small.getContext("2d").drawImage(canvas, 0, 0, small.width, small.height)
      done(small.toDataURL("image/webp", 0.5))
    })
  })
}
