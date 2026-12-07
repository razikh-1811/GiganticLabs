import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { LogoMark } from './Logo'

/*
 * Opening intro (~4s), in the style of award-winning studio preloaders:
 *
 *  1. Masked letter reveal: "Gigantic / Labs" rise into view letter by letter,
 *     while a slim progress line and counter run along the bottom.
 *  2. "Labs" slides out through its mask as "Gigantic" glides into the tagline,
 *     whose words rise up through their own masks.
 *  3. The tagline slides away and "Gigantic" flies into the navbar logo, shrinking
 *     onto the exact position of the real "Gigantic" there, while a white panel and
 *     then an orange panel wipe upward to reveal the site. The overlay then disappears
 *     and the real navbar logo is already in place, so the hand-off is invisible.
 *
 * Everything stays mounted and moves with GPU transforms / clip-path, so nothing cuts.
 * Scroll, tap or any key skips to the final step.
 */

const TAGLINE = { before: 'Turning', rest: 'challenges', after: 'into elegant solutions' }
const TAGLINE_TEXT = `${TAGLINE.before} gigantic ${TAGLINE.rest} ${TAGLINE.after}.`

const expoOut = [0.16, 1, 0.3, 1]
const inOut = [0.76, 0, 0.24, 1]

// Timeline (ms)
const T_TAGLINE = 1150
const T_EXIT = 2750
const WIPE_DELAY = 0.2 // s after exit starts
const WIPE = 0.95 // s
const PANEL_LAG = 0.12 // orange panel follows the white one
const FLY = 1.05 // s, "Gigantic" into the navbar
const ASSEMBLE = 0.4 // s after exit: mark + "Labs" start assembling in the navbar
const DONE_AFTER_EXIT = Math.max((WIPE_DELAY + WIPE + PANEL_LAG) * 1000, (ASSEMBLE + 0.1 + 0.09 + 0.9) * 1000) + 60

const big = 'font-display font-bold tracking-[-0.03em] text-[clamp(2.75rem,8.4vw,6rem)]' // logo + travelling word
const tag = 'font-display font-bold tracking-[-0.03em] text-[clamp(1.75rem,5.4vw,4.75rem)]' // tagline
const cell = '[grid-area:1/1]'
// Clip only vertically, so letters can rise through the line without side bearings being cut.
const mask = 'inline-block pb-[0.16em] -mb-[0.16em] [overflow-x:visible] [overflow-y:clip]'

function Masked({ children, show, delay = 0, exitTo = '-135%', className = '', hidden = false, tilt = 0 }) {
  if (hidden) return <span className={`${mask} ${className}`}><span className="inline-block">{children}</span></span>
  return (
    <span className={`${mask} ${className}`}>
      <motion.span
        className="inline-block origin-bottom-left will-change-transform"
        initial={{ y: '135%', rotate: tilt }}
        animate={{ y: show === 'in' ? '0%' : show === 'out' ? exitTo : '135%', rotate: show === 'in' ? 0 : show === 'out' ? -tilt : tilt }}
        transition={{ duration: show === 'out' ? 0.55 : 0.9, delay, ease: show === 'out' ? inOut : expoOut }}
      >
        {children}
      </motion.span>
    </span>
  )
}

// "Gigantic" split into masked letters (same markup for the slots and the moving word, so widths match)
const letters = 'Gigantic'.split('')
function Word({ animated = false, show, baseDelay = 0 }) {
  return letters.map((c, i) =>
    animated
      ? <Masked key={i} show={show} delay={baseDelay + i * 0.035}>{c}</Masked>
      : <Masked key={i} hidden>{c}</Masked>,
  )
}

// Union of the glyph boxes of all text nodes inside `el` (viewport coordinates)
function textRect(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity
  while (walker.nextNode()) {
    range.selectNodeContents(walker.currentNode)
    const q = range.getBoundingClientRect()
    if (!q.width) continue
    l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom)
  }
  return { left: l, top: t, width: r - l, height: b - t }
}

function navLogoParts() {
  const link = document.querySelector('header a[aria-label="GiganticLabs home"]')
  const labs = link?.querySelector('.font-display .text-brand')
  const mark = link?.querySelector('svg')
  if (!labs || !mark) return null
  const range = document.createRange()
  range.selectNodeContents(labs)
  return { labs: range.getBoundingClientRect(), mark: mark.getBoundingClientRect() }
}

