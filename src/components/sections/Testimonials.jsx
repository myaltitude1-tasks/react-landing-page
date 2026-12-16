import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="surface-light section-pad"
    >
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="testimonials-title"
            eyebrow={testimonials.eyebrow}
            title={testimonials.title}
            description={testimonials.description}
          />
        </Reveal>
        <Reveal className="mt-10 grid gap-5 sm:grid-cols-2 xl:mt-14 xl:grid-cols-3">
          {testimonials.items.map(({ id, initials, quote, role }) => (
            <figure
              key={id}
              className="flex h-full flex-col rounded-card border border-mist-200 bg-white p-6 shadow-card sm:p-7"
            >
              <Quote size={24} className="text-flux-600" aria-hidden="true" />
              <blockquote className="mt-5 flex-1 text-base leading-[1.7] text-text-strong">
                “{quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-mist-200 pt-4 text-sm font-semibold text-text-body">
                <span
                  className="grid size-12 shrink-0 place-items-center rounded-full border border-flux-600/20 bg-gradient-to-br from-flux-400/20 to-cyan-400/10 font-display text-xs font-semibold text-flux-700"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <span>
                  {role}
                  <span className="mt-1 block text-xs font-normal text-text-muted">
                    Illustrative persona
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
