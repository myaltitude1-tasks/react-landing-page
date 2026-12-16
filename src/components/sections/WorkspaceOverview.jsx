import { ArrowRight, Database, History, LayoutDashboard, Workflow } from 'lucide-react'
import { overview } from '../../data/overview.js'
import IconTile from '../ui/IconTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const moduleIcons = { Database, Workflow, History }
const architectureIcons = { LayoutDashboard, Workflow, Database }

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

        <Reveal delay={0.08} className="mt-8">
          <div className="surface-dark rounded-3xl border border-ink-600 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow mb-2">Planned architecture</p>
                <h3 className="text-text-on-dark">{overview.architectureTitle}</h3>
              </div>
              <span className="inline-flex min-h-8 w-fit items-center rounded-full border border-signal-400/30 bg-signal-400/10 px-3 text-xs font-semibold text-signal-300">
                Product brief · not deployed
              </span>
            </div>
            <div className="mt-7 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
              {overview.architecture.map(({ title, description, icon }, index) => (
                <div className="contents" key={title}>
                  <article className="rounded-2xl border border-ink-600 bg-ink-900/70 p-5">
                    <IconTile icon={architectureIcons[icon]} />
                    <h4 className="mt-4 font-display text-base font-semibold text-text-on-dark">
                      {title}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.65] text-text-on-dark-muted">
                      {description}
                    </p>
                  </article>
                  {index < overview.architecture.length - 1 && (
                    <div
                      className="hidden items-center justify-center text-flux-400 md:flex"
                      aria-hidden="true"
                    >
                      <ArrowRight size={20} />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-ink-600 pt-5 text-sm leading-[1.7] text-text-on-dark-muted">
              {overview.scopeNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
