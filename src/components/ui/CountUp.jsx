import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { countUp } from '../../lib/motionPresets.js'

export default function CountUp({ value, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || reducedMotion) return undefined
    const controls = animate(0, value, {
      ...countUp,
      onUpdate: (current) => setDisplay(Math.round(current)),
    })
    return () => controls.stop()
  }, [inView, reducedMotion, value])

  return (
    <div ref={ref} className="min-w-0">
      <span className="sr-only">{value}</span>
      <span
        aria-hidden="true"
        className="tabular block font-display text-[clamp(2rem,1.4rem+2vw,3rem)] font-bold leading-none text-text-on-dark"
      >
        {reducedMotion ? value : display}
      </span>
      <span className="mt-2 block text-sm text-text-on-dark-muted">{label}</span>
    </div>
  )
}
