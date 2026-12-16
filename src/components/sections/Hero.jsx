import { motion as Motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import heroRaw from '../../assets/hero/hero-confluence.svg?raw'
import { hero } from '../../data/hero.js'
import { fadeUp, stagger } from '../../lib/motionPresets.js'
import Button from '../ui/Button.jsx'
import CountUp from '../ui/CountUp.jsx'
import InlineSvg from '../ui/InlineSvg.jsx'
import Reveal from '../ui/Reveal.jsx'
import SourceStrip from '../ui/SourceStrip.jsx'

export default function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="surface-dark-deep relative isolate overflow-hidden"
    >
      <div className="bg-dots-dark absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="bg-glow-blue nv-drift pointer-events-none absolute -right-44 -top-32 -z-10 size-[min(85vw,850px)]"
        aria-hidden="true"
      />
      <div
        className="bg-glow-amber nv-drift pointer-events-none absolute -bottom-48 -left-48 -z-10 size-[min(80vw,750px)] opacity-70"
        aria-hidden="true"
      />
      <div className="container-nv grid items-center gap-9 pb-16 pt-32 sm:pt-36 lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-20 lg:pt-28">
        <Motion.div
          variants={stagger(0.08)}
          initial={reducedMotion ? false : 'hidden'}
          animate="show"
          className="relative z-10 max-w-xl"
        >
          <Motion.div
            variants={fadeUp()}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-ink-600 bg-ink-800 px-3.5 py-2 text-xs font-semibold text-flux-400 sm:text-sm"
          >
            <span
              className="relative inline-flex size-2 shrink-0 rounded-full bg-signal-400"
              aria-hidden="true"
            >
              <span className="nv-live-ring absolute inset-0 rounded-full bg-signal-400" />
            </span>
            <span className="font-display">{hero.badge}</span>
          </Motion.div>
          <h1 id="hero-title">
            <Motion.span variants={fadeUp()} className="block">
              {hero.title}
            </Motion.span>
            <Motion.span
              variants={fadeUp()}
              className="text-gradient mt-1 block whitespace-nowrap pb-1"
            >
              {hero.highlightedTitle}
            </Motion.span>
          </h1>
          <Motion.p
            variants={fadeUp()}
            className="mt-6 max-w-md text-base leading-[1.65] text-text-on-dark-muted sm:text-lg"
          >
            {hero.description}
          </Motion.p>
          <Motion.div
            variants={fadeUp()}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button href="#cta" variant="primary-dark">
              {hero.primary}
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Button>
            <Button href="#how-it-works" variant="secondary-dark">
              {hero.secondary}
            </Button>
          </Motion.div>
        </Motion.div>
        <div className="relative min-w-0 lg:-mr-7 xl:-mr-12">
          <InlineSvg
            raw={heroRaw}
            label="Data sources flowing into one workspace"
            className="mx-auto w-full max-w-[680px]"
          />
        </div>
      </div>
      <div className="relative z-10 border-t border-ink-600 bg-ink-900">
        <Reveal className="container-nv grid grid-cols-2 gap-6 py-7 text-center sm:grid-cols-[1fr_1fr_1fr] sm:gap-0 sm:py-8 sm:text-left">
          {hero.stats.map((stat) => (
            <CountUp key={stat.label} value={stat.value} label={stat.label} />
          ))}
          <div className="col-span-2 flex items-center justify-center border-t border-ink-600 pt-5 sm:col-span-1 sm:justify-start sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0">
            <p className="font-display text-xl font-semibold leading-tight text-text-on-dark sm:text-2xl">
              One workspace<span className="text-flux-400">.</span>
            </p>
          </div>
        </Reveal>
        <SourceStrip />
      </div>
    </section>
  )
}
