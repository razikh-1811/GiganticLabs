import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { faqs } from '../data/site'
import { Reveal, SectionIntro, ease } from './ui'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionIntro eyebrow="FAQ" title="Frequently Asked Questions." highlight={['Questions.']} />
            <Reveal delay={0.2} className="mt-10 rounded-[28px] border border-line bg-cream p-7">
              <h3 className="text-lg font-semibold tracking-tight">Still have questions?</h3>
              <p className="mt-2 text-muted">Tell us about your idea and we&apos;ll get back to you.</p>
              <a href="#contact" className="group mt-5 inline-flex items-center gap-2 font-semibold text-brand">
                Get in touch <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {faqs.map((f, i) => {
            const isOpen = open === i
            const id = `faq-${i}`
            return (
              <Reveal as="li" key={f.q} delay={i * 0.05} className="border-b border-line first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`${id}-btn`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className={`font-display text-lg font-semibold tracking-[-0.015em] transition-colors sm:text-xl ${isOpen ? 'text-brand' : 'group-hover:text-brand'}`}>
                      {f.q}
                    </span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                        isOpen ? 'rotate-45 border-brand bg-brand text-white' : 'border-line group-hover:border-brand group-hover:text-brand'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-panel`}
                      role="region"
                      aria-labelledby={`${id}-btn`}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-14 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
