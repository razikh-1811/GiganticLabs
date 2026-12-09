import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { projectFilters, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import { Reveal, SplitHeading, ease } from './ui'

// Projects slide sideways in an endless row (like the capabilities strip under the hero).
// Hovering or focusing a card pauses the row so it can be clicked.
const SPEED = 45 // pixels per second
const MIN_FOR_MARQUEE = 3 // fewer projects than this: shown as a still row instead
const cardWidth = 'w-[280px] sm:w-[360px] lg:w-[420px]'

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const counts = useMemo(() => {
    const c = { all: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1))
    return c
  }, [])

  const moving = !reduce && list.length >= MIN_FOR_MARQUEE
  const viewport = useRef(null)
  const firstItem = useRef(null)
  const [reps, setReps] = useState(1) // copies of the list in one half of the track, so it always fills the screen
  const [duration, setDuration] = useState(60)

  useLayoutEffect(() => {
    if (!moving) return
    const measure = () => {
      const vw = viewport.current?.offsetWidth || 0
      const itemW = firstItem.current?.offsetWidth || 0
      if (!vw || !itemW) return
      const listW = itemW * list.length
      const r = Math.max(1, Math.ceil(vw / listW))
      setReps(r)
      setDuration((listW * r) / SPEED)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (viewport.current) ro.observe(viewport.current)
    return () => ro.disconnect()
  }, [moving, list.length])

  // One half = the list repeated `reps` times; the track holds two halves and slides by -50%.
  const half = moving ? Array.from({ length: reps }, () => list).flat() : list
  const items = moving ? [...half, ...half] : half

  return (
    <section id="work" className="section overflow-hidden">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal><span className="eyebrow">Selected work</span></Reveal>
            <SplitHeading text="Selected Work. Real Ideas. Digital Impact." highlight={['Impact']} className="h-section mt-5" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted">A collection of digital experiences, platforms, and solutions built to bring ambitious ideas to life.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div role="group" aria-label="Filter projects by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            <LayoutGroup id="filters">
              {projectFilters.map((f) => {
                const on = filter === f.value
                return (
                  <button
                    key={f.value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(f.value)}
                    className={`relative min-h-11 shrink-0 rounded-full border px-5 text-[14px] font-medium transition-colors ${
                      on ? 'border-brand text-white' : 'border-line bg-white text-ink hover:border-ink'
                    }`}
                  >
                    {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ duration: 0.4, ease }} />}
                    <span className="relative flex items-center gap-2">
                      {f.label}
                      <span className={`text-[12px] ${on ? 'text-white/80' : 'text-muted'}`}>{counts[f.value] || 0}</span>
                    </span>
                  </button>
                )
              })}
            </LayoutGroup>
          </div>
        </Reveal>
      </div>

      {/* Full-width sliding row */}
      <div
        ref={viewport}
        className={`mt-8 ${moving ? '[mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]' : 'overflow-x-auto [scrollbar-width:none]'}`}
        aria-label="Projects"
        role="region"
      >
        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className={`flex w-max ${
            moving
              ? 'animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]'
              : 'mx-auto px-5 sm:px-8 lg:px-10'
          }`}
          style={moving ? { animationDuration: `${duration}s` } : undefined}
        >
          {items.map((p, i) => {
            const copy = moving && i >= list.length // repeats exist only to make the loop seamless
            return (
              <li
                key={`${p.id}-${i}`}
                ref={i === 0 ? firstItem : undefined}
                className={`${cardWidth} shrink-0 pr-5`}
                aria-hidden={copy || undefined}
              >
                <ProjectCard project={p} tall={false} copy={copy} />
              </li>
            )
          })}
        </motion.ul>
      </div>

      <p className="container-x mt-8 text-center text-[13px] text-muted">
        Project visuals are original concept illustrations, not screenshots of the delivered products.
      </p>
    </section>
  )
}