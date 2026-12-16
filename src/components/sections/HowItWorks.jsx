import pipelineRaw from '../../assets/illustrations/pipeline-stages-dark.svg?raw'
import { howItWorks, steps } from '../../data/steps.js'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="surface-dark bg-blueprint-dark section-pad"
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
          <InlineSvg
            raw={pipelineRaw}
            label="Pipeline stages: extract, transform, validate, load"
            className="mx-auto hidden w-full max-w-[1120px] md:block"
          />
          <ol className="mx-auto grid max-w-lg gap-3 md:hidden">
            {steps.map(({ id, number, title, description, color, border, background }) => (
              <li key={id} className="card-dark flex items-center gap-4 p-4">
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full border font-display text-base font-semibold ${color} ${border} ${background}`}
                >
                  {number}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p className="mt-1 text-sm text-text-on-dark-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-7 text-center text-sm text-text-on-dark-muted">{howItWorks.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
