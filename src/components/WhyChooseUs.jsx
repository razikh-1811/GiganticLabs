import { motion, useReducedMotion } from 'framer-motion'
import { reasons } from '../data/site'
import { HoverReveal, Icon, Reveal, SplitHeading, ease } from './ui'

export default function WhyChooseUs() {
  const reduce = useReducedMotion()
  return (
    <section id="why" className="section bg-cream">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><span className="eyebrow">Why us</span></Reveal>
            <SplitHeading text="Why Build With GiganticLabs?" highlight={['GiganticLabs?']} className="h-section mt-5" />
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted">
              A partner that cares as much about how your product is built as how it looks, from the first conversation to long after launch.
            </p>
          </Reveal>
        </div>

        <motion.ul
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.08 }}
        >
          {reasons.map((r) => (
            <motion.li
              key={r.title}
              tabIndex={0}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="group flex flex-col rounded-[24px] border border-line bg-white p-6 outline-none transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_24px_48px_-32px_rgba(23,23,23,0.35)] focus-visible:ring-2 focus-visible:ring-brand can-hover:h-[208px]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                <Icon name={r.icon} className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div className="mt-auto pt-8">
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{r.title}</h3>
                <HoverReveal>
                  <p className="pt-2 text-[15px] leading-relaxed text-muted">{r.text}</p>
                </HoverReveal>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
