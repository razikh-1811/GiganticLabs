import { motion, useReducedMotion } from 'framer-motion'
import { reasons } from '../data/site'
import { Icon, SectionIntro, ease } from './ui'

export default function WhyChooseUs() {
  const reduce = useReducedMotion()
  return (
    <section id="why" className="section bg-cream">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionIntro
              eyebrow="Why us"
              title="Why Build With GiganticLabs?"
              highlight={['GiganticLabs?']}
              text="A partner that cares as much about how your product is built as how it looks, from the first conversation to long after launch."
            />
          </div>
        </div>

        <motion.ul
          className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5"
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {reasons.map((r, i) => {
            const hero = i === 0
            return (
              <motion.li
                key={r.title}
                variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
                className={`group relative flex min-h-[260px] flex-col overflow-hidden rounded-[28px] p-7 transition-all duration-500 hover:-translate-y-1 sm:p-8 ${
                  hero ? 'bg-brand text-white shadow-[0_30px_60px_-30px_rgba(255,107,0,0.8)]' : 'border border-line bg-white hover:shadow-[0_30px_60px_-35px_rgba(23,23,23,0.35)]'
                } ${i % 2 === 1 ? 'sm:translate-y-8 sm:hover:translate-y-7' : ''}`}
              >
                {hero && (
                  <svg viewBox="0 0 200 200" className="absolute -right-10 -top-10 h-48 w-48 text-white/15" aria-hidden="true">
                    <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${hero ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand'}`}>
                  <Icon name={r.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-auto pt-10 text-[22px] font-semibold tracking-[-0.02em]">{r.title}</h3>
                <p className={`mt-3 leading-relaxed ${hero ? 'text-white/85' : 'text-muted'}`}>{r.text}</p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
