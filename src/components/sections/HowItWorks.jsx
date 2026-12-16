import routeRaw from '../../assets/illustrations/route-stages-night.svg?raw'
import { howItWorks, steps } from '../../data/steps.js'
import { stageStyles } from '../../lib/stageStyles.js'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="surface-night bg-grid-night section-pad"
    >
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="how-it-works-title"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
            description={howItWorks.description}
          />
        </Reveal>
        <Reveal className="mt-12 lg:mt-16">
          {/* lg and up: the route illustration (decorative). The list below stays for screen readers. */}
          <InlineSvg raw={routeRaw} className="mx-auto hidden w-full max-w-[1120px] lg:block" />
          <ol className="relative mx-auto grid max-w-lg gap-5 lg:sr-only">
            <span
              className="absolute bottom-6 left-[21px] top-6 w-1 rounded-full bg-ink-600 lg:hidden"
              aria-hidden="true"
            />
            {steps.map(({ id, number, title, description }) => (
              <li key={id} className="relative flex items-center gap-4">
                <span
                  className={`relative flex size-11 shrink-0 items-center justify-center rounded-full border-[5px] bg-ink font-display text-base font-extrabold text-on-night ${stageStyles[id].ring}`}
                >
                  {number}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p className="mt-1 text-sm text-on-night-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-sm text-on-night-muted">{howItWorks.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
