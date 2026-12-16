import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { contact } from '../../data/contact.js'
import { footer } from '../../data/footer.js'
import { footerLinks } from '../../data/navigation.js'
import Logo from '../ui/Logo.jsx'

export default function Footer() {
  return (
    <footer className="surface-dark-deep border-t border-ink-600">
      <div className="container-nv py-11 sm:py-13">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1.55fr_0.65fr] lg:gap-10">
          <div>
            <a
              href="#top"
              aria-label="NuVique home"
              className="inline-flex min-h-11 items-center rounded-md"
            >
              <Logo variant="on-dark" height={32} />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-[1.7] text-text-on-dark-muted">
              {footer.description}
            </p>
            <p className="mt-3 text-xs leading-[1.6] text-text-on-dark-muted/80">
              {footer.founder}
            </p>
            <a
              href="#cta"
              className="nv-underline mt-3 inline-flex min-h-10 items-center gap-2 font-display text-sm font-semibold text-flux-400 hover:text-text-on-dark"
            >
              Request a demo <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer explore">
            <h2 className="font-display text-sm font-semibold text-text-on-dark">
              {footer.exploreTitle}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4">
              {footerLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="nv-underline flex min-h-9 w-fit items-center text-sm text-text-on-dark-muted hover:text-text-on-dark"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold text-text-on-dark">
              {footer.contactTitle}
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {contact.offices.map((office) => (
                <address
                  key={office.id}
                  className="not-italic text-xs leading-[1.6] text-text-on-dark-muted"
                >
                  <span className="block font-semibold text-text-on-dark xl:min-h-[2.4rem]">
                    {office.company}
                  </span>
                  <span className="mt-1 flex items-start gap-1.5 xl:min-h-[3.6rem]">
                    <MapPin
                      size={14}
                      className="mt-0.5 shrink-0 text-flux-400"
                      aria-hidden="true"
                    />
                    <span>{office.address.join(', ')}</span>
                  </span>
                  <span className="mt-1 flex items-center gap-1.5">
                    <Phone size={13} className="shrink-0 text-flux-400" aria-hidden="true" />
                    <span>{office.phone}</span>
                  </span>
                </address>
              ))}
            </div>
          </div>

          <nav aria-label="Legal">
            <h2 className="font-display text-sm font-semibold text-text-on-dark">
              {footer.legalTitle}
            </h2>
            <ul className="mt-3 grid gap-1">
              <li>
                <a
                  href="/privacy-policy.html"
                  className="nv-underline flex min-h-9 w-fit items-center text-sm text-text-on-dark-muted hover:text-text-on-dark"
                >
                  {footer.privacy}
                </a>
              </li>
              <li>
                <a
                  href="/terms.html"
                  className="nv-underline flex min-h-9 w-fit items-center text-sm text-text-on-dark-muted hover:text-text-on-dark"
                >
                  {footer.terms}
                </a>
              </li>
            </ul>
            <p className="mt-3 max-w-xs text-xs leading-[1.6] text-text-on-dark-muted/80">
              {footer.draftNote}
            </p>
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-ink-600 pt-5 text-xs text-text-on-dark-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2">
            <span>{footer.copyright}</span>
            <span aria-hidden="true">·</span>
            <a
              href="/"
              className="nv-underline inline-flex min-h-9 w-fit items-center hover:text-text-on-dark"
            >
              {footer.domain}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
