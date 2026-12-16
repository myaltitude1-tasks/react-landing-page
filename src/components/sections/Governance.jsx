import { Check } from 'lucide-react'
import boardRaw from '../../assets/illustrations/run-board-night.svg?raw'
import { governance } from '../../data/governance.js'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Governance() {
  return (
    <section
      id="governance"
      aria-labelledby="governance-title"
      className="surface-night bg-grid-night section-pad"
    >
      <div className="container-nv grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="governance-title"
            eyebrow={governance.eyebrow}
            title={governance.title}
            description={governance.description}
          />
          <ul className="mt-8 grid gap-4">
            {governance.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-on-night-muted">
                <Check
                  size={21}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="min-w-0" delay={0.08}>
          {/* The board's text needs about 440 px of width, so it is hidden on phones. */}
          <InlineSvg
            raw={boardRaw}
            label="Sample run history board"
            className="mx-auto hidden w-full max-w-[600px] sm:block"
          />
          <p className="mt-4 text-center text-sm text-on-night-muted sm:mt-3">{governance.caption}</p>
        </Reveal>
      </div>
    </section>
  )
}
