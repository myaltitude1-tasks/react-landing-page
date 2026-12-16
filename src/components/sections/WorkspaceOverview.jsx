import { Database, History, Workflow } from 'lucide-react'
import { overview } from '../../data/overview.js'
import IconTile from '../ui/IconTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const moduleIcons = { Database, Workflow, History }
const moduleStages = ['extract', 'transform', 'load']

export default function WorkspaceOverview() {
  return (
    <section id="workspace" aria-labelledby="workspace-title" className="surface-paper section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="workspace-title"
            eyebrow={overview.eyebrow}
            title={overview.title}
            description={overview.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {overview.modules.map(({ id, icon, title, description, details }, index) => (
            <Reveal key={id} delay={index * 0.06}>
              <article className="card-line flex h-full flex-col p-6 sm:p-7">
                <IconTile icon={moduleIcons[icon]} stage={moduleStages[index]} />
                <h3 className="mt-5">{title}</h3>
                <p className="mt-2 text-sm leading-[1.7] sm:text-base">{description}</p>
                <ul className="ticket-perf mt-5 grid gap-2 pt-4">
                  {details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-muted">
                      <span
                        className="mt-2 size-2 shrink-0 rounded-full border-2 border-ink bg-white"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
