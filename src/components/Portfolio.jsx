import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { projectFilters, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import { Reveal, SplitHeading, ease } from './ui'

// Asymmetric rows on a 12-column grid: 7/5, 5/7, then 4/4/4, repeating.
const rowPatterns = [[7, 5], [5, 7], [4, 4, 4]]
const spanClass = { 4: 'lg:col-span-4', 5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 12: 'lg:col-span-12' }

function layoutFor(count) {
  const out = []
  let r = 0
  while (out.length < count) {
    const left = count - out.length
    let row = rowPatterns[r % rowPatterns.length]
    if (left < row.length) row = left === 1 ? [12] : r % 2 ? [5, 7] : [7, 5]
    row.forEach((span) => out.push({ span, tall: row.length <= 2 }))
    r++
  }
  return out
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const layout = layoutFor(list.length)
  const counts = useMemo(() => {
    const c = { all: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1))
    return c
  }, [])

  return (
    <section id="work" className="section">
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

        <Reveal delay={0.1} className="mt-12">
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

        <motion.ul layout={!reduce} className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease, delay: reduce ? 0 : Math.min(i, 6) * 0.04 }}
                className={`${spanClass[layout[i].span]} ${layout[i].span === 12 ? 'md:col-span-2' : ''}`}
              >
                <ProjectCard project={p} index={projects.indexOf(p)} tall={layout[i].tall} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-12 text-center text-[13px] text-muted">
          Project visuals are original concept illustrations, not screenshots of the delivered products.
        </p>
      </div>
    </section>
  )
}
