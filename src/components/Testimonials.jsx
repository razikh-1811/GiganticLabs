import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../data/site'
import { Reveal, SectionIntro } from './ui'

export default function Testimonials() {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  const go = useCallback((i) => {
    const el = track.current
    if (!el) return
    const n = Math.max(0, Math.min(testimonials.length - 1, i))
    const card = el.children[n]
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const cards = [...el.children]
      let best = 0
      let dist = Infinity
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - el.offsetLeft - el.scrollLeft)
        if (d < dist) { dist = d; best = i }
      })
      setActive(best)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
  }

  return (
    <section id="testimonials" className="section overflow-hidden bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionIntro eyebrow="Testimonials" title="Trusted Collaboration. Meaningful Results." highlight={['Meaningful', 'Results.']} />
          <div className="flex gap-2">
            {[[-1, ChevronLeft, 'Previous testimonial'], [1, ChevronRight, 'Next testimonial']].map(([d, I, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => go(active + d)}
                disabled={d < 0 ? active === 0 : active === testimonials.length - 1}
                aria-label={label}
                className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white transition hover:border-brand hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-40"
              >
                <I className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div
            ref={track}
            tabIndex={0}
            onKeyDown={onKey}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
          >
            {testimonials.map((t, i) => (
              <figure
                key={i}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${testimonials.length}`}
                className={`relative flex min-w-0 shrink-0 basis-[88%] snap-start flex-col rounded-[28px] border bg-white p-7 transition-all duration-500 sm:basis-[62%] sm:p-10 lg:basis-[48%] ${
                  i === active ? 'border-brand/30 shadow-[0_30px_60px_-35px_rgba(255,107,0,0.6)]' : 'border-line opacity-80'
                }`}
              >
                <div className="flex items-start justify-between">
                  <Quote className="h-9 w-9 fill-brand text-brand" aria-hidden="true" />
                  {t.placeholder && (
                    <span className="rounded-full border border-brand/30 bg-brand-50 px-2.5 py-0.5 text-[12px] font-medium text-brand">Placeholder</span>
                  )}
                </div>
                <blockquote className="mt-8 font-display text-[clamp(1.15rem,2vw,1.5rem)] font-medium leading-snug tracking-[-0.015em]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-10">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-50 font-display font-bold text-brand" aria-hidden="true">
                    {t.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}, {t.company}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-brand' : 'w-2 bg-ink/15'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
