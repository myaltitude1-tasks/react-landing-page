import { DEMO_REQUEST_PATH, MAX_REQUEST_BYTES, createDemoRequestHandler } from './demo-request.js'

function respond(response, statusCode, body, extraHeaders = {}) {
  response.statusCode = statusCode
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.setHeader('cache-control', 'no-store')
  response.setHeader('x-content-type-options', 'nosniff')
  for (const [name, value] of Object.entries(extraHeaders)) response.setHeader(name, value)
  response.end(JSON.stringify(body))
}

async function readRequestBody(request) {
  if (request.body !== undefined) return request.body

  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > MAX_REQUEST_BYTES) {
      request.resume()
      const error = new Error('Request is too large.')
      error.statusCode = 413
      throw error
    }
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

export function createNodeApiHandler(options) {
  const handleDemoRequest = createDemoRequestHandler(options)

  return async function nodeApiHandler(request, response) {
    const pathname = new URL(request.url || '/', 'http://localhost').pathname
    if (pathname !== DEMO_REQUEST_PATH) {
      respond(response, 404, { ok: false, message: 'Not found.' })
      return
    }

    let body
    try {
      body = await readRequestBody(request)
    } catch (error) {
      respond(response, error.statusCode || 400, {
        ok: false,
        message:
          error.statusCode === 413 ? 'Request is too large.' : 'Please submit a valid request.',
      })
      return
    }

    const result = await handleDemoRequest({
      method: request.method,
      headers: request.headers,
      body,
    })
    respond(response, result.statusCode, result.body, result.headers)
  }
}
