export default function IconTile({ icon, className = '' }) {
  const Icon = icon
  return (
    <span
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-flux-600/10 text-flux-600 transition-colors duration-[250ms] ease-nv ${className}`}
      aria-hidden="true"
    >
      <Icon size={23} strokeWidth={1.8} />
    </span>
  )
}
