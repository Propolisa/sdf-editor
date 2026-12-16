import { defineBoot } from '#q-app/wrappers'
import { report } from 'src/lib/errors.js'

const messageOf = (e) => e?.message ?? String(e)

export default defineBoot(({ app, router }) => {
  app.config.errorHandler = (e) => report(messageOf(e), e)
  router.onError((e) => report(messageOf(e), e))
  addEventListener('error', (event) => report(messageOf(event.error ?? event.message)))
  addEventListener('unhandledrejection', (event) => report(messageOf(event.reason)))
})
