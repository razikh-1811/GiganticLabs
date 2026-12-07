/**
 * GiganticLabs logo: a rounded-square mark holding a geometric "G" that opens
 * into an orbiting node (an idea breaking out of its frame), plus the wordmark.
 */
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#FF6B00" />
      <path
        d="M27.5 14.2A9 9 0 1 0 29 22h-8.5"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.6" cy="11.4" r="2.6" fill="#fff" />
    </svg>
  )
}

export default function Logo({ className = '', light = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className={`font-display text-[19px] font-bold tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>
        Gigantic<span className="text-brand">Labs</span>
      </span>
    </span>
  )
}
