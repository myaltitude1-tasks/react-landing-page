import { tiers } from '../../data/demo.js'
import useRovingTabs from '../../hooks/useRovingTabs.js'

/** Plan selector drawn as three stops on one line. The line fills up to the selected stop. */
export default function TierLine({ value, onChange }) {
  const ids = tiers.map((tier) => tier.id)
  const index = ids.indexOf(value)
  const { setRef, onKeyDown } = useRovingTabs(ids, onChange)

  return (
    <div className="relative mx-auto max-w-2xl">
      <div className="absolute inset-x-[16.66%] top-[22px] h-1.5 rounded-full bg-rule" aria-hidden="true">
        <div
          className="h-full rounded-full bg-cobalt-500 transition-[width] duration-500 ease-nv motion-reduce:transition-none"
          style={{ width: `${(index / (tiers.length - 1)) * 100}%` }}
        />
      </div>
      <div role="tablist" aria-label="Plan" className="relative grid grid-cols-3">
        {tiers.map((tier, i) => {
          const selected = tier.id === value
          return (
            <button
              key={tier.id}
              ref={setRef(tier.id)}
              type="button"
              role="tab"
              id={`demo-tier-${tier.id}`}
              aria-selected={selected}
              aria-controls="demo-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tier.id)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className="group flex min-h-11 flex-col items-center gap-2 rounded-card px-2 py-1 text-center"
            >
              <span
                className={`size-[30px] rounded-full border-[3px] border-ink transition-[background-color,transform] duration-300 ease-nv ${selected ? 'scale-110 bg-sun' : i < index ? 'bg-ink' : 'bg-white group-hover:bg-concrete-200'}`}
                aria-hidden="true"
              />
              <span className="font-display text-base font-extrabold text-ink">{tier.name}</span>
              <span className="text-xs text-muted">{tier.modules.length} modules</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
