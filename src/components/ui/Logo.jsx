import markLight from '../../assets/brand/logo-mark-light.svg'
import markNight from '../../assets/brand/logo-mark-night.svg'
import fullLight from '../../assets/brand/logo-full-light.svg'
import fullNight from '../../assets/brand/logo-full-night.svg'

const SOURCES = {
  'on-light': fullLight, // ink wordmark, for paper and concrete surfaces
  'on-night': fullNight, // white wordmark, for the navbar, night sections and footer
  'mark-light': markLight,
  'mark-night': markNight,
}

/**
 * variant: 'on-light' | 'on-night' | 'mark-light' | 'mark-night'.
 * height is in px; width follows the SVG's own proportions.
 */
export default function Logo({ variant = 'on-light', height = 32, className = '' }) {
  return (
    <img
      src={SOURCES[variant]}
      alt="NuVique"
      height={height}
      style={{ height, width: 'auto' }}
      className={className}
      decoding="async"
    />
  )
}
