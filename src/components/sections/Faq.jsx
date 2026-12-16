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
    <section id="faq" aria-labelledby="faq-title" className="surface-white section-pad">
      <div className="container-nv">
        <Reveal>
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-3xl lg:mt-14">
          {faq.items.map(({ id, question, answer }) => {
            const expanded = open === id
            return (
              <article
                key={id}
                className={`border-b border-mist-200 first:border-t ${expanded ? 'border-l-[3px] border-l-flux-600' : 'border-l-[3px] border-l-transparent'}`}
              >
                <h3 className="!font-body !text-base !font-semibold">
                  <button
                    type="button"
                    id={`faq-question-${id}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${id}`}
                    onClick={() => setOpen(expanded ? '' : id)}
                    className="flex min-h-14 w-full items-center justify-between gap-5 px-4 py-4 text-left text-text-strong sm:px-6"
                  >
                    <span>{question}</span>
                    <Motion.span
                      animate={{ rotate: expanded ? 45 : 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                      className="shrink-0 text-flux-600"
                    >
                      <Plus size={22} strokeWidth={2} aria-hidden="true" />
                    </Motion.span>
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
                        <p className="px-4 pb-5 pr-12 text-sm leading-[1.65] text-text-body sm:px-6 sm:text-base">
                          {answer}
                        </p>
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
