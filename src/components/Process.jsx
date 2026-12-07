import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { processSteps } from '../data/site'
import { Icon, Reveal, SectionIntro } from './ui'

export default function Process() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1])

  return (
    <section id="process" className="section">
      <div className="container-x">
        <SectionIntro eyebrow="Our approach" title="How We Turn Ideas Into Impact." highlight={['Impact']} align="center" />

        <div ref={ref} className="relative mt-16 lg:mt-20">
          {/* connecting line: horizontal on desktop, vertical on mobile */}
          <div className="absolute left-[27px] top-0 h-full w-px bg-line lg:left-0 lg:top-[27px] lg:h-px lg:w-full" aria-hidden="true">
            <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-brand lg:hidden" />
            <motion.div style={{ scaleX: fill }} className="hidden h-full w-full origin-left bg-brand lg:block" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.12} className="relative pl-20 lg:pl-0">
                <span className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full border border-brand/20 bg-white font-display text-lg font-bold text-brand shadow-[0_0_0_8px_#fff] lg:relative">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="lg:mt-8">
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                    <Icon name={s.icon} className="h-5 w-5 text-brand" strokeWidth={1.8} />
                  </div>
                  <p className="mt-3 max-w-xs leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
