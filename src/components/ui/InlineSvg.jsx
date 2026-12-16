import { useEffect, useMemo, useRef } from 'react'
import { useInView } from 'motion/react'

/**
 * Renders one of the animated NuVique SVGs inline, so that:
 *  - the page's own prefers-reduced-motion setting applies to it, and
 *  - its draw-in animations start when it scrolls into view.
 *
 * Usage:
 *   import heroRaw from '../../assets/hero/hero-confluence.svg?raw'
 *   <InlineSvg raw={heroRaw} label="Data sources flowing into one workspace" />
 * Pass no label for purely decorative art (it is then hidden from screen readers).
 * Inline each file at most once per page (the SVGs use unique id/class prefixes).
 */
export default function InlineSvg({ raw, label, className = '', playOnView = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  // Start paused, so the first paint does not play the animation off-screen.
  const markup = useMemo(
    () => (playOnView ? raw.replace('<svg ', '<svg data-paused="" ') : raw),
    [raw, playOnView],
  )

  useEffect(() => {
    if (inView) ref.current?.querySelector('svg')?.removeAttribute('data-paused')
  }, [inView])

  return (
    <div
      ref={ref}
      className={`[&>svg]:h-auto [&>svg]:w-full ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}
