import { ArrowRight, Building2, MapPin, Phone } from 'lucide-react'
import { contact } from '../../data/contact.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Contact() {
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

        <Reveal className="mt-9 lg:mt-12">
          <div className="mx-auto flex max-w-5xl flex-col gap-7 rounded-3xl border border-mist-200 bg-white p-5 shadow-lift sm:p-8 lg:flex-row lg:items-start lg:justify-between lg:p-10">
            <div className="max-w-sm">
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
              <Button href="#cta" variant="primary-light" className="mt-6">
                {contact.action}
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>

            <div className="grid w-full gap-4 sm:grid-cols-2 lg:max-w-2xl">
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
          </div>
        </Reveal>
      </div>
    </section>
  )
}
