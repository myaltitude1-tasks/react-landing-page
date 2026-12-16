import { useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import { ChartNoAxesCombined, Database, History, ListChecks, Lock, ShieldCheck, Workflow } from 'lucide-react'
import { demoModules, tiers } from '../../data/demo.js'
import useRovingTabs from '../../hooks/useRovingTabs.js'
import { tabPanel } from '../../lib/motionPresets.js'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'
import ModuleView from './ModuleView.jsx'
import TierLine from './TierLine.jsx'

const icons = { ChartNoAxesCombined, Database, History, ListChecks, ShieldCheck, Workflow }
const moduleIds = demoModules.map((module) => module.id)

export default function DemoWorkspace() {
  const [tierId, setTierId] = useState('starter')
  const [moduleId, setModuleId] = useState('sources')
  const reducedMotion = useReducedMotion()
  const { setRef, onKeyDown } = useRovingTabs(moduleIds, setModuleId)

  const tier = tiers.find((item) => item.id === tierId)
  const current = demoModules.find((module) => module.id === moduleId)
  const locked = !tier.modules.includes(current.name)
  const unlockTier = tiers.find((item) => item.modules.includes(current.name))
  const Icon = icons[current.icon]

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <TierLine value={tierId} onChange={setTierId} />

      <div className="overflow-hidden rounded-panel border-2 border-ink bg-white shadow-lift">
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-concrete px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <Logo variant="mark-light" height={24} />
            <p className="truncate font-display text-sm font-bold text-ink">
              Workspace <span className="text-muted">/</span> {tier.name} plan
            </p>
          </div>
          <span className="chip shrink-0 bg-sun text-ink">Sample data</span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)]">
          <div className="min-w-0 border-b-2 border-ink p-3 lg:border-b-0 lg:border-r-2">
            <div
              role="tablist"
              aria-label="Workspace modules"
              className="relative flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
            >
              {demoModules.map((module, index) => {
                const ModuleIcon = icons[module.icon]
                const selected = module.id === moduleId
                const isLocked = !tier.modules.includes(module.name)
                return (
                  <button
                    key={module.id}
                    ref={setRef(module.id)}
                    type="button"
                    role="tab"
                    id={`demo-tab-${module.id}`}
                    aria-selected={selected}
                    aria-controls="demo-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setModuleId(module.id)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className={`flex min-h-11 shrink-0 items-center gap-3 rounded-button px-3 text-left font-display text-sm font-bold transition-colors duration-200 ${selected ? 'bg-sun text-ink' : isLocked ? 'text-muted hover:bg-concrete' : 'text-ink hover:bg-concrete'}`}
                  >
                    <ModuleIcon size={18} strokeWidth={2} aria-hidden="true" />
                    <span className="whitespace-nowrap lg:whitespace-normal">{module.name}</span>
                    {isLocked && (
                      <>
                        <Lock size={14} strokeWidth={2.25} className="ml-auto shrink-0" aria-hidden="true" />
                        <span className="sr-only">(not in this plan)</span>
                      </>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id="demo-panel"
            aria-labelledby={`demo-tab-${moduleId}`}
            tabIndex={0}
            className="min-h-[430px] min-w-0 p-5 sm:p-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <Motion.div
                key={`${moduleId}-${locked}`}
                initial={reducedMotion ? false : tabPanel.initial}
                animate={reducedMotion ? { opacity: 1, y: 0, transition: { duration: 0 } } : tabPanel.animate}
                exit={reducedMotion ? { opacity: 0, y: 0, transition: { duration: 0 } } : tabPanel.exit}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    <span className="tile shrink-0" aria-hidden="true">
                      <Icon size={23} strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3>{current.name}</h3>
                      <p className="mt-1 max-w-md text-sm leading-[1.6]">{current.description}</p>
                    </div>
                  </div>
                  <span className={`chip ${locked ? 'bg-concrete-200 text-ink' : 'bg-emerald-700 text-white'}`}>
                    {locked ? `From ${unlockTier.name}` : `In ${tier.name}`}
                  </span>
                </div>

                <div className="mt-6">
                  {locked ? (
                    <div className="grid justify-items-start gap-4 rounded-card border-2 border-dashed border-ink-500 bg-concrete p-6 sm:p-8">
                      <span className="grid size-12 place-items-center rounded-full border-2 border-ink bg-white" aria-hidden="true">
                        <Lock size={21} strokeWidth={2} />
                      </span>
                      <p className="max-w-md text-base text-ink">
                        <strong>{current.name}</strong> is included from the {unlockTier.name} plan in this illustrative grouping.
                      </p>
                      <Button as="button" type="button" variant="ink" onClick={() => setTierId(unlockTier.id)}>
                        Preview {unlockTier.name}
                      </Button>
                    </div>
                  ) : (
                    <ModuleView module={current} />
                  )}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-muted" role="status">
        {tier.name} plan: {tier.modules.length} of {demoModules.length} modules included
      </p>
    </div>
  )
}
