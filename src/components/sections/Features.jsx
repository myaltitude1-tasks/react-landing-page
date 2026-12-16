import { ChartNoAxesCombined, Database, History, ListChecks, Workflow } from 'lucide-react'
import qualityRaw from '../../assets/illustrations/quality-gauge-light.svg?raw'
import { features } from '../../data/features.js'
import IconTile from '../ui/IconTile.jsx'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const icons = { Database, History, ListChecks, Workflow }

export default function Features() {
  return (
    <section id="product" aria-labelledby="product-title" className="surface-white section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="product-title"
            eyebrow={features.eyebrow}
            title={features.title}
            description={features.description}
          />
        </Reveal>
        <div className="mt-12 grid items-stretch gap-6 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <Reveal className="grid gap-4 sm:grid-cols-2">
            {features.items.map(({ id, title, description, icon }) => (
              <article
                key={id}
                className="group rounded-card border border-transparent bg-mist-50 p-6 transition-[transform,box-shadow,border-color,background-color] duration-[250ms] ease-nv hover:-translate-y-1 hover:border-flux-600/30 hover:bg-white hover:shadow-lift focus-within:-translate-y-1 focus-within:border-flux-600/30 focus-within:bg-white focus-within:shadow-lift"
              >
                <IconTile
                  icon={icons[icon]}
                  className="group-hover:bg-flux-600 group-hover:text-white group-focus-within:bg-flux-600 group-focus-within:text-white"
                />
                <h3 className="mt-5">{title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-text-body sm:text-base">
                  {description}
                </p>
              </article>
            ))}
          </Reveal>
          <Reveal
            className="flex min-w-0 flex-col justify-center rounded-card bg-mist-100 p-6 sm:p-8"
            delay={0.08}
          >
            <div className="flex items-start gap-4">
              <IconTile icon={ChartNoAxesCombined} />
              <div>
                <h3>{features.spotlight.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-text-body sm:text-base">
                  {features.spotlight.description}
                </p>
              </div>
            </div>
            <InlineSvg
              raw={qualityRaw}
              label="Sample data quality summary"
              className="mx-auto mt-5 w-full max-w-[520px]"
            />
            <p className="mt-3 text-center text-sm text-text-muted">{features.spotlight.caption}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
