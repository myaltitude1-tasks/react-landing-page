import { stageStyles } from '../../lib/stageStyles.js'

/**
 * Ink-outlined icon tile. It fills with its stage color (or sun, with no stage)
 * when the parent .card-line is hovered or focused.
 */
export default function IconTile({ icon, stage, className = '' }) {
  const Icon = icon
  return (
    <span className={`tile shrink-0 ${stage ? stageStyles[stage].tile : ''} ${className}`} aria-hidden="true">
      <Icon size={23} strokeWidth={1.9} />
    </span>
  )
}
