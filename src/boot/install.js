import { defineBoot } from '#q-app/wrappers'
import { newScene, sceneOf } from 'src/stores/scenes'

// installable with an offline copy, in a build only: the dev server's modules change under it
export default defineBoot(() => {
  if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
  // a scene file opened with the installed editor
  window.launchQueue?.setConsumer(async ({ files }) => {
    const file = await files[0]?.getFile()
    const tree = file && (await sceneOf(file))
    if (tree) newScene(tree, file.name.replace(/\.json$/i, ''))
  })
})
