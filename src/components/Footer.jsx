import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { contactInfo, socials } from '../data/site'
import { SocialIcon } from './ui'

const nav = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our Work' },
  { href: '#contact', label: 'Contact' },
]
const serviceLinks = ['Software Development', 'Web Development', 'Mobile Applications', 'UI/UX Design', 'AI Solutions']

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-cream pt-14">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              We build digital products and software solutions that turn ambitious ideas into meaningful experiences.
            </p>
            <ul className="mt-7 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8" aria-label="Footer">
            <div>
              <h2 className="text-sm font-semibold">Navigation</h2>
              <ul className="mt-5 space-y-3">
                {nav.map((l) => (
                  <li key={l.href}><a href={l.href} className="text-muted transition hover:text-brand">{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Services</h2>
              <ul className="mt-5 space-y-3">
                {serviceLinks.map((s) => (
                  <li key={s}><a href="#services" className="text-muted transition hover:text-brand">{s}</a></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-sm font-semibold">Contact</h2>
              <ul className="mt-5 space-y-3 text-muted">
                <li className="flex items-start gap-2.5"><Mail className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /><span className="break-all">{contactInfo.email}</span></li>
                <li className="flex items-start gap-2.5"><Phone className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{contactInfo.phone}</li>
                <li className="flex items-start gap-2.5"><MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{contactInfo.location}</li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-brand/15 py-7 text-sm text-muted sm:flex-row sm:items-center">
          <p>© 2026 GiganticLabs. All Rights Reserved.</p>
          <a href="#home" className="group inline-flex items-center gap-2 font-medium text-ink hover:text-brand">
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white transition group-hover:-translate-y-0.5 group-hover:border-brand"><ArrowUp className="h-4 w-4" aria-hidden="true" /></span>
          </a>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <div className="translate-y-[18%] whitespace-nowrap text-center font-display text-[clamp(3rem,12vw,11rem)] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,107,0,0.35)]">
          GiganticLabs
        </div>
      </div>
    </footer>
  )
}
