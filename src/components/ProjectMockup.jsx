/**
 * Original, representative concept mockups drawn in HTML/SVG for each project type.
 * These are illustrations, not screenshots of client deliverables.
 */

const themes = {
  dark: 'bg-ink',
  light: 'bg-[#F3F3F3]',
  cream: 'bg-brand-50',
  orange: 'bg-brand',
}

const B = ({ w = '100%', c = 'bg-line', h = 'h-1.5', className = '' }) => (
  <span className={`block rounded-full ${h} ${c} ${className}`} style={{ width: w }} />
)

function Browser({ children, dark = false, className = '' }) {
  return (
    <div className={`absolute inset-x-[7%] bottom-0 top-[11%] overflow-hidden rounded-t-[18px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] ${dark ? 'bg-[#1f1f1f]' : 'bg-white'} ${className}`}>
      <div className={`flex items-center gap-1.5 px-3.5 py-2.5 ${dark ? 'border-b border-white/10' : 'border-b border-line'}`}>
        <span className="h-2 w-2 rounded-full bg-brand/70" />
        <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/15' : 'bg-line'}`} />
        <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/15' : 'bg-line'}`} />
        <span className={`ml-2 h-3.5 w-1/3 rounded-full ${dark ? 'bg-white/10' : 'bg-cream'}`} />
      </div>
      <div className="h-full">{children}</div>
    </div>
  )
}

function Phone({ children, className = '', dark = false }) {
  return (
    <div className={`absolute rounded-[28px] border-[5px] border-ink p-2 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.45)] ${dark ? 'bg-[#1f1f1f]' : 'bg-white'} ${className}`}>
      <div className="mx-auto mb-2 h-1.5 w-1/4 rounded-full bg-ink/80" />
      {children}
    </div>
  )
}

function Tee({ className = '', fill = '#171717' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M34 14 20 20 6 38l14 9 6-7v48h48V40l6 7 14-9-14-18-14-6c-2 7-8 11-16 11s-14-4-16-11Z" fill={fill} />
    </svg>
  )
}

function Store({ name }) {
  return (
    <Browser>
      <div className="flex items-center justify-between px-[5%] py-3">
        <span className="font-display text-[13px] font-extrabold tracking-[0.12em]">{name.toUpperCase()}</span>
        <span className="flex gap-3">{[0, 1, 2].map((i) => <B key={i} w="22px" />)}</span>
      </div>
      <div className="mx-[5%] flex items-end justify-between overflow-hidden rounded-xl bg-ink p-[5%]">
        <div>
          <div className="font-display text-[clamp(18px,3vw,34px)] font-extrabold leading-none text-white">DROP <span className="text-brand">26</span></div>
          <span className="mt-3 inline-block rounded-full bg-brand px-3 py-1 text-[9px] font-semibold text-white">Shop the vault</span>
        </div>
        <Tee className="h-[70px] w-[70px] -rotate-6" fill="#FF6B00" />
      </div>
      <div className="mx-[5%] mt-3 grid grid-cols-4 gap-2">
        {['#171717', '#FF8A33', '#e5e5e5', '#FF6B00'].map((f, i) => (
          <div key={i}>
            <div className="grid aspect-square place-items-center rounded-lg bg-[#f5f5f5]"><Tee className="h-3/5 w-3/5" fill={f} /></div>
            <B w="70%" className="mt-1.5" /><B w="40%" c="bg-brand/40" className="mt-1" />
          </div>
        ))}
      </div>
    </Browser>
  )
}

function Fashion({ name }) {
  return (
    <>
      <Phone className="left-[12%] top-[12%] w-[38%] -rotate-[6deg]">
        <div className="text-center font-display text-[10px] font-extrabold tracking-[0.1em]">{name.toUpperCase()}</div>
        <div className="mt-2 grid aspect-[4/5] place-items-center rounded-2xl bg-brand-50"><Tee className="h-4/5 w-4/5" fill="#171717" /></div>
        <B w="60%" className="mt-2" c="bg-ink" /><B w="35%" className="mt-1" c="bg-brand" />
        <div className="mt-2 rounded-full bg-ink py-1.5 text-center text-[8px] font-semibold text-white">Add to bag</div>
      </Phone>
      <Phone className="right-[10%] top-[22%] w-[38%] rotate-[5deg]">
        <div className="grid grid-cols-2 gap-1.5">
          {['#FF6B00', '#171717', '#e5e5e5', '#FF8A33'].map((f, i) => (
            <div key={i} className="grid aspect-square place-items-center rounded-xl bg-[#f5f5f5]"><Tee className="h-4/5 w-4/5" fill={f} /></div>
          ))}
        </div>
        <B w="70%" className="mt-2.5" /><B w="45%" className="mt-1" />
      </Phone>
    </>
  )
}

