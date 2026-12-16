import { isValidEmail, sendDemoEmail } from './email.js'

export const DEMO_REQUEST_PATH = '/api/demo-request'
export const MAX_REQUEST_BYTES = 4096

const SUCCESS_MESSAGE = 'Thanks — your demo request has been received. We’ll be in touch soon.'
const FAILURE_MESSAGE = 'We couldn’t send your request right now. Please try again in a moment.'

const CONTACT_SUCCESS_MESSAGE = 'Thanks for reaching out. Your message has been received.'

function getHeader(headers, name) {
  const target = name.toLowerCase()
  const entry = Object.entries(headers ?? {}).find(([key]) => key.toLowerCase() === target)
  const value = entry?.[1]
  return Array.isArray(value) ? value[0] : value
}

function payloadSize(body) {
  if (typeof body === 'string' || Buffer.isBuffer(body)) return Buffer.byteLength(body)
  if (body === undefined || body === null) return 0
  try {
    return Buffer.byteLength(JSON.stringify(body))
  } catch {
    return MAX_REQUEST_BYTES + 1
  }
}

function parsePayload(body) {
  if (Buffer.isBuffer(body)) body = body.toString('utf8')
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return null
    }
  }
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null
}

function isSameOrigin(headers) {
  const origin = getHeader(headers, 'origin')
  if (!origin) return true

  const forwardedHost = getHeader(headers, 'x-forwarded-host')
  const requestHost = (forwardedHost || getHeader(headers, 'host') || '').split(',')[0].trim()
  if (!requestHost) return false

  const forwardedProtocol = getHeader(headers, 'x-forwarded-proto')
  const isLocalHost =
    requestHost.startsWith('localhost') ||
    requestHost.startsWith('127.') ||
    requestHost.startsWith('[::1]')
  const requestProtocol = (forwardedProtocol || (isLocalHost ? 'http' : 'https'))
    .split(',')[0]
    .trim()
    .replace(/:$/, '')

  try {
    const originUrl = new URL(origin)
    const requestUrl = new URL(`${requestProtocol}://${requestHost}`)
    return originUrl.origin.toLowerCase() === requestUrl.origin.toLowerCase()
  } catch {
    return false
  }
}

export function createDemoRequestHandler({
  sendEmail = sendDemoEmail,
  env = process.env,
  logger = console,
} = {}) {
  return async function handleDemoRequest({ method, headers = {}, body } = {}) {
    if (method !== 'POST') {
      return {
        statusCode: 405,
        body: { ok: false, message: 'Method not allowed.' },
        headers: { allow: 'POST' },
      }
    }

    const contentType = getHeader(headers, 'content-type') || ''
    if (!contentType.toLowerCase().startsWith('application/json')) {
      return { statusCode: 415, body: { ok: false, message: 'Send a JSON request.' } }
    }

    const contentLength = Number(getHeader(headers, 'content-length') || 0)
    if (contentLength > MAX_REQUEST_BYTES || payloadSize(body) > MAX_REQUEST_BYTES) {
      return { statusCode: 413, body: { ok: false, message: 'Request is too large.' } }
    }

    if (!isSameOrigin(headers)) {
      return { statusCode: 403, body: { ok: false, message: 'Request origin was not accepted.' } }
    }

    const payload = parsePayload(body)
    if (!payload) {
      return { statusCode: 400, body: { ok: false, message: 'Please submit a valid request.' } }
    }

    // Quietly accept bot submissions, but never send mail when the honeypot is filled.
    if (typeof payload.website === 'string' && payload.website.trim()) {
      return { statusCode: 200, body: { ok: true, message: SUCCESS_MESSAGE } }
    }

    const email = typeof payload.email === 'string' ? payload.email.trim() : ''
    if (!isValidEmail(email)) {
      return {
        statusCode: 400,
        body: { ok: false, message: 'Please enter a valid email address.' },
      }
    }

    let contactDetails
    const hasContactFields = ['name', 'company', 'message'].some((field) => field in payload)
    if (hasContactFields) {
      const name = typeof payload.name === 'string' ? payload.name.trim() : ''
      const company = typeof payload.company === 'string' ? payload.company.trim() : ''
      const message = typeof payload.message === 'string' ? payload.message.trim() : ''
      if (!name || name.length > 80 || company.length > 120 || message.length < 10 || message.length > 500) {
        return {
          statusCode: 400,
          body: { ok: false, message: 'Please enter your name and a message of 10 to 500 characters.' },
        }
      }
      contactDetails = { name, company, message }
    }

    try {
      await sendEmail(email, env, contactDetails)
      return {
        statusCode: 200,
        body: { ok: true, message: contactDetails ? CONTACT_SUCCESS_MESSAGE : SUCCESS_MESSAGE },
      }
    } catch (error) {
      logger.error('[demo-request] Email delivery failed', {
        code: error?.code || 'EMAIL_DELIVERY_ERROR',
        responseCode: error?.responseCode,
        command: error?.command,
      })
      return { statusCode: 503, body: { ok: false, message: FAILURE_MESSAGE } }
    }
  }
}
