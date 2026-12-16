import { Database, History, Workflow } from 'lucide-react'
import problemRaw from '../../assets/illustrations/sources-scattered-light.svg?raw'
import { problem } from '../../data/problem.js'
import IconTile from '../ui/IconTile.jsx'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const icons = { Database, History, Workflow }

export default function Problem() {
  return (
    <section id="about" aria-labelledby="problem-title" className="surface-concrete section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="problem-title"
            eyebrow={problem.eyebrow}
            title={problem.title}
            description={problem.description}
          />
        </Reveal>
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <InlineSvg raw={problemRaw} className="mx-auto w-full max-w-[540px]" />
          </Reveal>
          <Reveal className="grid gap-4" delay={0.08}>
            {problem.items.map(({ id, title, description, icon, stage }) => (
              <article key={id} className="card-line flex items-start gap-4 p-5 sm:p-6">
                <IconTile icon={icons[icon]} stage={stage} />
                <div className="min-w-0">
                  <h3>{title}</h3>
                  <p className="mt-2 text-sm leading-[1.65] sm:text-base">{description}</p>
                </div>
              </article>
            ))}
            <p className="pt-2 font-display text-lg font-bold text-ink">{problem.closing}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
