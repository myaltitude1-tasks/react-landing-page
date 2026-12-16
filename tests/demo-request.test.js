import test from 'node:test'
import assert from 'node:assert/strict'
import nodemailer from 'nodemailer'
import { buildDemoEmail, readSmtpConfig } from '../server/email.js'
import { createDemoRequestHandler } from '../server/demo-request.js'
import { handler as netlifyHandler } from '../netlify/functions/demo-request.mjs'

const sameOriginHeaders = {
  'content-type': 'application/json',
  origin: 'https://nuvique.net',
  host: 'nuvique.net',
}

function createTestHandler(sendEmail = async () => {}) {
  return createDemoRequestHandler({ sendEmail, logger: { error() {} } })
}

test('valid same-origin demo request sends one email and returns success', async () => {
  const sent = []
  const handler = createTestHandler(async (email) => sent.push(email))
  const result = await handler({
    method: 'POST',
    headers: sameOriginHeaders,
    body: JSON.stringify({ email: 'visitor@example.com' }),
  })

  assert.equal(result.statusCode, 200)
  assert.equal(result.body.ok, true)
  assert.deepEqual(sent, ['visitor@example.com'])
})

test('invalid email is rejected without sending mail', async () => {
  const sent = []
  const handler = createTestHandler(async (email) => sent.push(email))
  const result = await handler({
    method: 'POST',
    headers: sameOriginHeaders,
    body: { email: 'not-an-email' },
  })

  assert.equal(result.statusCode, 400)
  assert.deepEqual(sent, [])
})

test('honeypot submissions receive a quiet success without sending mail', async () => {
  const sent = []
  const handler = createTestHandler(async (email) => sent.push(email))
  const result = await handler({
    method: 'POST',
    headers: sameOriginHeaders,
    body: { email: 'bot@example.com', website: 'filled by bot' },
  })

  assert.equal(result.statusCode, 200)
  assert.deepEqual(sent, [])
})

test('cross-origin submissions are rejected', async () => {
  const sent = []
  const handler = createTestHandler(async (email) => sent.push(email))
  const result = await handler({
    method: 'POST',
    headers: { ...sameOriginHeaders, origin: 'https://attacker.example' },
    body: { email: 'visitor@example.com' },
  })

  assert.equal(result.statusCode, 403)
  assert.deepEqual(sent, [])
})

test('wrong methods, wrong content type and oversized requests are rejected', async () => {
  const handler = createTestHandler()
  const get = await handler({ method: 'GET', headers: sameOriginHeaders })
  const form = await handler({
    method: 'POST',
    headers: { ...sameOriginHeaders, 'content-type': 'application/x-www-form-urlencoded' },
    body: 'email=visitor%40example.com',
  })
  const large = await handler({
    method: 'POST',
    headers: sameOriginHeaders,
    body: { email: 'visitor@example.com', other: 'x'.repeat(5000) },
  })

  assert.equal(get.statusCode, 405)
  assert.equal(form.statusCode, 415)
  assert.equal(large.statusCode, 413)
})

test('SMTP delivery errors return a safe retry message', async () => {
  const handler = createTestHandler(async () => {
    throw Object.assign(new Error('private server detail'), { code: 'ECONNECTION' })
  })
  const result = await handler({
    method: 'POST',
    headers: sameOriginHeaders,
    body: { email: 'visitor@example.com' },
  })

  assert.equal(result.statusCode, 503)
  assert.equal(result.body.ok, false)
  assert.doesNotMatch(result.body.message, /private server detail/)
})

test('SMTP message is HTML plus a plain-text alternative with a safe Reply-To', () => {
  const config = readSmtpConfig({
    SMTP_USER: 'website@example.com',
    SMTP_PASS: 'test-secret',
    DEMO_TO: 'team@example.com',
  })
  const message = buildDemoEmail(
    'first&last@example.com',
    config,
    new Date('2026-12-16T00:00:00.000Z'),
  )

  assert.equal(message.to, 'team@example.com')
  assert.equal(message.replyTo, 'first&last@example.com')
  assert.match(message.text, /first&last@example\.com/)
  assert.match(message.html, /first&amp;last@example\.com/)
  assert.match(message.html, /mailto:first%26last%40example\.com/)
})

test('Nodemailer serializes the notification as multipart MIME with HTML and plain text', async () => {
  const config = readSmtpConfig({
    SMTP_USER: 'website@example.com',
    SMTP_PASS: 'test-secret',
    DEMO_TO: 'team@example.com',
  })
  const transport = nodemailer.createTransport({
    streamTransport: true,
    buffer: true,
    newline: 'unix',
  })
  const info = await transport.sendMail(
    buildDemoEmail('visitor@example.com', config, new Date('2026-12-16T00:00:00.000Z')),
  )
  const mime = info.message.toString()

  assert.ok(mime.toLowerCase().includes('content-type: multipart/alternative'))
  assert.ok(mime.toLowerCase().includes('content-type: text/plain'))
  assert.ok(mime.toLowerCase().includes('content-type: text/html'))
})

test('Netlify function adapter returns the shared handler response', async () => {
  const response = await netlifyHandler({
    httpMethod: 'POST',
    headers: sameOriginHeaders,
    body: JSON.stringify({ email: 'bot@example.com', website: 'filled by bot' }),
    isBase64Encoded: false,
  })

  assert.equal(response.statusCode, 200)
  assert.equal(response.headers['cache-control'], 'no-store')
  assert.equal(JSON.parse(response.body).ok, true)
})

test('SMTP setup rejects missing credentials', () => {
  assert.throws(() => readSmtpConfig({}), /SMTP_USER and SMTP_PASS are required/)
})
