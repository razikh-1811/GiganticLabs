import { motion, useReducedMotion } from 'framer-motion'
import { Brain, Code2, Compass } from 'lucide-react'
import { Reveal, SplitHeading, ease } from './ui'

const pillars = [
  { icon: Compass, title: 'Strategic thinking', text: 'Clear goals before a single line of code.' },
  { icon: Brain, title: 'Creativity', text: 'Products people enjoy and remember.' },
  { icon: Code2, title: 'Engineering', text: 'Reliable systems built to last.' },
]

const code = [
  [['k', 18], ['t', 30], ['s', 22]],
  [['t', 12], ['f', 40]],
  [['t', 12], ['s', 26], ['t', 20]],
  [['t', 12], ['k', 14], ['f', 34]],
  [['f', 24]],
  [['k', 18], ['t', 44]],
  [['t', 12], ['s', 30]],
]
const tone = { k: 'bg-brand', t: 'bg-white/25', s: 'bg-[#FFC79E]', f: 'bg-white/55' }

function BuildVisual() {
  const reduce = useReducedMotion()
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[40px] bg-cream" />
      <div className="relative grid gap-4 p-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-6">
        {/* code */}
        <div className="rounded-3xl bg-ink p-5 shadow-[0_30px_60px_-30px_rgba(23,23,23,0.7)]">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-medium text-white/50">app.tsx</span>
            <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-white/20" />)}</span>
          </div>
          <div className="space-y-2.5">
            {code.map((row, r) => (
              <motion.div
                key={r}
                className="flex items-center gap-1.5"
                initial={reduce ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + r * 0.08, duration: 0.5, ease }}
              >
                <span className="w-4 text-right font-mono text-[9px] text-white/30">{r + 1}</span>
                {row.map(([t, w], i) => <span key={i} className={`h-2 rounded-full ${tone[t]}`} style={{ width: `${w}%` }} />)}
              </motion.div>
            ))}
          </div>
        </div>

        {/* arrow */}
        <div className="flex justify-center">
          <motion.span
            className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-[0_12px_30px_-8px_rgba(255,107,0,0.7)]"
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, type: 'spring', stiffness: 220, damping: 16 }}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </motion.span>
        </div>

        {/* product */}
        <motion.div
          className="rounded-3xl border border-line bg-white p-4 shadow-[0_30px_60px_-30px_rgba(23,23,23,0.3)]"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.85, duration: 0.7, ease }}
        >
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-14 rounded-full bg-ink" />
            <span className="h-6 w-6 rounded-full bg-brand-50" />
          </div>
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand to-brand-2 p-4">
            <div className="h-2 w-1/2 rounded-full bg-white/80" />
            <div className="mt-2 h-2 w-1/3 rounded-full bg-white/50" />
            <div className="mt-6 inline-flex h-6 items-center rounded-full bg-white px-3"><span className="h-1.5 w-10 rounded-full bg-brand" /></div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[0, 1].map((i) => (
              <div key={i} className="rounded-xl border border-line p-2.5">
                <span className={`block h-6 w-6 rounded-lg ${i ? 'bg-ink' : 'bg-brand-50'}`} />
                <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-line" />
                <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-line" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal><span className="eyebrow">About GiganticLabs</span></Reveal>
          <SplitHeading text="Engineering Ideas Into Reality." highlight={['Reality']} className="h-section mt-5" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              At GiganticLabs, we believe great technology starts with ambitious ideas. We combine creativity, engineering, and strategic thinking to build digital solutions that make a difference.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.2 + i * 0.08} className="rounded-2xl border border-line p-4">
                <p.icon className="h-5 w-5 text-brand" aria-hidden="true" />
                <h3 className="mt-3 text-[15px] font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1}><BuildVisual /></Reveal>
      </div>
    </section>
  )
}
