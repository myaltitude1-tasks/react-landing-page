import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="surface-paper section-pad"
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
        <Reveal className="mt-10 grid gap-5 sm:grid-cols-2 xl:mt-14 xl:grid-cols-3 xl:gap-6">
          {testimonials.items.map(({ id, image, quote, role }) => (
            <figure key={id} className="card-line flex h-full flex-col p-6 sm:p-7">
              <span className="grid size-10 place-items-center rounded-full bg-sun text-ink" aria-hidden="true">
                <Quote size={20} strokeWidth={2.25} />
              </span>
              <blockquote className="mt-5 flex-1 text-base leading-[1.7] text-ink">
                “{quote}”
              </blockquote>
              <figcaption className="ticket-perf mt-6 flex items-center gap-3 pt-4 font-display text-sm font-bold text-ink">
                <img
                  src={image}
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                  className="size-12 shrink-0 rounded-full border-2 border-ink object-cover"
                />
                <span>{role}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