function Jewels({ name }) {
  return (
    <Browser dark>
      <div className="flex items-center justify-between px-[6%] py-3">
        <span className="font-display text-[12px] font-semibold tracking-[0.3em] text-white">{name.toUpperCase()}</span>
        <B w="40px" c="bg-white/20" />
      </div>
      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-4 px-[6%] pt-2">
        <div>
          <B w="80%" h="h-3" c="bg-white/90" /><B w="55%" h="h-3" c="bg-white/90" className="mt-2" />
          <B w="70%" c="bg-white/25" className="mt-4" /><B w="50%" c="bg-white/25" className="mt-1.5" />
          <span className="mt-4 inline-block rounded-full border border-brand px-3 py-1 text-[9px] font-medium text-brand">Explore collection</span>
        </div>
        <svg viewBox="0 0 120 120" className="w-full" aria-hidden="true">
          <defs>
            <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FF8A33" stopOpacity=".45" /><stop offset="1" stopColor="#FF8A33" stopOpacity="0" /></radialGradient>
            <linearGradient id="band" x1="0" x2="1"><stop offset="0" stopColor="#FFC79E" /><stop offset=".5" stopColor="#FF8A33" /><stop offset="1" stopColor="#C24F00" /></linearGradient>
          </defs>
          <circle cx="60" cy="64" r="56" fill="url(#glow)" />
          <ellipse cx="60" cy="76" rx="30" ry="30" fill="none" stroke="url(#band)" strokeWidth="7" />
          <path d="M44 42h32l10 12-26 22-26-22Z" fill="#fff" />
          <path d="M44 42h32l10 12H34Z" fill="#FFE3CF" />
          <path d="M52 42l8 12 8-12M34 54l26 22 26-22M60 54v22" fill="none" stroke="#FFB27A" strokeWidth="1" />
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 px-[6%]">
        {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/3] rounded-lg bg-white/[0.06] p-2"><span className="mx-auto mt-[18%] block h-1/2 w-1/2 rounded-full border-2 border-brand-2/70" /></div>)}
      </div>
    </Browser>
  )
}

function Saree({ name }) {
  const motif = (
    <svg viewBox="0 0 60 60" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <rect width="60" height="60" fill="#FF6B00" />
      <rect y="0" width="60" height="10" fill="#171717" />
      <path d="M0 10 5 16 10 10 15 16 20 10 25 16 30 10 35 16 40 10 45 16 50 10 55 16 60 10" fill="none" stroke="#FFC79E" strokeWidth="1.4" />
      {[22, 36, 50].map((y) => [6, 18, 30, 42, 54].map((x) => <path key={x + '-' + y} d={`M${x} ${y - 4} ${x + 3} ${y} ${x} ${y + 4} ${x - 3} ${y}Z`} fill="#FFC79E" opacity=".8" />))}
    </svg>
  )
  return (
    <Browser>
      <div className="flex items-center justify-between border-b border-line px-[5%] py-2.5">
        <span className="font-display text-[12px] font-bold tracking-tight">{name}</span>
        <span className="flex gap-2.5">{[0, 1, 2].map((i) => <B key={i} w="20px" />)}</span>
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] gap-3 p-[5%]">
        <div className="relative overflow-hidden rounded-xl">
          <div className="aspect-[4/3.3]">{motif}</div>
          <div className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-1"><B w="48px" c="bg-ink" /><B w="30px" c="bg-brand/50" className="mt-1" /></div>
        </div>
        <div className="grid grid-rows-2 gap-3">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-2 rounded-xl border border-line p-2">
              <div className="w-2/5 overflow-hidden rounded-lg">{motif}</div>
              <div className="flex-1 pt-1"><B w="80%" c="bg-ink/70" /><B w="50%" className="mt-1.5" /><B w="40%" c="bg-brand/50" className="mt-3" /></div>
            </div>
          ))}
        </div>
      </div>
    </Browser>
  )
}

