const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Serverless email handler (Vercel / Node.js) for POST /api/contact.
 * Required environment variables:
 *   - SUPERVISOR_EMAIL: destination email address (your supervisor's inbox)
 *   - RESEND_API_KEY: API key from https://resend.com
 * Optional:
 *   - CONTACT_FROM_EMAIL: verified sender address (defaults to Resend's sandbox sender)
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' })
    }
  }
  body = body || {}

  // Silently accept honeypot submissions to avoid tipping off bots
  if (body.website) {
    return res.status(200).json({ ok: true })
  }

  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const subject = String(body.subject || '').trim()
  const message = String(body.message || '').trim()

  if (name.length < 2 || !EMAIL_PATTERN.test(email) || subject.length < 3 || message.length < 10) {
    return res.status(400).json({ error: 'Please complete all required fields with valid details.' })
  }

  const supervisorEmail = process.env.SUPERVISOR_EMAIL
  const resendApiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'SysRes Contact Form <onboarding@resend.dev>'

  if (!supervisorEmail || !resendApiKey) {
    return res.status(500).json({
      error: 'Email service is not configured on the server (missing SUPERVISOR_EMAIL or RESEND_API_KEY).',
    })
  }

  const fullSubject = `[SysRes Contact] ${subject}`
  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'Message:',
    message,
  ].join('\n')

  const htmlBody = `
    <div style="font-family: sans-serif; line-height: 1.6; color: #1e293b;">
      <h2 style="color: #0b1f3a; margin-bottom: 12px;">New SysRes Website Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `

  try {
    const providerRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [supervisorEmail],
        reply_to: email,
        subject: fullSubject,
        text: textBody,
        html: htmlBody,
      }),
    })

    if (!providerRes.ok) {
      const errData = await providerRes.json().catch(() => ({}))
      return res.status(502).json({ error: errData.message || 'Email provider rejected the request.' })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ error: 'Failed to reach the email delivery service.' })
  }
}
