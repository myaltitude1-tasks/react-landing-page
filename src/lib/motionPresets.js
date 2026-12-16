// NuVique animation presets for Motion (import from 'motion/react'). Same set for both design directions.
// Rules: animate only opacity and transform (height only in the FAQ),
// 0.25 to 0.7 s, ease-out, and wrap the whole app in:
//   <MotionConfig reducedMotion="user"> ... </MotionConfig>

export const ease = [0.22, 1, 0.36, 1] // same curve as --ease-nv in tokens.css

export const duration = { fast: 0.25, base: 0.5, slow: 0.7, draw: 1.4 }

// Use on whileInView: <motion.div variants={fadeUp()} initial="hidden" whileInView="show" viewport={viewportOnce} />
export const viewportOnce = { once: true, margin: '-80px 0px' }

export const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease, delay } },
})

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.base, ease, delay } },
})

export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: duration.base, ease, delay } },
})

// Parent wrapper: children that use fadeUp/scaleIn variants stagger automatically.
export const stagger = (gap = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
})

// Tabs (demo section): <AnimatePresence mode="wait"> <motion.div key={tab} {...tabPanel} />
export const tabPanel = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.fast, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

// FAQ accordion panel: animate height 0 -> 'auto'
export const accordionPanel = {
  initial: { height: 0, opacity: 0 },
  animate: { height: 'auto', opacity: 1, transition: { duration: duration.base, ease } },
  exit: { height: 0, opacity: 0, transition: { duration: duration.fast, ease } },
}

// Pricing: swap the number when monthly/yearly changes (key the element by the price)
export const priceSwap = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.fast, ease } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
}

// Mobile menu panel
export const menuPanel = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.fast, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

// SVG line that draws itself (pass to <motion.path>); paths in the pack already carry pathLength="1"
export const drawPath = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: duration.draw, ease } },
}

// Count-up: animate(0, to, { duration: countUp.duration, ease: countUp.ease, onUpdate })
export const countUp = { duration: 1.6, ease }

// Trunk rail: reveal the colored line from the top as the page scrolls (see components/ui/Rail.jsx)
export const railSpring = { stiffness: 120, damping: 24, mass: 0.4 }
