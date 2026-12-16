// sun = primary on night, ink = primary on light, ghost-night / ghost = secondary on night / light.
// The classes live in src/styles/tokens.css (.btn, .btn-sun, .btn-ink, .btn-ghost, .btn-ghost-night).
const variants = {
  sun: 'btn-sun',
  ink: 'btn-ink',
  ghost: 'btn-ghost',
  'ghost-night': 'btn-ghost-night',
}

export default function Button({
  as = 'a',
  variant = 'ink',
  className = '',
  children,
  ...props
}) {
  const Component = as
  return (
    <Component className={`btn ${variants[variant]} ${className}`} {...props}>
      {children}
    </Component>
  )
}
