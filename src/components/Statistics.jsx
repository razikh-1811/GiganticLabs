import { stats } from '../data/site'
import { Reveal, SplitHeading } from './ui'

export default function Statistics() {
  const hasPlaceholders = stats.some((s) => !s.verified)
  return (
    <section id="stats" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] bg-brand-50 px-6 py-14 sm:px-12 sm:py-20">
          <div className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent)]" aria-hidden="true" />
          <div className="relative">
            <SplitHeading text="Driven by Innovation. Built for Impact." highlight={['Impact']} className="h-section max-w-2xl" />

            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="border-t border-brand/25 pt-6">
                  <dt className="text-[15px] font-medium text-ink/70">{s.label}</dt>
                  <dd className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-none tracking-[-0.04em] text-brand">{s.value}</span>
                  </dd>
                  {!s.verified && (
                    <span className="mt-3 inline-block rounded-full border border-brand/30 bg-white px-2.5 py-0.5 text-[12px] font-medium text-brand">Placeholder</span>
                  )}
                </Reveal>
              ))}
            </dl>

            {hasPlaceholders && (
              <p className="mt-12 text-[13px] text-ink/60">
                Figures above are placeholders. Replace them with verified company data in <code className="rounded bg-white px-1.5 py-0.5">src/data/site.js</code>.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