// "Labs" + mark drawn exactly over the navbar logo, assembling as "Gigantic" lands
function NavAssemble({ parts, delay }) {
  const probe = useRef(null) // static copy, measured to align glyphs exactly
  const [d, setD] = useState({ x: 0, y: 0 })
  useLayoutEffect(() => {
    if (!probe.current) return
    const t = textRect(probe.current)
    setD({ x: parts.labs.left - t.left, y: parts.labs.top - t.top })
  }, [parts])
  const cls = 'absolute whitespace-nowrap font-display text-[19px] font-bold leading-none tracking-[-0.03em] text-brand'
  const { labs, mark } = parts
  return (
    <>
      <motion.span
        className="absolute"
        style={{ left: mark.left, top: mark.top, width: mark.width, height: mark.height }}
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, delay, ease: expoOut }}
      >
        <LogoMark className="h-full w-full" />
      </motion.span>
      <span ref={probe} className={`${cls} opacity-0`} style={{ left: labs.left, top: labs.top }}>
        {'Labs'.split('').map((c, i) => <Masked key={i} hidden>{c}</Masked>)}
      </span>
      <span className={cls} style={{ left: labs.left, top: labs.top, transform: `translate(${d.x}px, ${d.y}px)` }}>
        {'Labs'.split('').map((c, i) => <Masked key={i} show="in" delay={delay + 0.1 + i * 0.03}>{c}</Masked>)}
      </span>
    </>
  )
}

function navLogoWordRect() {
  const word = document.querySelector('header a[aria-label="GiganticLabs home"] .font-display')
  const node = word?.firstChild
  if (!node || node.nodeType !== 3) return null
  const range = document.createRange()
  range.selectNodeContents(node)
  return range.getBoundingClientRect()
}

