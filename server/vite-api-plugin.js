import { DEMO_REQUEST_PATH } from './demo-request.js'
import { createNodeApiHandler } from './node-api-handler.js'

export default function demoApiPlugin() {
  const handler = createNodeApiHandler()
  const attachApiMiddleware = (middlewares) => {
    middlewares.use((request, response, next) => {
      const pathname = new URL(request.url || '/', 'http://localhost').pathname
      if (pathname !== DEMO_REQUEST_PATH) return next()
      handler(request, response).catch(() => {
        if (!response.headersSent) {
          response.statusCode = 500
          response.setHeader('content-type', 'application/json; charset=utf-8')
          response.setHeader('cache-control', 'no-store')
          response.end(
            JSON.stringify({ ok: false, message: 'The request could not be processed.' }),
          )
        }
      })
    })
  }

  return {
    name: 'nuvique-demo-request-api',
    configureServer(server) {
      attachApiMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachApiMiddleware(server.middlewares)
    },
  }
}
