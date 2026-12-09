import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CircleAlert, CircleCheck, Info, LoaderCircle, Mail, MapPin, Phone, X } from 'lucide-react'
import { budgetOptions, contactInfo, serviceOptions } from '../data/site'
import { ease } from './ui'

/*
 * Contact panel. Hidden by default; slides in from the right when any link to
 * "#contact" is clicked (navbar, "Let's Talk", "Start a Project", service cards,
 * FAQ, footer...). A link with data-service="..." pre-selects that service.
 */

// Email delivery. Set ONE of these in .env (see .env.example):
//   VITE_WEB3FORMS_KEY    - free Web3Forms access key: submissions are emailed to you.
//   VITE_CONTACT_ENDPOINT - any URL of your own that accepts a JSON POST.
// With neither set, the form validates input but tells visitors it was not sent.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''
const ENDPOINT = WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : import.meta.env.VITE_CONTACT_ENDPOINT || ''

function payload(v) {
  if (!WEB3FORMS_KEY) return v
  return {
    access_key: WEB3FORMS_KEY,
    subject: `New enquiry from ${v.name}${v.company ? ` (${v.company})` : ''}: ${v.service}`,
    from_name: 'GiganticLabs website',
    replyto: v.email, // hitting Reply in your inbox answers the visitor
    'Full Name': v.name,
    Email: v.email,
    'Mobile Number': v.phone,
    Company: v.company || 'Not given',
    'Service Required': v.service,
    'Project Budget': v.budget || 'Not given',
    'Project Description': v.message,
    botcheck: '', // Web3Forms spam honeypot
  }
}

