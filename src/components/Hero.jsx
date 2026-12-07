import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Check, GitBranch, Sparkles } from 'lucide-react'
import { ease } from './ui'

const lines = [
  [{ w: 'Big', hot: true }, { w: 'Ideas.' }],
  [{ w: 'Powerful', hot: true }, { w: 'Technology.' }],
  [{ w: 'Limitless', hot: true }, { w: 'Possibilities.' }],
]

const capabilities = ['Custom Software', 'Web Applications', 'Mobile Apps', 'UI/UX Design', 'AI & Automation', 'Cloud & Backend', 'Technology Consulting']

function Float({ children, className = '', delay = 0, range = 10, duration = 6 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -range, 0] }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              opacity: { duration: 0.9, delay, ease },
              scale: { duration: 0.9, delay, ease },
              y: { duration, delay: delay + 0.9, repeat: Infinity, ease: 'easeInOut' },
            }
      }
    >
      {children}
    </motion.div>
  )
}

function IsoCube({ className }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB27A" /><stop offset="1" stopColor="#FF8A33" /></linearGradient>
        <linearGradient id="cLeft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF7A14" /><stop offset="1" stopColor="#FF6B00" /></linearGradient>
        <linearGradient id="cRight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E85F00" /><stop offset="1" stopColor="#C24F00" /></linearGradient>
      </defs>
      <path d="M60 6 112 34 60 62 8 34Z" fill="url(#cTop)" />
      <path d="M8 34 60 62v62L8 96Z" fill="url(#cLeft)" />
      <path d="M112 34 60 62v62l52-28Z" fill="url(#cRight)" />
      <path d="M60 6 112 34 60 62 8 34Z" fill="none" stroke="#fff" strokeOpacity=".5" />
    </svg>
  )
}

