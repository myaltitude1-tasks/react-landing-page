import { stageStyles } from '../../lib/stageStyles.js'
import { statusStyles } from '../../lib/statusStyles.js'

function Cell({ value }) {
  if (typeof value === 'string') return value
  if (value.chip) return <span className={`chip ${statusStyles[value.chip]}`}>{value.label}</span>
  if (value.stages) {
    return (
      <span className="inline-flex items-center gap-1.5" role="img" aria-label={`${value.stages.length} documented stages`}>
        {value.stages.map((stage) => (
          <span key={stage} className={`size-3.5 rounded-full border-2 border-ink ${stageStyles[stage].fill}`} />
        ))}
      </span>
    )
  }
  return null
}

function SampleTable({ table, label }) {
  return (
    <div className="overflow-x-auto rounded-card border-2 border-ink" tabIndex={0} role="group" aria-label={`${label} (scrolls sideways on small screens)`}>
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-ink bg-concrete">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-b border-rule last:border-b-0">
              {row.map((cell, index) => (
                <td key={index} className={`px-4 py-3 ${index === 0 ? 'font-semibold text-ink' : 'text-body'}`}>
                  <Cell value={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function QualityBars({ bars }) {
  return (
    <ul className="grid gap-5">
      {bars.map(({ label, value }) => (
        <li key={label}>
          <div className="flex items-baseline justify-between font-display text-sm font-bold text-ink">
            <span>{label}</span>
            <span className="tabular">{value}%</span>
          </div>
          <div className="mt-2 h-4 overflow-hidden rounded-full border-2 border-ink bg-concrete" aria-hidden="true">
            <div className="h-full bg-sun-600" style={{ width: `${value}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function ModuleView({ module }) {
  return (
    <div className="grid gap-6">
      {module.table && <SampleTable table={module.table} label={module.name} />}
      {module.bars && <QualityBars bars={module.bars} />}
      {module.activity && (
        <div>
          <p className="eyebrow mb-3">Activity trail (planned)</p>
          <ol className="grid gap-2 border-l-4 border-ink pl-4 text-sm text-body">
            {module.activity.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
