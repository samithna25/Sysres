import { useState } from 'react'
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { contact, site } from '../content'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field for automated spam bots
}

function validateForm(values) {
  const errors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.'
  }
  return errors
}

/**
 * Dispatches the contact form either through Web3Forms (if VITE_WEB3FORMS_ACCESS_KEY is set)
 * or to a backend endpoint (VITE_CONTACT_ENDPOINT, defaulting to /api/contact).
 */
async function sendContactMessage(values) {
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  if (web3FormsKey) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3FormsKey,
        name: values.name.trim(),
        email: values.email.trim(),
        replyto: values.email.trim(),
        subject: `[SysRes] ${values.subject.trim()}`,
        from_name: 'SysRes Website Contact Form',
        message: values.message.trim(),
        botcheck: values.website,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Unable to send your message right now.')
    }
    return
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact'
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      website: values.website,
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(
        'The email backend (/api/contact) is not connected yet. Configure /api/contact or VITE_WEB3FORMS_ACCESS_KEY to enable direct delivery.'
      )
    }
    throw new Error(data.error || data.message || 'Unable to send your message right now.')
  }
}

function buildMailtoHref(values) {
  const subject = encodeURIComponent(values.subject || 'Inquiry for SysRes')
  const bodyLines = [
    values.message || '',
    '',
    '---',
    `From: ${values.name || 'Visitor'}`,
    values.email ? `Email: ${values.email}` : '',
  ].filter(Boolean)
  return `mailto:${contact.recipientEmail}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`
}

const inputBaseClass =
  'mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-mute/70 transition-colors focus:border-accent focus:outline-none'

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [serverError, setServerError] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')
    setServerError('')
    try {
      await sendContactMessage(form)
      setSubmittedEmail(form.email.trim())
      setStatus('success')
      setForm(INITIAL_FORM)
      setErrors({})
    } catch (err) {
      setServerError(err.message || 'Failed to send your message. Please try again later.')
      setStatus('error')
    }
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[90rem] px-5 py-14 sm:px-8 lg:py-16">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{contact.heading}</h1>
          <p className="mt-3 text-base leading-relaxed text-mute">{contact.subheading}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-start">
          {/* Left column: Lab details */}
          <div className="rounded-2xl border border-line bg-sky/50 p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-navy">Research Group Details</h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              Messages submitted through the form are routed directly to our supervisor&apos;s inbox.
            </p>

            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent shadow-xs">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-navy">Location</p>
                  <p className="mt-0.5 leading-relaxed text-mute">{site.address}</p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent shadow-xs">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-navy">Email</p>
                  <div className="mt-0.5 flex flex-col gap-1">
                    {contact.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="inline-block w-fit text-accent hover:underline"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent shadow-xs">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-navy">Phone</p>
                  <p className="mt-0.5 text-mute">{site.phone}</p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent shadow-xs">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-navy">Office Hours</p>
                  <p className="mt-0.5 text-mute">{contact.officeHours}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right column: Email form */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-navy">Send an Email</h2>

            {status === 'success' ? (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-bold">Message sent successfully</h3>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                      Thank you for reaching out. Your email has been forwarded to the research group supervisor, and
                      replies will be directed to <span className="font-semibold">{submittedEmail}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-4 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {status === 'error' && serverError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Could not deliver email automatically</p>
                        <p className="mt-1 leading-relaxed">{serverError}</p>
                        <a
                          href={buildMailtoHref(form)}
                          className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                        >
                          <Mail size={14} aria-hidden="true" />
                          <span>Open in your default email client instead</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Honeypot field hidden from real users */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Nimal Perera"
                      aria-invalid={Boolean(errors.name)}
                      className={`${inputBaseClass} ${errors.name ? 'border-red-400' : 'border-line'}`}
                      required
                    />
                    {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBaseClass} ${errors.email ? 'border-red-400' : 'border-line'}`}
                      required
                    />
                    {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-semibold text-navy">
                    Subject <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Brief summary of your inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={`${inputBaseClass} ${errors.subject ? 'border-red-400' : 'border-line'}`}
                    required
                  />
                  {errors.subject && <p className="mt-1 text-xs font-medium text-red-600">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputBaseClass} resize-y ${errors.message ? 'border-red-400' : 'border-line'}`}
                    required
                  />
                  {errors.message && <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-mute">
                    Replies will be sent to the email address you provide above.
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
