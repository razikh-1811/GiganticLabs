import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CircleAlert, CircleCheck, Info, LoaderCircle, Mail, MapPin, Phone } from 'lucide-react'
import { budgetOptions, contactInfo, serviceOptions } from '../data/site'
import { Reveal, SplitHeading, ease } from './ui'
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''
const ENDPOINT = WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : import.meta.env.VITE_CONTACT_ENDPOINT || ''

function payload(v) {
  if (!WEB3FORMS_KEY) return v
  return {
    access_key: WEB3FORMS_KEY,
    subject: `New enquiry from ${v.name}${v.company ? ` (${v.company})` : ''}: ${v.service}`,
    from_name: 'GiganticLabs website',
    replyto: v.email,
    'Full Name': v.name,
    Email: v.email,
    Company: v.company || 'Not given',
    'Service Required': v.service,
    'Project Budget': v.budget || 'Not given',
    'Project Description': v.message,
    botcheck: '',
  }
}
// Set VITE_CONTACT_ENDPOINT in .env to a URL that accepts a JSON POST
// (your API, Formspree, a serverless function...). Until then the form
// validates input but clearly tells visitors it is not connected.


const empty = { name: '', email: '', company: '', service: '', budget: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.service) e.service = 'Please choose the service you need.'
  if (!v.message.trim()) e.message = 'Please tell us a little about your project.'
  else if (v.message.trim().length < 20) e.message = 'Please add a bit more detail (at least 20 characters).'
  return e
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-1 text-sm font-medium">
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

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error | unconfigured
  const formRef = useRef(null)

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
    if (status !== 'idle' && status !== 'loading') setStatus('idle')
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }
  const err = (k) => (touched[k] ? errors[k] : undefined)
  const aria = (k) => ({ 'aria-invalid': !!err(k), 'aria-describedby': err(k) ? `${k}-error` : undefined })
  async function onSubmit(e) {
    e.preventDefault()
    const v = validate(values)
    setErrors(v)
    setTouched({ name: true, email: true, service: true, message: true })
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

  const focusForm = () => formRef.current?.querySelector('input')?.focus({ preventScroll: true })

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[40px] bg-brand px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-2 blur-3xl" />
            <div className="absolute -bottom-40 right-10 h-[28rem] w-[28rem] rounded-full bg-[#e65c00] blur-3xl" />
            <svg viewBox="0 0 400 400" className="absolute -right-24 -top-24 h-[30rem] w-[30rem] text-white/10">
              {[80, 130, 180].map((r) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />)}
            </svg>
          </div>

          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col lg:col-span-5">
              <Reveal><span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-medium">Contact</span></Reveal>
              <SplitHeading text="Have a Big Idea? Let's Build Something Great." highlight={[]} className="mt-5 font-display text-[clamp(2.1rem,3.7vw,3.3rem)] font-bold leading-[1.02] tracking-[-0.035em]" />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
                  Have a project in mind? Let&apos;s discuss your vision and turn it into a powerful digital experience.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <a href="#contact-form" onClick={focusForm} className="btn group mt-8 bg-white text-ink hover:-translate-y-0.5 hover:bg-ink hover:text-white">
                  Let&apos;s Start a Conversation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </Reveal>
              <Reveal delay={0.25} className="mt-auto pt-12">
                <ul className="space-y-3 text-[15px] text-white/90">
                  <li className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {contactInfo.email}</li>
                  <li className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> {contactInfo.phone}</li>
                  <li className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {contactInfo.location}</li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-7">
              <form
                id="contact-form"
                ref={formRef}
                onSubmit={onSubmit}
                noValidate
                className="rounded-[28px] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] sm:p-9"
                aria-describedby="form-status"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full Name" required error={err('name')}>
                    <input id="name" name="name" autoComplete="name" className="field" placeholder="Your name" value={values.name} onChange={set('name')} onBlur={blur('name')} {...aria('name')} />
                  </Field>
                  <Field id="email" label="Email Address" required error={err('email')}>
                    <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@company.com" value={values.email} onChange={set('email')} onBlur={blur('email')} {...aria('email')} />
                  </Field>
                  <Field id="company" label="Company Name">
                    <input id="company" name="company" autoComplete="organization" className="field" placeholder="Company" value={values.company} onChange={set('company')} />
                  </Field>
                  <Field id="service" label="Service Required" required error={err('service')}>
                    <select id="service" name="service" className={`field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23737373%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10 ${values.service ? '' : 'text-[#a3a3a3]'}`} value={values.service} onChange={set('service')} onBlur={blur('service')} {...aria('service')}>
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map((s) => <option key={s} value={s} className="text-ink">{s}</option>)}
                    </select>
                  </Field>
                </div>

                <fieldset className="mt-5">
                  <legend className="mb-2 text-sm font-medium">Project Budget <span className="font-normal text-muted">(optional)</span></legend>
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

                <div className="mt-5">
                  <Field id="message" label="Project Description" required error={err('message')}>
                    <textarea id="message" name="message" rows={5} className="field resize-y" placeholder="Tell us about your idea, goals and timeline." value={values.message} onChange={set('message')} onBlur={blur('message')} {...aria('message')} />
                  </Field>
                </div>

                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[13px] text-muted"><span className="text-brand">*</span> Required fields</p>
                  <button type="submit" disabled={status === 'loading'} className="btn-primary group min-w-[200px] disabled:cursor-wait disabled:opacity-80">
                    {status === 'loading' ? (
                      <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</>
                    ) : (
                      <>Send Message <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></>
                    )}
                  </button>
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
                        className={`mt-6 flex gap-3 rounded-2xl p-4 text-sm leading-relaxed ${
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
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
