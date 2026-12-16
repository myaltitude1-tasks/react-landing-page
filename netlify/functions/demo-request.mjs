import { createDemoRequestHandler } from '../../server/demo-request.js'

const handleDemoRequest = createDemoRequestHandler()
const baseHeaders = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
}

export async function handler(event) {
  const body = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64') : (event.body ?? '')
  const result = await handleDemoRequest({
    method: event.httpMethod,
    headers: event.headers,
    body,
  })

  return {
    statusCode: result.statusCode,
    headers: { ...baseHeaders, ...result.headers },
    body: JSON.stringify(result.body),
  }
}