export default function OpeningIntro({ onReveal, onDone }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState(0) // 0 logo · 1 tagline · 2 exit
  const [wiping, setWiping] = useState(false)
  const [gone, setGone] = useState(false)
  const [slots, setSlots] = useState(null)
  const [navParts, setNavParts] = useState(null)
  const box = useRef(null)
  const slotRefs = [useRef(null), useRef(null)]
  const ref = useRef(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const ms = useMotionValue(1)
  const progress = useMotionValue(0)
  const counter = useTransform(progress, (v) => String(Math.round(v)).padStart(3, '0'))
  const bar = useTransform(progress, (v) => v / 100)

  useEffect(() => {
    if (reduce) { onReveal?.(); onDone?.(); setGone(true) }
  }, [reduce]) // eslint-disable-line react-hooks/exhaustive-deps

  // Slot positions (top-left + scale) of "Gigantic" in the logo and the tagline
  const measure = useCallback(() => {
    const b = box.current?.getBoundingClientRect()
    const g = ref.current
    if (!b || !g) return
    const baseW = g.offsetWidth
    setSlots(slotRefs.map((s) => {
      const r = s.current.getBoundingClientRect()
      return { x: r.left - b.left, y: r.top - b.top, scale: r.width / baseW }
    }))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (reduce) return
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box.current)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [measure, reduce])

  // Timeline
  useEffect(() => {
    if (reduce) return
    const p = animate(progress, 100, { duration: 2.5, ease: [0.45, 0, 0.2, 1], delay: 0.15 })
    const a = setTimeout(() => setPhase((v) => Math.max(v, 1)), T_TAGLINE)
    const b = setTimeout(() => setPhase((v) => Math.max(v, 2)), T_EXIT)
    return () => { p.stop(); clearTimeout(a); clearTimeout(b) }
  }, [reduce, progress])

  // Place "Gigantic" on its slot (instantly on first measure/resize, gliding on phase change)
  const shown = useRef(null)
  useEffect(() => {
    if (!slots || phase === 2) return
    const s = slots[phase]
    const moving = shown.current !== null && shown.current !== phase
    shown.current = phase
    if (!moving) { mx.set(s.x); my.set(s.y); ms.set(s.scale); return }
    const o = { duration: 0.95, ease: inOut }
    const c = [animate(mx, s.x, o), animate(my, s.y, o), animate(ms, s.scale, o)]
    return () => c.forEach((x) => x.stop())
  }, [slots, phase, mx, my, ms])

  // Exit: fly "Gigantic" onto the navbar logo, wipe the panels, then remove the overlay
  useEffect(() => {
    if (phase !== 2) return
    const flights = []
    const nav = navLogoWordRect()
    setNavParts(navLogoParts())
    const el = ref.current
    const b = box.current?.getBoundingClientRect()
    if (nav && el && b) {
      const s = ms.get()
      const er = el.getBoundingClientRect()
      const tr = textRect(el)
      const offX = (tr.left - er.left) / s
      const offY = (tr.top - er.top) / s
      const w = tr.width / s
      const st = nav.width / w
      const o = { duration: FLY, ease: inOut }
      flights.push(
        animate(ms, st, o),
        animate(mx, nav.left - b.left - offX * st, o),
        animate(my, nav.top - b.top - offY * st, o),
      )
    }
    const w = setTimeout(() => { setWiping(true); onReveal?.() }, WIPE_DELAY * 1000)
    const d = setTimeout(() => { setGone(true); onDone?.() }, DONE_AFTER_EXIT)
    return () => { flights.forEach((f) => f.stop()); clearTimeout(w); clearTimeout(d) }
  }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  // Lock scroll while covered; any input skips to the exit
  useEffect(() => {
    if (reduce || gone) return
    const html = document.documentElement
    html.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    const skip = () => setPhase((v) => Math.max(v, 2))
    const opts = { passive: true }
    window.addEventListener('wheel', skip, opts)
    window.addEventListener('touchmove', skip, opts)
    window.addEventListener('keydown', skip)
    return () => {
      html.style.overflow = ''
      window.removeEventListener('wheel', skip, opts)
      window.removeEventListener('touchmove', skip, opts)
      window.removeEventListener('keydown', skip)
    }
  }, [reduce, gone])

  if (gone) return null

  // Curtain panel with a curved trailing edge that sags while lifting, then flattens.
  const panel = (color, lag) => (
    <motion.div
      className="absolute inset-x-0 top-0 h-full will-change-transform"
      initial={false}
      animate={{ y: wiping ? '-122vh' : '0vh' }}
      transition={{ duration: WIPE, delay: wiping ? lag : 0, ease: inOut }}
    >
      <div className={`absolute inset-0 ${color}`} />
      <svg className={`absolute left-0 top-full h-[22vh] w-full ${color === 'bg-white' ? 'text-white' : 'text-brand'}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          fill="currentColor"
          initial={false}
          animate={{ d: wiping ? 'M0 -1 H100 V0 Q50 0 0 0 Z' : 'M0 -1 H100 V0 Q50 100 0 0 Z' }}
          transition={{ duration: WIPE, delay: wiping ? lag : 0, ease: [0.5, 0, 0.3, 1] }}
        />
      </svg>
    </motion.div>
  )
  const tagState = phase === 1 ? 'in' : phase === 2 ? 'out' : 'wait'
  const tagWords = (text, start) =>
    text.split(' ').map((w, i) => (
      <Masked key={w + i} tilt={5} show={tagState} delay={phase === 2 ? (start + i) * 0.025 : 0.3 + (start + i) * 0.055}>{w}</Masked>
    ))

  return (
    <div
      role="img"
      aria-label={`Gigantic Labs. ${TAGLINE_TEXT}`}
      className={`fixed inset-0 z-[80] ${wiping ? 'pointer-events-none' : ''}`}
      onClick={() => setPhase((v) => Math.max(v, 2))}
    >
      {/* Panels: white on top, brand orange underneath; both wipe upward */}
      {panel('bg-brand', PANEL_LAG)}
      {panel('bg-white', 0)}

      {/* Content */}
      <div className="absolute inset-0 grid place-items-center px-5">
        <div ref={box} aria-hidden="true" className="relative grid place-items-center text-center text-ink">
          {/* Logo layout */}
          <div className={`${cell} ${big} flex flex-col items-center leading-none`}>
            <span ref={slotRefs[0]} className="inline-block whitespace-nowrap opacity-0"><Word /></span>
            <span className="mt-[0.04em] inline-block whitespace-nowrap text-brand">
              {'Labs'.split('').map((c, i) => (
                <Masked key={i} show={phase === 0 ? 'in' : 'out'} delay={phase === 0 ? 0.22 + i * 0.035 : i * 0.03}>{c}</Masked>
              ))}
            </span>
          </div>

          {/* Tagline layout */}
          <div className={`${cell} ${tag} flex flex-col items-center gap-y-[0.08em] leading-none`}>
            <span className="flex flex-wrap items-baseline justify-center gap-x-[0.25em]">
              {tagWords(TAGLINE.before, 0)}
              <span ref={slotRefs[1]} className="inline-block whitespace-nowrap opacity-0"><Word /></span>
              {tagWords(TAGLINE.rest, 1)}
            </span>
            <span className="flex flex-wrap justify-center gap-x-[0.25em]">{tagWords(TAGLINE.after, 2)}</span>
          </div>

          {/* The single travelling "Gigantic" */}
          <span className="absolute left-0 top-0" style={{ opacity: slots ? 1 : 0 }}>
            <motion.span
              ref={ref}
              className={`${big} inline-block origin-top-left whitespace-nowrap leading-none will-change-transform`}
              style={{ x: mx, y: my, scale: ms }}
              initial={false}
              animate={{ color: phase === 1 ? '#FF6B00' : '#171717' }}
              transition={{ duration: 0.4, delay: phase === 1 ? 0.35 : 0, ease: 'easeInOut' }}
            >
              <Word animated show="in" baseDelay={0.1} />
            </motion.span>
          </span>
        </div>
      </div>

      {navParts && <div className="pointer-events-none absolute inset-0" aria-hidden="true"><NavAssemble parts={navParts} delay={ASSEMBLE} /></div>}

      {/* Progress line + counter */}
      <motion.div
        className="absolute inset-x-5 bottom-6 flex items-center gap-4 sm:inset-x-10 sm:bottom-8"
        animate={{ opacity: phase === 2 ? 0 : 1 }}
        transition={{ duration: 0.35 }}
        aria-hidden="true"
      >
        <div className="h-px flex-1 overflow-hidden bg-line">
          <motion.div className="h-full origin-left bg-brand" style={{ scaleX: bar }} />
        </div>
        <motion.span className="font-display text-[13px] font-semibold tabular-nums text-muted">{counter}</motion.span>
      </motion.div>
    </div>
  )
}
