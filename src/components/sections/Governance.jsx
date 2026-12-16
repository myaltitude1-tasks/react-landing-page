import { Check } from 'lucide-react'
import auditRaw from '../../assets/illustrations/governance-audit-dark.svg?raw'
import { governance } from '../../data/governance.js'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Governance() {
  return (
    <section
      id="governance"
      aria-labelledby="governance-title"
      className="surface-dark section-pad"
    >
      <div className="container-nv grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="governance-title"
            eyebrow={governance.eyebrow}
            title={governance.title}
            description={governance.description}
            align="left"
          />
          <ul className="mt-8 grid gap-4">
            {governance.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-text-on-dark-muted">
                <Check
                  size={21}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-success-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="min-w-0" delay={0.08}>
          <InlineSvg
            raw={auditRaw}
            label="Sample activity log"
            className="mx-auto w-full max-w-[650px]"
          />
          <p className="mt-3 text-center text-sm text-text-on-dark-muted">{governance.caption}</p>
        </Reveal>
      </div>
    </section>
  )
}
