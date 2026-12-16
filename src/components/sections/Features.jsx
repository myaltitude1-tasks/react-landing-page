import { ChartNoAxesCombined, Database, History, ListChecks, Workflow } from 'lucide-react'
import { features } from '../../data/features.js'
import IconTile from '../ui/IconTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const icons = { Database, History, ListChecks, Workflow }

export default function Features() {
  return (
    <section id="product" aria-labelledby="product-title" className="surface-paper section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="product-title"
            eyebrow={features.eyebrow}
            title={features.title}
            description={features.description}
          />
        </Reveal>
        <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {features.items.map(({ id, title, description, icon, stage }) => (
            <article key={id} className="card-line p-6">
              <IconTile icon={icons[icon]} stage={stage} />
              <h3 className="mt-5">{title}</h3>
              <p className="mt-2 text-sm leading-[1.65] sm:text-base">{description}</p>
            </article>
          ))}
        </Reveal>
        <Reveal className="mt-6 lg:mt-8" delay={0.08}>
          <div className="surface-night relative isolate overflow-hidden rounded-panel border-2 border-ink p-6 sm:p-8 lg:p-10">
            <div
              className="bg-bundle-night pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 opacity-90"
              aria-hidden="true"
            />
            <div className="flex max-w-2xl flex-col gap-5 pb-16 sm:flex-row sm:items-start sm:gap-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-sun text-ink" aria-hidden="true">
                <ChartNoAxesCombined size={23} strokeWidth={1.9} />
              </span>
              <div>
                <h3>{features.spotlight.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] sm:text-base">
                  {features.spotlight.description}
                </p>
                <p className="chip mt-4 bg-sun text-ink">{features.spotlight.caption}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
