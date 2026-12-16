import { useEffect, useRef, useState } from 'react'

/**
 * The dot on the trunk rail, placed at the start of a section heading.
 * Parent must be position: relative and start at the container's left edge.
 * Fills with sun yellow once the heading has scrolled past 55% of the viewport height.
 * Hidden below 1280px by CSS; purely decorative, so hidden from assistive tech.
 */
export default function Station() {
  const ref = useRef(null)
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setPassed(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: '0px 0px -55% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <span ref={ref} className="station" data-passed={passed} aria-hidden="true" />
}
