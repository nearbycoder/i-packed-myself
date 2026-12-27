// Keep fixture servers private to a test process. BASE_URL can point to a
// published build to run exactly the same checks after a deployment.
import { once } from 'node:events'
export async function serveForTests() {
  if (process.env.BASE_URL) return () => {}
  process.env.PORT = '0'
  const { server } = await import('./serve.mjs')
  if (!server.listening) await once(server, 'listening')
  process.env.BASE_URL = 'http://127.0.0.1:' + server.address().port + '/i-packed-myself/'
  return () => {
    server.close()
    server.closeAllConnections()
  }
}
