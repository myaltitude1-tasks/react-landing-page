import { useState } from 'react'
import { Building2, MapPin, Phone, Send } from 'lucide-react'
import { contact } from '../../data/contact.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const emptyFields = { name: '', email: '', company: '', message: '' }
const statusColors = {
  sending: 'text-text-muted',
  success: 'text-success-700',
  error: 'text-danger-700',
}

export default function Contact() {
  const [fields, setFields] = useState(emptyFields)
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const isSubmitting = status === 'sending'

  function updateField(event) {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
    if (status !== 'sending') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const website = form.elements.namedItem('website')?.value || ''
    setStatus('sending')
    setStatusMessage(contact.sending)

    try {
      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, website }),
      })
      const result = await response.json()
      if (!response.ok || !result?.ok) throw new Error('Contact form was not accepted.')
      setStatus('success')
      setStatusMessage(result.message || contact.success)
      setFields(emptyFields)
    } catch {
      setStatus('error')
      setStatusMessage(contact.failure)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="surface-light section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow={contact.eyebrow}
            title={contact.title}
            description={contact.description}
          />
        </Reveal>

        <div className="mx-auto mt-9 grid max-w-6xl items-start gap-6 lg:mt-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="grid content-start gap-4">
            <div className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3 text-flux-600">
                <Building2 size={20} aria-hidden="true" />
                <p className="font-display text-sm font-semibold uppercase tracking-[0.12em]">
                  Company information
                </p>
              </div>
              <p className="mt-5 text-sm text-text-muted">Founder</p>
              <p className="mt-1 font-display text-lg font-semibold text-text-strong">
                {contact.founder}
              </p>
              <p className="mt-2 text-sm text-text-body">Founded {contact.founded}</p>
            </div>

            <div className="grid gap-4">
              {contact.offices.map((office) => (
                <article key={office.id} className="rounded-2xl bg-mist-50 p-5 sm:p-6">
                  <p className="eyebrow">{office.label}</p>
                  <h3 className="mt-3 text-base">{office.company}</h3>
                  <div className="mt-4 flex items-start gap-2.5 text-sm leading-[1.65] text-text-body">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-flux-600"
                      aria-hidden="true"
                    />
                    <address className="not-italic">
                      {office.address.map((line) => (
                        <span className="block" key={line}>
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                  <p className="mt-3 flex items-center gap-2.5 text-sm text-text-body">
                    <Phone size={16} className="shrink-0 text-flux-600" aria-hidden="true" />
                    <span>{office.phone}</span>
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
          <form
            onSubmit={submit}
            aria-busy={isSubmitting}
            aria-label="Contact form"
            className="grid gap-5 rounded-3xl border border-mist-200 bg-white p-5 shadow-lift sm:p-8"
          >
            <div>
              <h3 className="text-xl">{contact.formTitle}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-text-muted">
                {contact.formDescription}
              </p>
            </div>
            <div aria-hidden="true" className="absolute -left-[10000px] top-auto size-px overflow-hidden">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label htmlFor="contact-name" className="grid content-start gap-2 text-sm font-semibold text-text-strong">
                {contact.nameLabel} <span aria-hidden="true">*</span>
                <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={80} value={fields.name} onChange={updateField} className="min-h-12 w-full rounded-button border border-mist-200 bg-white px-4 py-3 text-base font-normal text-text-strong focus:border-flux-600 focus-visible:outline-flux-600" />
              </label>
              <label htmlFor="contact-email" className="grid content-start gap-2 text-sm font-semibold text-text-strong">
                {contact.emailLabel} <span aria-hidden="true">*</span>
                <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={fields.email} onChange={updateField} className="min-h-12 w-full rounded-button border border-mist-200 bg-white px-4 py-3 text-base font-normal text-text-strong focus:border-flux-600 focus-visible:outline-flux-600" />
              </label>
            </div>
            <label htmlFor="contact-company" className="grid content-start gap-2 text-sm font-semibold text-text-strong">
              {contact.companyLabel}
              <input id="contact-company" name="company" type="text" autoComplete="organization" maxLength={120} value={fields.company} onChange={updateField} className="min-h-12 w-full rounded-button border border-mist-200 bg-white px-4 py-3 text-base font-normal text-text-strong focus:border-flux-600 focus-visible:outline-flux-600" />
            </label>
            <label htmlFor="contact-message" className="grid content-start gap-2 text-sm font-semibold text-text-strong">
              {contact.messageLabel} <span aria-hidden="true">*</span>
              <textarea id="contact-message" name="message" required minLength={10} maxLength={500} rows={5} value={fields.message} onChange={updateField} placeholder={contact.messagePlaceholder} className="w-full resize-y rounded-button border border-mist-200 bg-white px-4 py-3 text-base font-normal leading-[1.6] text-text-strong placeholder:text-text-muted focus:border-flux-600 focus-visible:outline-flux-600" />
            </label>
            <div>
              <Button as="button" type="submit" variant="primary-light" disabled={isSubmitting} className="disabled:cursor-wait disabled:opacity-70">
                {isSubmitting ? contact.sending : contact.submit}
                {!isSubmitting && <Send size={17} aria-hidden="true" />}
              </Button>
              <p role="status" aria-live="polite" className={`mt-3 min-h-6 text-sm ${statusColors[status] || 'text-text-muted'}`}>
                {statusMessage}
              </p>
              <p className="text-xs leading-[1.6] text-text-muted">{contact.note}</p>
            </div>
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
