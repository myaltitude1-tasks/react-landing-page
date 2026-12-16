import { useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../../data/navigation.js'
import { menuPanel } from '../../lib/motionPresets.js'
import useScrolled from '../../hooks/useScrolled.js'
import useActiveSection from '../../hooks/useActiveSection.js'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'

const sectionIds = [
  'top',
  'about',
  'product',
  'how-it-works',
  'demo',
  'workspace',
  'use-cases',
  'testimonials',
  'governance',
  'pricing',
  'faq',
  'contact',
  'cta',
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnDesktop)
    }
  }, [])

  return (
    <header
      className={`surface-dark fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-[250ms] ease-nv ${scrolled || open ? 'border-ink-600 bg-ink-900/85 backdrop-blur-md' : 'border-transparent bg-transparent'}`}
    >
      <div className="container-nv flex h-20 items-center justify-between gap-5">
        <a
          href="#top"
          aria-label="NuVique home"
          className="inline-flex min-h-11 items-center rounded-md"
          onClick={() => setOpen(false)}
        >
          <Logo variant="on-dark" height={32} />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`relative inline-flex min-h-11 items-center gap-1.5 font-display text-sm font-semibold transition-[color] duration-[250ms] ease-nv hover:text-text-on-dark ${active === id ? 'text-flux-400' : 'text-text-on-dark-muted'}`}
            >
              {label}
              {active === id && (
                <span
                  className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal-400"
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            href="#cta"
            variant="primary-dark"
            className="whitespace-nowrap px-3 text-sm sm:px-5"
          >
            Book a demo
          </Button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-button border border-ink-600 text-text-on-dark hover:bg-ink-800 lg:hidden"
          >
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-menu">
        <AnimatePresence>
          {open && (
            <Motion.nav
              aria-label="Mobile"
              initial={reducedMotion ? false : menuPanel.initial}
              animate={
                reducedMotion
                  ? { opacity: 1, y: 0, transition: { duration: 0 } }
                  : menuPanel.animate
              }
              exit={
                reducedMotion ? { opacity: 0, y: 0, transition: { duration: 0 } } : menuPanel.exit
              }
              className="absolute inset-x-0 top-full border-b border-ink-600 bg-ink-900 px-5 pb-5 pt-2 shadow-lg lg:hidden"
            >
              <div className="container-nv flex flex-col gap-1 !px-0">
                {navigation.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center rounded-md px-3 font-display text-sm font-semibold hover:bg-ink-800 ${active === id ? 'text-flux-400' : 'text-text-on-dark-muted'}`}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </Motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
