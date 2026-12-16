import { useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { pricing } from '../../data/pricing.js'
import { priceSwap } from '../../lib/motionPresets.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

// The ticket's top block has a fixed height so the perforation (and the two notches) line up on every card.
const TICKET_TOP = 216

export default function Pricing() {
  const [period, setPeriod] = useState('monthly')
  const reducedMotion = useReducedMotion()

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="surface-concrete section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading
            id="pricing-title"
            eyebrow={pricing.eyebrow}
            title={pricing.title}
            description={pricing.description}
          />
        </Reveal>
        <Reveal className="mt-8 flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Pricing period"
            className="inline-flex rounded-full border-2 border-ink bg-white p-1"
          >
            {['monthly', 'yearly'].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={period === option}
                onClick={() => setPeriod(option)}
                className={`min-h-10 rounded-full px-5 font-display text-sm font-bold transition-[color,background-color] duration-[250ms] ease-nv ${period === option ? 'bg-ink text-white' : 'text-ink hover:bg-concrete'}`}
              >
                {pricing[option]}
              </button>
            ))}
          </div>
          {period === 'yearly' && (
            <span className="chip bg-emerald-700 text-white">{pricing.yearlyBadge}</span>
          )}
        </Reveal>
        <Reveal className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {pricing.plans.map((plan) => (
            <article
              key={plan.id}
              style={{ '--notch-y': `${TICKET_TOP + 1}px` }}
              className={`ticket flex min-w-0 flex-col ${plan.featured ? 'ticket-ink' : ''}`}
            >
              {plan.featured && (
                <span className="chip absolute -top-3.5 right-6 bg-sun text-ink">
                  {pricing.featuredBadge}
                </span>
              )}
              <div className="p-6 sm:p-7" style={{ height: TICKET_TOP }}>
                <h3>{plan.name}</h3>
                <div className="mt-5 min-h-[76px]">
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
                      <p className="stat-number tabular">
                        {plan[period] === null ? pricing.custom : `$${plan[period]}`}
                      </p>
                      {plan[period] !== null && <p className="mt-2 text-sm">{pricing.perMonth}</p>}
                    </Motion.div>
                  </AnimatePresence>
                </div>
                <p className={`text-xs ${plan.featured ? '' : 'text-muted'}`}>{pricing.sample}</p>
              </div>
              <div className="ticket-perf flex flex-1 flex-col p-6 sm:p-7">
                <ul className="mb-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-sm ${plan.featured ? '' : 'text-body'}`}
                    >
                      <Check
                        size={18}
                        strokeWidth={2.5}
                        className={`mt-0.5 shrink-0 ${plan.featured ? 'text-emerald-400' : 'text-emerald-700'}`}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className={`flex w-full overflow-hidden rounded-full border-2 ${plan.featured ? 'border-sun' : 'border-ink'}`}
                  aria-label={`${plan.name} plan actions`}
                >
                  <button
                    type="button"
                    aria-label={`${pricing.purchaseAction} ${plan.name}`}
                    className={`min-h-12 min-w-0 flex-1 cursor-pointer px-2 font-display text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-700 ${plan.featured ? 'bg-sun text-ink hover:bg-[#ffd04d]' : 'bg-ink text-white hover:bg-cobalt-700'}`}
                  >
                    {pricing.purchaseAction}
                  </button>
                  <a
                    href="#cta"
                    aria-label={`${pricing.demoAction} about the ${plan.name} plan`}
                    className={`inline-flex min-h-12 shrink-0 items-center justify-center border-l-2 px-3 font-display text-sm font-bold transition-colors ${plan.featured ? 'border-sun bg-ink text-sun hover:bg-cobalt-700' : 'border-ink bg-white text-ink hover:bg-concrete'}`}
                  >
                    {pricing.demoAction}
                  </a>
                </div>
                <p className={`mt-2 text-center text-xs ${plan.featured ? 'text-white/70' : 'text-muted'}`}>
                  {pricing.purchaseUnavailable}
                </p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
