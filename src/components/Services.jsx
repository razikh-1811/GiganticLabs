import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/site'
import { Icon, SectionIntro, ease } from './ui'

export default function Services() {
  const reduce = useReducedMotion()
  return (
    <section id="services" className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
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
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.08 }}
        >
          {services.map((s, i) => (
            <motion.li
              key={s.title}
              variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
              className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[28px] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-[0_30px_60px_-30px_rgba(255,107,0,0.45)] sm:p-8"
            >
              <span className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-brand-50 to-transparent transition-all duration-500 group-hover:h-full" aria-hidden="true" />
              <div className="relative flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                  <Icon name={s.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <span className="font-display text-sm font-semibold text-muted">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="relative mt-auto pt-12 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
              <p className="relative mt-3 leading-relaxed text-muted">{s.text}</p>
              <a
                href="#contact"
                className="relative mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand transition-all duration-500 focus:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                aria-label={`Discuss ${s.title}`}
              >
                Discuss this <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