function HeroVisual() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -60])

  return (
    <motion.div style={{ y: parallax }} className="relative mx-auto aspect-[1/1.02] w-full max-w-[600px]" aria-hidden="true">
      {/* glow + grid */}
      <div className="absolute inset-[6%] rounded-[44px] bg-gradient-to-br from-brand-50 via-cream to-white" />
      <div className="dot-grid absolute inset-[6%] rounded-[44px] [mask-image:radial-gradient(circle_at_60%_45%,#000_30%,transparent_75%)]" />
      <div className="absolute right-[12%] top-[16%] h-48 w-48 rounded-full bg-brand/25 blur-3xl" />

      {/* connected nodes */}
      <svg viewBox="0 0 600 612" className="absolute inset-0 h-full w-full">
        <g stroke="#FF6B00" strokeOpacity=".35" strokeWidth="1.5" fill="none" strokeDasharray="4 6">
          <path d="M70 140 C 160 120, 200 200, 300 210" />
          <path d="M530 120 C 470 170, 430 160, 380 230" />
          <path d="M520 470 C 450 450, 420 420, 360 400" />
          <path d="M80 480 C 150 470, 170 420, 230 400" />
        </g>
        {[[70, 140], [530, 120], [520, 470], [80, 480]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="14" fill="#FF6B00" fillOpacity=".12" />
            <circle cx={x} cy={y} r="5.5" fill="#FF6B00" />
          </g>
        ))}
      </svg>

      {/* main dashboard */}
      <Float className="absolute left-[13%] top-[22%] w-[74%]" delay={0.35} range={8} duration={7}>
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-30px_rgba(23,23,23,0.28)]">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFB27A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ml-3 h-5 flex-1 rounded-full bg-cream" />
          </div>
          <div className="grid grid-cols-[1fr_2.4fr] gap-3 p-4">
            <div className="space-y-2">
              {[1, 0, 0, 0, 0].map((on, i) => (
                <div key={i} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${on ? 'bg-brand-50' : ''}`}>
                  <span className={`h-2.5 w-2.5 rounded ${on ? 'bg-brand' : 'bg-line'}`} />
                  <span className={`h-1.5 flex-1 rounded-full ${on ? 'bg-brand/50' : 'bg-line'}`} />
                </div>
              ))}
            </div>
            <div>
              <div className="grid grid-cols-3 gap-2">
                {['Active users', 'Releases', 'Latency'].map((l, i) => (
                  <div key={l} className="rounded-xl border border-line p-2">
                    <div className="text-[9px] text-muted">{l}</div>
                    <div className={`mt-1 h-2.5 rounded-full ${i === 0 ? 'w-3/4 bg-ink' : i === 1 ? 'w-1/2 bg-brand' : 'w-2/3 bg-ink/70'}`} />
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-line p-3">
                <svg viewBox="0 0 260 90" className="h-auto w-full">
                  <defs>
                    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#FF6B00" stopOpacity=".28" />
                      <stop offset="1" stopColor="#FF6B00" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[22, 45, 68].map((y) => <line key={y} x1="0" x2="260" y1={y} y2={y} stroke="#EEE" />)}
                  <path d="M0 74 C 30 70, 40 52, 70 56 S 120 30, 150 38 S 200 14, 230 18 L 260 10 V 90 H 0Z" fill="url(#area)" />
                  <motion.path
                    d="M0 74 C 30 70, 40 52, 70 56 S 120 30, 150 38 S 200 14, 230 18 L 260 10"
                    fill="none" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.8, delay: 1, ease }}
                  />
                  <path d="M0 80 C 40 78, 60 70, 100 70 S 170 60, 200 56 L 260 48" fill="none" stroke="#171717" strokeOpacity=".25" strokeWidth="2" strokeDasharray="3 5" />
                  <circle cx="230" cy="18" r="4.5" fill="#fff" stroke="#FF6B00" strokeWidth="2.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Float>

      {/* code card */}
      <Float className="absolute left-0 top-[6%] w-[46%] sm:left-[1%]" delay={0.55} range={12} duration={6.5}>
        <div className="rounded-2xl bg-ink p-4 font-mono text-[10px] leading-[1.7] text-white/80 shadow-[0_30px_60px_-25px_rgba(23,23,23,0.6)] sm:text-[11px]">
          <div className="mb-2 flex items-center gap-2 text-white/50"><GitBranch className="h-3 w-3" /> main</div>
          <div><span className="text-brand-2">const</span> product = <span className="text-[#FFC79E]">await</span> build({'{'}</div>
          <div className="pl-3">idea: <span className="text-[#FFC79E]">&apos;ambitious&apos;</span>,</div>
          <div className="pl-3">scale: <span className="text-brand-2">Infinity</span>,</div>
          <div>{'}'})</div>
        </div>
      </Float>

      {/* deploy status pill */}
      <Float className="absolute right-[2%] top-[13%]" delay={0.75} range={9} duration={5.5}>
        <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2.5 shadow-[0_20px_40px_-20px_rgba(23,23,23,0.3)]">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>
          <div>
            <div className="text-[11px] font-semibold">Deployed to production</div>
            <div className="text-[10px] text-muted">All checks passed</div>
          </div>
        </div>
      </Float>

      {/* phone */}
      <Float className="absolute bottom-[3%] right-[4%] w-[30%]" delay={0.9} range={14} duration={7.5}>
        <div className="rounded-[26px] border-[5px] border-ink bg-white p-2.5 shadow-[0_30px_60px_-25px_rgba(23,23,23,0.5)]">
          <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-ink/80" />
          <div className="aspect-[1/1] rounded-2xl bg-gradient-to-br from-brand to-brand-2 p-2">
            <Sparkles className="h-4 w-4 text-white" />
            <div className="mt-6 h-1.5 w-2/3 rounded-full bg-white/80" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/50" />
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="mt-2 flex items-center gap-2">
              <span className="h-5 w-5 rounded-md bg-brand-50" />
              <span className="h-1.5 flex-1 rounded-full bg-line" />
            </div>
          ))}
        </div>
      </Float>

      {/* geometry */}
      <Float className="absolute bottom-[8%] left-[6%] w-[22%]" delay={1.05} range={16} duration={8}>
        <IsoCube className="h-auto w-full drop-shadow-[0_24px_24px_rgba(255,107,0,0.25)]" />
      </Float>
      <Float className="absolute left-[44%] top-[2%] w-[11%]" delay={1.2} range={10} duration={6}>
        <div className="aspect-square rounded-full bg-[radial-gradient(circle_at_32%_30%,#FFD2B0,#FF8A33_45%,#E05A00)] shadow-[0_18px_30px_-12px_rgba(255,107,0,0.6)]" />
      </Float>
    </motion.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="home" className="relative overflow-hidden pt-[120px] sm:pt-[140px]">
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-brand-50 blur-3xl" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="lg:col-span-6">
          <motion.span
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
          >
            Software &amp; digital product studio
          </motion.span>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,6.3vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.045em]" aria-label="Big Ideas. Powerful Technology. Limitless Possibilities.">
            {lines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.3 + li * 0.12, ease }}
                >
                  {line.map((p, i) => (
                    <span key={i} className={p.hot ? 'text-brand' : ''}>
                      {p.w}
                      {i < line.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-[34rem] text-[17px] leading-relaxed text-muted sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
          >
            We transform ambitious ideas into powerful digital products. From custom software to intelligent digital experiences, we build technology that helps businesses move forward.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
          >
            <a href="#work" className="btn-primary group">
              Explore Our Work <ArrowDownRight className="h-4 w-4 transition-transform group-hover:rotate-[-45deg]" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost group">
              Start a Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>

      {/* capability marquee */}
      <div className="relative overflow-hidden border-y border-line bg-cream py-5" aria-label="Capabilities">
        <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
          {[...capabilities, ...capabilities].map((c, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink/80 sm:text-xl" aria-hidden={i >= capabilities.length}>
              {c}
              <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 text-brand" aria-hidden="true"><path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" fill="currentColor" /></svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
