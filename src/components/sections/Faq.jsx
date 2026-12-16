import { useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { faq } from '../../data/faq.js'
import { accordionPanel } from '../../lib/motionPresets.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Faq() {
  const [open, setOpen] = useState(faq.items[0]?.id ?? '')
  const reducedMotion = useReducedMotion()

  return (
    <section id="faq" aria-labelledby="faq-title" className="surface-paper section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        </Reveal>
        <Reveal className="mt-10 max-w-3xl lg:mt-14">
          {faq.items.map(({ id, question, answer }) => {
            const expanded = open === id
            return (
              <article key={id} className="border-t-2 border-ink last:border-b-2">
                <h3 className="!font-body !text-base !font-semibold">
                  <button
                    type="button"
                    id={`faq-question-${id}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${id}`}
                    onClick={() => setOpen(expanded ? '' : id)}
                    className="flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left font-display !text-lg !font-bold text-ink"
                  >
                    <span>{question}</span>
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-colors duration-[250ms] ease-nv ${expanded ? 'bg-sun' : 'bg-white'}`}
                    >
                      <Motion.span
                        animate={{ rotate: expanded ? 45 : 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.25 }}
                        className="grid place-items-center"
                      >
                        <Plus size={19} strokeWidth={2.5} aria-hidden="true" />
                      </Motion.span>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${id}`}
                  role="region"
                  aria-labelledby={`faq-question-${id}`}
                  aria-hidden={!expanded}
                >
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <Motion.div
                        key={id}
                        initial={reducedMotion ? false : accordionPanel.initial}
                        animate={
                          reducedMotion
                            ? { height: 'auto', opacity: 1, transition: { duration: 0 } }
                            : accordionPanel.animate
                        }
                        exit={
                          reducedMotion
                            ? { height: 0, opacity: 0, transition: { duration: 0 } }
                            : accordionPanel.exit
                        }
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-14 text-sm leading-[1.65] sm:text-base">{answer}</p>
                      </Motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
