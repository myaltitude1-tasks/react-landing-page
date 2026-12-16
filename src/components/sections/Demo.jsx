import { Check } from 'lucide-react'
import workspaceRaw from '../../assets/illustrations/workspace-preview-light.svg?raw'
import { demo } from '../../data/demo.js'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

// The visual is deliberately a single child so a tier-specific demo can replace it later.
function DemoVisual() {
  return <InlineSvg raw={workspaceRaw} label="Sample NuVique workspace" className="w-full" />
}

export default function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="surface-mist section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="demo-title"
            eyebrow={demo.eyebrow}
            title={demo.title}
            description={demo.description}
          />
        </Reveal>
        <Reveal className="mt-10 lg:mt-14">
          <div className="mx-auto max-w-[1040px] overflow-hidden rounded-3xl border border-mist-200 bg-white p-2 shadow-lift sm:p-4 lg:p-6">
            <DemoVisual />
          </div>
          <div className="mx-auto mt-5 flex max-w-[1040px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm font-semibold text-text-strong">{demo.caption}</p>
            <p className="text-sm text-text-muted">{demo.note}</p>
          </div>
          <ul className="mx-auto mt-7 grid max-w-[1040px] gap-3 sm:grid-cols-3 sm:gap-6">
            {demo.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-[1.65] text-text-body"
              >
                <Check
                  size={18}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-flux-600"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
