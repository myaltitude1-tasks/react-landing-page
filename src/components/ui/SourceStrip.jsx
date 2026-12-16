import { AppWindow, Braces, Database, FileText, Sheet } from 'lucide-react'
import { hero } from '../../data/hero.js'

const icons = { AppWindow, Braces, Database, FileText, Sheet }

function SourceList({ duplicate = false }) {
  return (
    <ul
      aria-hidden={duplicate ? true : undefined}
      className="flex shrink-0 items-center gap-12 px-6 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-3 motion-reduce:px-0 sm:gap-16 sm:px-8"
    >
      {hero.sources.map(({ id, label, icon }) => {
        const Icon = icons[icon]
        return (
          <li
            key={id}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap font-display text-sm font-bold text-ink"
          >
            <Icon size={19} strokeWidth={2} aria-hidden="true" />
            <span>{label}</span>
          </li>
        )
      })}
    </ul>
  )
}

// Ink-ruled band at the bottom of the hero. The label sits on a "line" like a station sign.
export default function SourceStrip() {
  return (
    <div className="border-y-2 border-ink bg-white">
      <div className="container-nv flex min-h-20 flex-col items-center gap-3 py-5 sm:flex-row sm:gap-8 sm:py-0">
        <p className="eyebrow shrink-0">{hero.sourceLabel}</p>
        <div className="nv-marquee w-full min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-visible motion-reduce:[mask-image:none]">
          <div className="nv-marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap">
            <SourceList />
            <div className="motion-reduce:hidden">
              <SourceList duplicate />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
