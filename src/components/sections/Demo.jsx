import { Check } from 'lucide-react'
import { demo } from '../../data/demo.js'
import DemoWorkspace from '../demo/DemoWorkspace.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="surface-concrete section-pad">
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
          <div className="mx-auto max-w-[1040px]">
            <DemoWorkspace />
          </div>
          <div className="mx-auto mt-5 flex max-w-[1040px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="font-display text-sm font-bold text-ink">{demo.caption}</p>
            <p className="text-sm text-muted">{demo.note}</p>
          </div>
          <ul className="mx-auto mt-7 grid max-w-[1040px] gap-3 sm:grid-cols-3 sm:gap-6">
            {demo.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm leading-[1.65] text-body">
                <Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
