import { motion as Motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import heroRaw from '../../assets/hero/hero-line-map.svg?raw'
import heroMobileRaw from '../../assets/hero/hero-line-map-mobile.svg?raw'
import { hero } from '../../data/hero.js'
import { fadeUp, stagger } from '../../lib/motionPresets.js'
import Button from '../ui/Button.jsx'
import CountUp from '../ui/CountUp.jsx'
import InlineSvg from '../ui/InlineSvg.jsx'
import SourceStrip from '../ui/SourceStrip.jsx'
import Station from '../ui/Station.jsx'

export default function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="surface-paper bg-grid-paper relative isolate overflow-x-clip"
    >
      <div className="container-nv grid items-center gap-12 pb-14 pt-32 sm:pt-36 xl:min-h-[680px] xl:grid-cols-2 xl:gap-10 xl:pb-20 xl:pt-32">
        <Motion.div
          variants={stagger(0.08)}
          initial={reducedMotion ? false : 'hidden'}
          animate="show"
          className="relative max-w-xl"
        >
          <Station />
          <Motion.p variants={fadeUp()} className="eyebrow mb-6">
            {hero.badge}
          </Motion.p>
          <h1 id="hero-title">
            <Motion.span variants={fadeUp()} className="block">
              {hero.title}
            </Motion.span>
            <Motion.span variants={fadeUp()} className="mt-1 block">
              <span className="marker [box-decoration-break:clone]">
                {hero.highlightedTitle.replace(' ', ' ')}
              </span>
            </Motion.span>
          </h1>
          <Motion.p variants={fadeUp()} className="lead mt-7 max-w-md">
            {hero.description}
          </Motion.p>
          <Motion.div variants={fadeUp()} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button href="#cta" variant="ink">
              {hero.primary}
              <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
            </Button>
            <Button href="#how-it-works" variant="ghost">
              {hero.secondary}
            </Button>
          </Motion.div>
          <Motion.div variants={fadeUp()} className="mt-10 flex gap-0">
            {hero.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`pr-8 ${index > 0 ? 'border-l-2 border-ink pl-8' : ''}`}
              >
                <CountUp value={stat.value} label={stat.label} />
              </div>
            ))}
          </Motion.div>
        </Motion.div>
        <div className="min-w-0">
          <InlineSvg
            raw={heroRaw}
            label="Data sources routed into one workspace"
            className="hidden w-full max-w-3xl md:block xl:max-w-none"
          />
          <InlineSvg
            raw={heroMobileRaw}
            label="Data sources routed into one workspace"
            className="mx-auto w-full max-w-sm md:hidden"
          />
        </div>
      </div>
      <SourceStrip />
    </section>
  )
}
