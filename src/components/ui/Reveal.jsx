import { motion as Motion, useReducedMotion } from 'motion/react'
import { fadeUp, viewportOnce } from '../../lib/motionPresets.js'

export default function Reveal({ children, className = '', delay = 0 }) {
  const reducedMotion = useReducedMotion()
  return (
    <Motion.div
      className={className}
      variants={fadeUp(delay)}
      initial={reducedMotion ? false : 'hidden'}
      animate={reducedMotion ? 'show' : undefined}
      whileInView={reducedMotion ? undefined : 'show'}
      viewport={viewportOnce}
    >
      {children}
    </Motion.div>
  )
}
