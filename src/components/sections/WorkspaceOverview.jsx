import { Database, History, Workflow } from 'lucide-react'
import { overview } from '../../data/overview.js'
import IconTile from '../ui/IconTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const moduleIcons = { Database, Workflow, History }

export default function WorkspaceOverview() {
  return (
    <section id="workspace" aria-labelledby="workspace-title" className="surface-mist section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="workspace-title"
            eyebrow={overview.eyebrow}
            title={overview.title}
            description={overview.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
          {overview.modules.map(({ id, icon, title, description, details }, index) => (
            <Reveal key={id} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-card border border-mist-200 bg-white p-6 shadow-sm sm:p-7">
                <IconTile icon={moduleIcons[icon]} />
                <h3 className="mt-5">{title}</h3>
                <p className="mt-2 text-sm leading-[1.7] text-text-body sm:text-base">
                  {description}
                </p>
                <ul className="mt-5 grid gap-2 border-t border-mist-200 pt-4">
                  {details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-text-muted">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-flux-600"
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