function Cafe({ name }) {
  const items = [['#FF6B00', 'Signature'], ['#171717', 'Cold brew'], ['#FF8A33', 'Bakes']]
  return (
    <>
      <Phone className="left-1/2 top-[9%] w-[44%] -translate-x-1/2">
        <div className="px-1">
          <div className="text-[8px] text-muted">Welcome to</div>
          <div className="font-display text-[11px] font-bold leading-tight">{name}</div>
          <div className="mt-2 flex gap-1">
            {['All', 'Coffee', 'Food'].map((c, i) => <span key={c} className={`rounded-full px-2 py-0.5 text-[7px] font-semibold ${i === 0 ? 'bg-brand text-white' : 'bg-cream text-ink/70'}`}>{c}</span>)}
          </div>
          <div className="mt-2 space-y-1.5">
            {items.map(([c, l]) => (
              <div key={l} className="flex items-center gap-2 rounded-xl bg-[#fafafa] p-1.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z" fill={c} /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke={c} strokeWidth="1.6" /><path d="M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4" stroke={c} strokeWidth="1.3" fill="none" opacity=".6" /></svg>
                </span>
                <div className="flex-1"><div className="text-[8px] font-semibold">{l}</div><B w="60%" className="mt-1" h="h-1" /></div>
                <span className="grid h-4 w-4 place-items-center rounded-full bg-ink text-[8px] leading-none text-white">+</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded-full bg-ink px-2.5 py-1.5 text-[7px] font-semibold text-white">View cart <span className="rounded-full bg-brand px-1.5">2</span></div>
        </div>
      </Phone>
      <div className="absolute bottom-[14%] right-[6%] w-[30%] rounded-2xl bg-white p-2.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" /><span className="text-[8px] font-semibold">Order ready</span></div>
        <B w="80%" className="mt-2" /><B w="55%" className="mt-1" />
      </div>
      <div className="absolute left-[6%] top-[22%] w-[24%] rounded-2xl bg-white p-2.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.35)]">
        <svg viewBox="0 0 40 24" className="h-auto w-full" aria-hidden="true"><path d="M2 20 Q12 4 20 12 T38 6" fill="none" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round" /></svg>
        <B w="70%" className="mt-1.5" />
      </div>
    </>
  )
}

function Fitness({ name }) {
  return (
    <Browser dark>
      <div className="grid h-full grid-cols-[22%_1fr]">
        <div className="space-y-2 border-r border-white/10 p-3">
          <div className="font-display text-[10px] font-bold leading-tight text-white">{name}</div>
          {[1, 0, 0, 0].map((on, i) => <B key={i} c={on ? 'bg-brand' : 'bg-white/15'} className="!mt-3" />)}
        </div>
        <div className="p-3">
          <div className="grid grid-cols-[auto_1fr] items-center gap-4">
            <svg viewBox="0 0 80 80" className="h-[clamp(56px,9vw,96px)] w-[clamp(56px,9vw,96px)] -rotate-90" aria-hidden="true">
              {[[34, 0.78, '#FF6B00'], [25, 0.6, '#FF8A33'], [16, 0.45, '#FFC79E']].map(([r, p, c]) => (
                <g key={r}>
                  <circle cx="40" cy="40" r={r} fill="none" stroke="#ffffff" strokeOpacity=".08" strokeWidth="7" />
                  <circle cx="40" cy="40" r={r} fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * r * p} 999`} />
                </g>
              ))}
            </svg>
            <div className="space-y-2">
              <B w="70%" h="h-2.5" c="bg-white/85" /><B w="45%" c="bg-white/25" />
              <div className="flex gap-1.5 pt-1">{['HIIT', 'Strength', 'Yoga'].map((t, i) => <span key={t} className={`rounded-full px-2 py-0.5 text-[8px] font-semibold ${i ? 'bg-white/10 text-white/70' : 'bg-brand text-white'}`}>{t}</span>)}</div>
            </div>
          </div>
          <div className="mt-4 flex h-[34%] items-end gap-1.5 rounded-xl bg-white/[0.05] p-2.5">
            {[40, 65, 50, 85, 60, 95, 70].map((h, i) => <span key={i} className={`flex-1 rounded-md ${i === 5 ? 'bg-brand' : 'bg-white/20'}`} style={{ height: `${h}%` }} />)}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function Dashboard({ name }) {
  return (
    <Browser>
      <div className="grid h-full grid-cols-[22%_1fr]">
        <div className="space-y-2.5 border-r border-line bg-[#fafafa] p-3">
          <div className="flex items-center gap-1.5"><span className="h-4 w-4 rounded-md bg-brand" /><span className="truncate font-display text-[9px] font-bold">{name}</span></div>
          {[1, 0, 0, 0, 0].map((on, i) => (
            <div key={i} className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${on ? 'bg-brand-50' : ''}`}><span className={`h-2 w-2 rounded-sm ${on ? 'bg-brand' : 'bg-line'}`} /><B c={on ? 'bg-brand/50' : 'bg-line'} /></div>
          ))}
        </div>
        <div className="p-3">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-line p-2">
                <B w="50%" h="h-1" />
                <B w={['70%', '55%', '62%'][i]} h="h-2.5" c={i === 1 ? 'bg-brand' : 'bg-ink'} className="mt-1.5" />
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-[1.6fr_1fr] gap-2">
            <div className="rounded-lg border border-line p-2">
              <svg viewBox="0 0 160 70" className="h-auto w-full" aria-hidden="true">
                {[18, 36, 54].map((y) => <line key={y} x1="0" x2="160" y1={y} y2={y} stroke="#EEE" />)}
                <path d="M0 60 L20 52 40 56 60 40 80 44 100 28 120 32 140 16 160 20" fill="none" stroke="#FF6B00" strokeWidth="2.2" />
                <path d="M0 64 L20 60 40 62 60 54 80 56 100 48 120 50 140 42 160 44" fill="none" stroke="#171717" strokeOpacity=".3" strokeWidth="1.8" />
              </svg>
            </div>
            <div className="grid place-items-center rounded-lg border border-line p-2">
              <svg viewBox="0 0 42 42" className="w-3/4" aria-hidden="true">
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#EEE" strokeWidth="6" />
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#FF6B00" strokeWidth="6" strokeDasharray="62 38" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#171717" strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="63" />
              </svg>
            </div>
          </div>
          <div className="mt-2 space-y-1.5 rounded-lg border border-line p-2">
            {[0, 1, 2].map((i) => <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2"><B w="80%" /><B w="50%" /><span className={`h-2.5 w-8 rounded-full ${i === 1 ? 'bg-brand-50' : 'bg-[#f2f2f2]'}`} /></div>)}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function Billing({ name }) {
  return (
    <>
      <div className="absolute left-[8%] top-[12%] bottom-0 w-[58%] rounded-t-2xl bg-white p-[4%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)]">
        <div className="flex items-start justify-between">
          <div><div className="font-display text-[11px] font-bold">{name}</div><B w="60px" className="mt-1.5" /></div>
          <span className="rounded-md bg-brand-50 px-2 py-1 font-display text-[9px] font-bold text-brand">INVOICE</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3"><div><B w="40%" h="h-1" /><B w="80%" className="mt-1.5" c="bg-ink/60" /></div><div><B w="40%" h="h-1" /><B w="65%" className="mt-1.5" c="bg-ink/60" /></div></div>
        <div className="mt-4 space-y-2 border-t border-line pt-3">
          {[0, 1, 2, 3].map((i) => <div key={i} className="grid grid-cols-[2fr_1fr_1fr] gap-3"><B w="85%" /><B w="40%" /><B w="60%" c="bg-ink/40" /></div>)}
        </div>
        <div className="mt-4 flex justify-end border-t border-line pt-3"><div className="w-1/2 space-y-1.5"><B /><B w="80%" /><B h="h-2.5" c="bg-brand" /></div></div>
      </div>
      <div className="absolute right-[6%] top-[22%] w-[34%] space-y-2.5">
        {[['bg-brand', 'Paid'], ['bg-ink', 'Pending'], ['bg-brand-2', 'Draft']].map(([c, l]) => (
          <div key={l} className="flex items-center gap-2 rounded-xl bg-white p-2.5 shadow-[0_16px_30px_-15px_rgba(0,0,0,0.3)]">
            <span className={`h-6 w-6 shrink-0 rounded-lg ${c}`} />
            <div className="flex-1"><div className="text-[9px] font-semibold">{l}</div><B w="70%" className="mt-1" h="h-1" /></div>
          </div>
        ))}
      </div>
    </>
  )
}

function Studio({ name, dark }) {
  const ink = dark ? 'text-white' : 'text-ink'
  return (
    <Browser dark={dark}>
      <div className="flex items-center justify-between px-[6%] py-3">
        <span className={`h-2 w-10 rounded-full ${dark ? 'bg-white/70' : 'bg-ink'}`} />
        <span className="flex gap-2.5">{[0, 1, 2].map((i) => <B key={i} w="18px" c={dark ? 'bg-white/20' : 'bg-line'} />)}</span>
      </div>
      <div className="px-[6%]">
        <div className={`font-display text-[clamp(22px,4.2vw,46px)] font-extrabold leading-[0.92] tracking-[-0.04em] ${ink}`}>
          {name.split(' ').map((w, i, a) => (
            <span key={i} className={i === a.length - 1 ? 'text-brand' : ''}>{w}{i < a.length - 1 ? ' ' : ''}</span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[2fr_1fr_1fr] gap-2">
          <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-brand to-brand-2" />
          <div className={`aspect-[2/3] rounded-lg ${dark ? 'bg-white/10' : 'bg-ink'}`} />
          <div className="aspect-[2/3] rounded-lg bg-[radial-gradient(circle_at_30%_30%,#FFD2B0,#FF8A33)]" />
        </div>
      </div>
    </Browser>
  )
}

function Vintage({ name }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-4 px-[6%]">
      <div className="font-display text-[clamp(16px,2.6vw,26px)] font-bold tracking-[-0.02em] text-white">{name}</div>
      <div className="relative -mx-[6%] rotate-[-3deg] bg-[#0d0d0d] py-3">
        <div className="absolute inset-x-0 top-1 flex justify-around">{Array.from({ length: 18 }).map((_, i) => <span key={i} className="h-1.5 w-2.5 rounded-sm bg-white/25" />)}</div>
        <div className="absolute inset-x-0 bottom-1 flex justify-around">{Array.from({ length: 18 }).map((_, i) => <span key={i} className="h-1.5 w-2.5 rounded-sm bg-white/25" />)}</div>
        <div className="flex gap-2 px-3 py-2">
          {['from-[#FFC79E] to-[#C24F00]', 'from-[#FF8A33] to-[#5a2a00]', 'from-[#FFE3CF] to-[#FF6B00]', 'from-[#d9a27a] to-[#3b1d06]', 'from-[#FFB27A] to-[#8a3a00]'].map((g, i) => (
            <div key={i} className={`relative aspect-[4/3] flex-1 overflow-hidden rounded-sm bg-gradient-to-br ${g}`}>
              <span className="absolute bottom-[18%] left-[20%] h-[45%] w-[30%] rounded-t-full bg-black/25" />
              <span className="absolute right-[18%] top-[18%] h-[22%] w-[22%] rounded-full bg-white/50" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-full border border-white/30 px-3 py-1 text-[9px] font-medium text-white/80">Archive</span>
        <span className="rounded-full bg-brand px-3 py-1 text-[9px] font-semibold text-white">Book a shoot</span>
      </div>
    </div>
  )
}

export default function ProjectMockup({ project }) {
  const { mockup, theme, name } = project
  const dark = theme === 'dark'
  const map = {
    store: <Store name={name} />,
    fashion: <Fashion name={name} />,
    jewels: <Jewels name={name} />,
    saree: <Saree name={name} />,
    cafe: <Cafe name={name} />,
    fitness: <Fitness name={name} />,
    dashboard: <Dashboard name={name} />,
    billing: <Billing name={name} />,
    studio: <Studio name={name} dark={dark} />,
    vintage: <Vintage name={name} />,
  }
  return (
    <div className={`relative h-full w-full overflow-hidden ${themes[theme] || themes.light}`} aria-hidden="true">
      {theme === 'orange' && <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.25),transparent_55%)]" />}
      {dark && <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(255,107,0,0.28),transparent_55%)]" />}
      {map[mockup]}
    </div>
  )
}
