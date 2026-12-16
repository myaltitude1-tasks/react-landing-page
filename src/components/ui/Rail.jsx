import { useRef } from 'react'
import { motion as Motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { railSpring } from '../../lib/motionPresets'

/**
 * Wraps the page sections. Draws the trunk rail in the left gutter (desktop only):
 * a faint track plus a four-color line (extract, transform, validate, load) that
 * is revealed from the top as the visitor scrolls. Place <Station /> inside each
 * section heading wrapper (which needs position: relative).
 *
 *   <Rail>
 *     <Hero /> <Problem /> ... <FinalCTA />  (inside <main>; the footer sits outside)
 *   </Rail>
 *
 * Needs overflow-x: clip (not hidden) on any ancestor, so position: sticky keeps working.
 */
export default function Rail({ children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 45%', 'end 55%'] })
  const smoothed = useSpring(scrollYProgress, railSpring)
  const progress = useReducedMotion() ? scrollYProgress : smoothed // no easing when "reduce motion" is on
  const clip = useTransform(progress, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`)

  return (
    <div ref={ref} className="relative">
      <div className="rail" aria-hidden="true">
        <div className="rail-track" />
        <Motion.div className="rail-fill" style={{ clipPath: clip }} />
      </div>
      {children}
    </div>
  )
}
