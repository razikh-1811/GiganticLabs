import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/site'
import { HoverReveal, Icon, SectionIntro, ease } from './ui'

export default function Services() {
  const reduce = useReducedMotion()
  return (
    <section id="services" className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro
            eyebrow="Services"
            title="What We Do."
            highlight={['Do']}
            text="Building digital solutions that empower businesses to innovate, grow, and scale."
          />
          <a href="#contact" className="btn-ghost group self-start lg:self-auto">
            Discuss your project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <motion.ul
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.06 }}
        >
          {services.map((s, i) => (
            <motion.li key={s.title} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
              {/* Whole card opens the contact panel with this service pre-selected */}
              <a
                href="#contact"
                data-service={s.title}
                aria-label={`${s.title}: ${s.text} Enquire about this service.`}
                className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_24px_48px_-32px_rgba(23,23,23,0.35)] can-hover:h-[200px]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon name={s.icon} className="h-[22px] w-[22px]" strokeWidth={1.8} />
                  </span>
                  <span className="relative grid h-9 w-9 place-items-center font-display text-sm font-semibold text-muted">
                    <span className="transition-opacity duration-300 group-hover:opacity-0">{String(i + 1).padStart(2, '0')}</span>
                    <ArrowUpRight className="absolute h-5 w-5 text-brand opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-auto pt-6">
                  <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                  <HoverReveal>
                    <p className="pt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </HoverReveal>
                </div>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
