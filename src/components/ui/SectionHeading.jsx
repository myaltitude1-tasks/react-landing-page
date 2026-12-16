export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {description && (
        <p className="mt-5 text-base leading-[1.65] text-text-body sm:text-lg [.surface-dark_&]:text-text-on-dark-muted [.surface-dark-deep_&]:text-text-on-dark-muted">
          {description}
        </p>
      )}
    </div>
  )
}
