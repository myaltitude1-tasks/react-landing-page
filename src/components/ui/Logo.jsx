import markUrl from '../../assets/brand/logo-mark.svg'
import onDarkUrl from '../../assets/brand/logo-full-dark.svg'
import onLightUrl from '../../assets/brand/logo-full-light.svg'

const SOURCES = { mark: markUrl, 'on-dark': onDarkUrl, 'on-light': onLightUrl }

/**
 * variant: 'on-dark' (white wordmark), 'on-light' (ink wordmark) or 'mark' (symbol only).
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
