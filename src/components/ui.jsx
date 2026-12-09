import { motion, useReducedMotion } from 'framer-motion'
import {
  Circle, Code2, Globe, Handshake, Layers, Lightbulb, PenTool, Rocket, Search, Server, ShieldCheck, Smartphone, Sparkles, TrendingUp,
} from 'lucide-react'

const icons = { Code2, Globe, Handshake, Layers, Lightbulb, PenTool, Rocket, Search, Server, ShieldCheck, Smartphone, Sparkles, TrendingUp }

export const ease = [0.22, 1, 0.36, 1]

/** Fades and lifts its children into view once. Respects reduced motion. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Staggered word-by-word reveal for headings. `highlight` words render in orange. */
export function SplitHeading({ text, highlight = [], className = '', as = 'h2', delay = 0 }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => {
        const clean = w.replace(/[.,]/g, '')
        const hot = highlight.includes(clean)
        return (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${hot ? 'text-brand' : ''}`}
              variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.75, ease } } }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && ' '}
          </span>
        )
      })}
    </Tag>
  )
}

export function Icon({ name, ...props }) {
  const C = icons[name] || Circle
  return <C aria-hidden="true" {...props} />
}

export function SectionIntro({ eyebrow, title, highlight, text, align = 'left', className = '' }) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <SplitHeading text={title} highlight={highlight} className="h-section mt-5" />
      {text && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-lg leading-relaxed text-muted ${center ? 'mx-auto' : ''} max-w-xl`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}

/** Brand-icon SVGs (Lucide no longer ships brand marks). */
export function SocialIcon({ name, className = 'h-4 w-4' }) {
  const paths = {
    linkedin: (
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75ZM9.5 9.75h3.83v1.54h.06c.53-1 1.84-2.06 3.8-2.06 4.06 0 4.81 2.67 4.81 6.14V21h-4v-5.04c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.31-1.94 2.66V21h-4V9.75Z" />
    ),
    instagram: (
      <path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 4.86a4.94 4.94 0 1 0 0 9.88 4.94 4.94 0 0 0 0-9.88Zm0 8.15a3.21 3.21 0 1 1 0-6.42 3.21 3.21 0 0 1 0 6.42Zm5.14-9.5a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" />
    ),
    github: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    ),
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

/**
 * Content that stays hidden on mouse devices until its `group` is hovered or focused,
 * expanding smoothly. Touch screens (no hover) always show it.
 */
export function HoverReveal({ children, className = '' }) {
  return (
    <div
      className={`grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] can-hover:grid-rows-[0fr] can-hover:opacity-0 can-hover:group-hover:grid-rows-[1fr] can-hover:group-hover:opacity-100 can-hover:group-focus-visible:grid-rows-[1fr] can-hover:group-focus-visible:opacity-100 ${className}`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}
