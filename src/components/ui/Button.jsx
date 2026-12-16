const variants = {
  'primary-dark': 'border border-transparent bg-signal-400 text-ink-950 hover:bg-signal-300',
  'primary-light': 'border border-transparent bg-flux-600 text-white hover:bg-flux-700',
  'secondary-dark':
    'border border-ink-600 bg-transparent text-text-on-dark hover:bg-ink-800 hover:border-ink-700',
  'secondary-light':
    'border border-mist-200 bg-white text-text-strong hover:border-flux-600/30 hover:bg-mist-50',
}

export default function Button({
  as = 'a',
  variant = 'primary-light',
  className = '',
  children,
  ...props
}) {
  const Component = as
  return (
    <Component
      className={`nv-sheen relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 overflow-hidden rounded-button px-5 py-3 text-center font-display text-[0.9375rem] font-semibold leading-none transition-transform duration-[250ms] ease-nv hover:-translate-y-px active:scale-[0.98] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