const empty = { name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Mobile: optional +country code, then 10-15 digits; spaces, dashes and brackets allowed.
const PHONE_RE = /^\+?[\d\s\-()]{10,20}$/
const digits = (s) => s.replace(/\D/g, '').length

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.phone.trim()) e.phone = 'Please enter your mobile number.'
  else if (!PHONE_RE.test(v.phone.trim()) || digits(v.phone) < 10 || digits(v.phone) > 15) e.phone = 'Please enter a valid mobile number (e.g. +91 98765 43210).'
  if (!v.service) e.service = 'Please choose the service you need.'
  if (!v.message.trim()) e.message = 'Please tell us a little about your project.'
  else if (v.message.trim().length < 20) e.message = 'Please add a bit more detail (at least 20 characters).'
  return e
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1 text-sm font-medium">
        {label}
        {required ? <span className="text-brand" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#c2410c]"
          >
            <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23737373%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10"

export default function Contact() {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error | unconfigured
  const formRef = useRef(null)
  const panelRef = useRef(null)
  const returnFocus = useRef(null)

  const openPanel = useCallback((service) => {
    returnFocus.current = document.activeElement
    if (service && serviceOptions.includes(service)) setValues((v) => (v.service ? v : { ...v, service }))
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])

  // Every link to #contact opens the panel instead of jumping to a section.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href="#contact"]')
      if (!a) return
      e.preventDefault()
      openPanel(a.dataset.service)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [openPanel])

  // While open: lock page scroll, close on Escape, keep Tab inside the panel.
  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const t = setTimeout(() => formRef.current?.querySelector('input,select,textarea')?.focus({ preventScroll: true }), 350)
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab' && panelRef.current) {
        const f = [...panelRef.current.querySelectorAll('a[href],button:not([disabled]),input,select,textarea')].filter((el) => !el.closest('.sr-only') || el.type === 'radio')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      html.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      returnFocus.current?.focus?.({ preventScroll: true })
    }
  }, [open, close])

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
    if (status !== 'idle' && status !== 'loading') setStatus('idle')
  }
  // Check a field when leaving it only if something was typed; empty fields are flagged on submit.
  // (Showing an error on blur shifts the layout, which can make a click on "Send" miss the button.)
  const blur = (k) => () => {
    if (!touched[k] && !String(values[k]).trim()) return
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }
  const err = (k) => (touched[k] ? errors[k] : undefined)
  const aria = (k) => ({ 'aria-invalid': !!err(k), 'aria-describedby': err(k) ? `${k}-error` : undefined })

  async function onSubmit(e) {
    e.preventDefault()
    const v = validate(values)
    setErrors(v)
    setTouched({ name: true, email: true, phone: true, service: true, message: true })
    if (Object.keys(v).length) {
      formRef.current?.querySelector(`[name="${Object.keys(v)[0]}"]`)?.focus()
      return
    }
    setStatus('loading')
    if (!ENDPOINT) {
      await new Promise((r) => setTimeout(r, 700))
      setStatus('unconfigured')
      return
    }
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload(values)),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false) throw new Error(data.message || `Request failed: ${res.status}`)
      setStatus('success')
      setValues(empty)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90]" id="contact">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[580px] flex-col bg-white shadow-[-30px_0_60px_-30px_rgba(23,23,23,0.35)] sm:inset-y-3 sm:right-3 sm:rounded-[28px]"
            initial={{ x: '105%' }}
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-5 sm:px-8">
              <div>
                <p className="text-[13px] font-medium text-brand">Contact</p>
                <h2 id="contact-title" className="mt-1 font-display text-[clamp(1.5rem,3vw,1.9rem)] font-bold leading-tight tracking-[-0.03em]">
                  Have a Big Idea? Let&apos;s Build Something Great.
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close contact form"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition hover:border-ink hover:bg-ink hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
              <p className="text-[15px] leading-relaxed text-muted">
                Have a project in mind? Let&apos;s discuss your vision and turn it into a powerful digital experience.
              </p>

              <form id="contact-form" ref={formRef} onSubmit={onSubmit} noValidate className="mt-6" aria-describedby="form-status">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Full Name" required error={err('name')}>
                    <input id="name" name="name" autoComplete="name" className="field" placeholder="Your name" value={values.name} onChange={set('name')} onBlur={blur('name')} {...aria('name')} />
                  </Field>
                  <Field id="email" label="Email Address" required error={err('email')}>
                    <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@company.com" value={values.email} onChange={set('email')} onBlur={blur('email')} {...aria('email')} />
                  </Field>
                  <Field id="phone" label="Mobile Number" required error={err('phone')}>
                    <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="+91 98765 43210" value={values.phone} onChange={set('phone')} onBlur={blur('phone')} {...aria('phone')} />
                  </Field>
                  <Field id="company" label="Company Name">
                    <input id="company" name="company" autoComplete="organization" className="field" placeholder="Company" value={values.company} onChange={set('company')} />
                  </Field>
                  <div className="sm:col-span-2">
                  <Field id="service" label="Service Required" required error={err('service')}>
                    <select id="service" name="service" className={`field ${selectArrow} ${values.service ? '' : 'text-[#a3a3a3]'}`} value={values.service} onChange={set('service')} onBlur={blur('service')} {...aria('service')}>
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map((s) => <option key={s} value={s} className="text-ink">{s}</option>)}
                    </select>
                  </Field>
                  </div>
                </div>

                <fieldset className="mt-4">
                  <legend className="mb-1.5 text-sm font-medium">Project Budget <span className="font-normal text-muted">(optional)</span></legend>
                  <div className="flex flex-wrap gap-2">
                    {budgetOptions.map((b) => {
                      const on = values.budget === b
                      return (
                        <label key={b} className={`flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${on ? 'border-brand bg-brand-50 text-brand' : 'border-line hover:border-ink'}`}>
                          <input type="radio" name="budget" value={b} checked={on} onChange={set('budget')} className="sr-only" />
                          {b}
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <div className="mt-4">
                  <Field id="message" label="Project Description" required error={err('message')}>
                    <textarea id="message" name="message" rows={4} className="field resize-y" placeholder="Tell us about your idea, goals and timeline." value={values.message} onChange={set('message')} onBlur={blur('message')} {...aria('message')} />
                  </Field>
                </div>

                <div id="form-status" aria-live="polite">
                  <AnimatePresence mode="wait">
                    {['success', 'error', 'unconfigured'].includes(status) && (
                      <motion.div
                        key={status}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className={`mt-5 flex gap-3 rounded-2xl p-4 text-sm leading-relaxed ${
                          status === 'success' ? 'bg-[#ecfdf3] text-[#166534]' : status === 'error' ? 'bg-[#fef2f2] text-[#991b1b]' : 'bg-cream text-ink'
                        }`}
                      >
                        {status === 'success' && <><CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /><span><strong>Thank you!</strong> Your message has been sent. We&apos;ll be in touch soon.</span></>}
                        {status === 'error' && <><CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /><span><strong>Something went wrong.</strong> Your message was not sent. Please try again, or email us at {contactInfo.email}.</span></>}
                        {status === 'unconfigured' && <><Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" /><span><strong>Your message has not been sent.</strong> This form is not connected to a server yet. Please email us at {contactInfo.email} in the meantime.</span></>}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button type="submit" disabled={status === 'loading'} className="btn-primary group mt-6 w-full disabled:cursor-wait disabled:opacity-80">
                  {status === 'loading' ? (
                    <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</>
                  ) : (
                    <>Send Message <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></>
                  )}
                </button>
              </form>
            </div>

            <ul className="grid gap-2 border-t border-line px-6 py-4 text-[13px] text-muted sm:grid-cols-3 sm:px-8">
              <li className="flex min-w-0 items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" /><span className="truncate">{contactInfo.email}</span></li>
              <li className="flex min-w-0 items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" /><span className="truncate">{contactInfo.phone}</span></li>
              <li className="flex min-w-0 items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" /><span className="truncate">{contactInfo.location}</span></li>
            </ul>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}