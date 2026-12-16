import nodemailer from 'nodemailer'

export const DEFAULT_DEMO_RECIPIENT = 'sugadevstu@gmail.com'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email) {
  return typeof email === 'string' && email.length <= 254 && EMAIL_PATTERN.test(email)
}

export function readSmtpConfig(env = process.env) {
  const port = Number(env.SMTP_PORT || 465)
  const host = env.SMTP_HOST?.trim() || 'smtp.gmail.com'
  const user = env.SMTP_USER?.trim()
  const pass = env.SMTP_PASS
  const to = env.DEMO_TO?.trim() || DEFAULT_DEMO_RECIPIENT
  const secureValue = env.SMTP_SECURE?.trim().toLowerCase()
  const secure = secureValue ? ['true', '1', 'yes'].includes(secureValue) : port === 465

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('SMTP_PORT must be a valid TCP port.')
  }
  if (secureValue && !['true', '1', 'yes', 'false', '0', 'no'].includes(secureValue)) {
    throw new Error('SMTP_SECURE must be true or false.')
  }
  if (!user || !pass) {
    throw new Error('SMTP_USER and SMTP_PASS are required to send demo requests.')
  }
  if (!isValidEmail(to)) {
    throw new Error('DEMO_TO must be a valid email address.')
  }

  const from = env.MAIL_FROM?.trim() || {
    name: 'NuVique demo requests',
    address: user,
  }

  return { host, port, secure, user, pass, to, from }
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export function buildDemoEmail(email, { to, from }, receivedAt = new Date(), details = {}) {
  const safeEmail = escapeHtml(email)
  const safeDate = escapeHtml(receivedAt.toISOString())
  const mailto = encodeURIComponent(email)
  const isContact = Boolean(details.message)
  const safeName = escapeHtml(details.name || '')
  const safeCompany = escapeHtml(details.company || '')
  const safeMessage = escapeHtml(details.message || '')
    .replaceAll('\r\n', '\n')
    .replaceAll('\r', '\n')
    .replaceAll('\n', '<br>')
  const messageText = isContact
    ? [
        `Name: ${details.name}`,
        ...(details.company ? [`Company: ${details.company}`] : []),
        'Message:',
        details.message,
        '',
      ]
    : []
  const messageRows = isContact
    ? `<tr><td style="padding:14px 0;border-top:1px solid #e5e7eb;color:#6b7280;font-size:14px">Name</td><td style="padding:14px 0;border-top:1px solid #e5e7eb;text-align:right;color:#111827;font-size:14px">${safeName}</td></tr>
          ${details.company ? `<tr><td style="padding:14px 0;border-top:1px solid #e5e7eb;color:#6b7280;font-size:14px">Company</td><td style="padding:14px 0;border-top:1px solid #e5e7eb;text-align:right;color:#111827;font-size:14px">${safeCompany}</td></tr>` : ''}
          <tr><td colspan="2" style="padding:14px 0;border-top:1px solid #e5e7eb;color:#6b7280;font-size:14px">Message<br><span style="display:block;margin-top:8px;color:#111827;line-height:1.6">${safeMessage}</span></td></tr>`
    : ''
  const subject = isContact ? 'New NuVique contact message' : 'New NuVique demo request'

  return {
    from,
    to,
    replyTo: email,
    subject,
    text: [
      isContact
        ? 'A new contact message was submitted on nuvique.net.'
        : 'A new demo request was submitted on nuvique.net.',
      '',
      ...messageText,
      `Email address: ${email}`,
      `Received (UTC): ${receivedAt.toISOString()}`,
      '',
      'Reply directly to this email to contact the requester.',
    ].join('\n'),
    html: `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
  <body style="margin:0;padding:32px;background:#f3f5fa;font-family:Arial,Helvetica,sans-serif;color:#111827">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e1e6f0;border-radius:16px">
      <tr><td style="padding:32px">
        <p style="margin:0 0 12px;color:#526fe0;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase">NuVique · Demo requests</p>
        <h1 style="margin:0 0 12px;color:#111827;font-size:26px;line-height:1.25">${subject}</h1>
        <p style="margin:0 0 24px;color:#4b5563;font-size:15px;line-height:1.6">${isContact ? 'Someone sent a contact message from nuvique.net.' : 'Someone requested a NuVique demo from nuvique.net.'}</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">
          <tr>
            <td style="padding:14px 0;border-top:1px solid #e5e7eb;color:#6b7280;font-size:14px">Email address</td>
            <td style="padding:14px 0;border-top:1px solid #e5e7eb;text-align:right;font-size:14px"><a href="mailto:${mailto}" style="color:#354fb9;font-weight:600">${safeEmail}</a></td>
          </tr>
          ${messageRows}
          <tr>
            <td style="padding:14px 0;border-top:1px solid #e5e7eb;color:#6b7280;font-size:14px">Received (UTC)</td>
            <td style="padding:14px 0;border-top:1px solid #e5e7eb;text-align:right;color:#111827;font-size:14px">${safeDate}</td>
          </tr>
        </table>
        <p style="margin:24px 0 0;color:#6b7280;font-size:13px;line-height:1.6">Reply to this email to contact the requester. This message was generated by the NuVique website.</p>
      </td></tr>
    </table>
  </body>
</html>`,
  }
}

export async function sendDemoEmail(email, env = process.env, details) {
  const config = readSmtpConfig(env)
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  try {
    return await transport.sendMail(buildDemoEmail(email, config, new Date(), details))
  } finally {
    transport.close()
  }
}
