import { ArrowRight, ChartNoAxesCombined, Code2, Database, ShieldCheck } from 'lucide-react'
import { useCases } from '../../data/useCases.js'
import IconTile from '../ui/IconTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const icons = { ChartNoAxesCombined, Code2, Database, ShieldCheck }

export default function UseCases() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-title" className="surface-white section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="use-cases-title"
            eyebrow={useCases.eyebrow}
            title={useCases.title}
            description={useCases.description}
          />
        </Reveal>
        <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4">
          {useCases.items.map(({ id, title, description, icon }) => (
            <article
              key={id}
              className="group flex flex-col rounded-card border border-transparent bg-mist-50 p-6 transition-[transform,box-shadow,border-color,background-color] duration-[250ms] ease-nv hover:-translate-y-1 hover:border-flux-600/30 hover:bg-white hover:shadow-lift focus-within:-translate-y-1 focus-within:border-flux-600/30 focus-within:bg-white focus-within:shadow-lift sm:p-7"
            >
              <IconTile
                icon={icons[icon]}
                className="group-hover:bg-flux-600 group-hover:text-white group-focus-within:bg-flux-600 group-focus-within:text-white"
              />
              <h3 className="mt-6">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-[1.65] text-text-body sm:text-base">
                {description}
              </p>
              <a
                href="#how-it-works"
                className="nv-underline mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-flux-600"
              >
                {useCases.link}
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
