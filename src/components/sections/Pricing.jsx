import { useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { pricing } from '../../data/pricing.js'
import { priceSwap } from '../../lib/motionPresets.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Pricing() {
  const [period, setPeriod] = useState('monthly')
  const reducedMotion = useReducedMotion()

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="surface-light section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="pricing-title"
            eyebrow={pricing.eyebrow}
            title={pricing.title}
            description={pricing.description}
          />
        </Reveal>
        <Reveal className="mt-8 flex flex-col items-center gap-3">
          <div
            role="group"
            aria-label="Pricing period"
            className="inline-flex rounded-full border border-mist-200 bg-white p-1"
          >
            {['monthly', 'yearly'].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={period === option}
                onClick={() => setPeriod(option)}
                className={`min-h-11 rounded-full px-5 font-display text-sm font-semibold transition-[color,background-color] duration-[250ms] ease-nv ${period === option ? 'bg-flux-600 text-white' : 'text-text-body hover:bg-mist-50'}`}
              >
                {pricing[option]}
              </button>
            ))}
          </div>
          {period === 'yearly' && (
            <span className="rounded-full bg-success-700/12 px-3 py-1 font-display text-xs font-semibold text-success-700">
              {pricing.yearlyBadge}
            </span>
          )}
        </Reveal>
        <Reveal className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {pricing.plans.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex min-w-0 flex-col rounded-card border p-6 sm:p-7 ${plan.featured ? 'surface-dark border-ink-600 shadow-card' : 'card-light'}`}
            >
              {plan.featured && (
                <span className="absolute -top-3 right-5 rounded-full bg-signal-400 px-3 py-1 font-display text-xs font-semibold text-ink-950">
                  {pricing.featuredBadge}
                </span>
              )}
              <h3>{plan.name}</h3>
              <div className="mt-6 min-h-[76px]">
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.div
                    key={`${plan.id}-${period}`}
                    initial={reducedMotion ? false : priceSwap.initial}
                    animate={
                      reducedMotion
                        ? { opacity: 1, y: 0, transition: { duration: 0 } }
                        : priceSwap.animate
                    }
                    exit={
                      reducedMotion
                        ? { opacity: 0, y: 0, transition: { duration: 0 } }
                        : priceSwap.exit
                    }
                  >
                    <p
                      className={`font-display text-4xl font-bold leading-none tabular-nums ${plan.featured ? 'text-text-on-dark' : 'text-text-strong'}`}
                    >
                      {plan[period] === null ? pricing.custom : `$${plan[period]}`}
                    </p>
                    {plan[period] !== null && (
                      <p
                        className={`mt-2 text-sm ${plan.featured ? 'text-text-on-dark-muted' : 'text-text-muted'}`}
                      >
                        {pricing.perMonth}
                      </p>
                    )}
                  </Motion.div>
                </AnimatePresence>
              </div>
              <p
                className={`mt-2 text-xs ${plan.featured ? 'text-text-on-dark-muted' : 'text-text-muted'}`}
              >
                {pricing.sample}
              </p>
              <ul className="mb-7 mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-2.5 text-sm ${plan.featured ? 'text-text-on-dark-muted' : 'text-text-body'}`}
                  >
                    <Check
                      size={18}
                      strokeWidth={2}
                      className={`mt-0.5 shrink-0 ${plan.featured ? 'text-flux-400' : 'text-flux-600'}`}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                href="#cta"
                variant={plan.featured ? 'primary-dark' : 'secondary-light'}
                className="w-full"
              >
                {pricing.action}
              </Button>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
