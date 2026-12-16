import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cta } from '../../data/cta.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

const messageColors = {
  invalid: 'text-vermilion-400',
  sending: 'text-on-night-muted',
  success: 'text-emerald-400',
  error: 'text-vermilion-400',
}

export default function Cta() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')
  const isSubmitting = status === 'sending'

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const emailField = form.elements.namedItem('email')
    const websiteField = form.elements.namedItem('website')

    if (!emailField.validity.valid) {
      setStatus('invalid')
      setMessage(cta.invalid)
      emailField.focus()
      return
    }

    setStatus('sending')
    setMessage(cta.sending)

    try {
      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailField.value.trim(), website: websiteField.value }),
      })
      const result = await response.json()
      if (!response.ok || !result?.ok) throw new Error('Demo request was not accepted.')

      setStatus('success')
      setMessage(result.message || cta.success)
      setEmail('')
      websiteField.value = ''
    } catch {
      setStatus('error')
      setMessage(cta.failure)
    }
  }

  return (
    <section id="cta" aria-labelledby="cta-title" className="surface-paper section-pad">
      <div className="container-nv">
        <Reveal>
          <div className="surface-night relative isolate overflow-hidden rounded-panel border-2 border-ink px-5 pb-28 pt-14 sm:px-12 sm:pt-16 lg:px-20 lg:pt-20">
            <div
              className="bg-bundle-night pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28"
              aria-hidden="true"
            />
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow mb-4">{cta.eyebrow}</p>
              <h2 id="cta-title">{cta.title}</h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-[1.65] text-on-night-muted sm:text-lg">
                {cta.description}
              </p>
              <form
                noValidate
                onSubmit={submit}
                aria-busy={isSubmitting}
                className="mx-auto mt-8 max-w-xl text-left"
                aria-label="Demo email form"
              >
                <label htmlFor="demo-email" className="sr-only">
                  {cta.label}
                </label>
                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] top-auto size-px overflow-hidden"
                >
                  <label htmlFor="demo-website">Leave this field empty</label>
                  <input
                    id="demo-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="demo-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (!isSubmitting) {
                        setStatus('idle')
                        setMessage('')
                      }
                    }}
                    placeholder={cta.placeholder}
                    aria-invalid={status === 'invalid'}
                    aria-describedby="email-message email-note"
                    className="min-h-12 w-full min-w-0 flex-1 rounded-button border-2 border-ink-500 bg-ink-800 px-4 py-3 text-base text-on-night placeholder:text-on-night-muted focus:border-cobalt-300"
                  />
                  <Button
                    as="button"
                    type="submit"
                    variant="sun"
                    disabled={isSubmitting}
                    className="shrink-0 disabled:cursor-wait disabled:opacity-70"
                  >
                    {isSubmitting ? cta.sendingButton : cta.button}
                    {!isSubmitting && <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />}
                  </Button>
                </div>
                <p
                  id="email-message"
                  role="status"
                  aria-live="polite"
                  className={`mt-3 min-h-6 text-sm ${messageColors[status] || 'text-on-night-muted'}`}
                >
                  {message}
                </p>
                <p id="email-note" className="mt-1 text-center text-sm text-on-night-muted">
                  {cta.note}
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
