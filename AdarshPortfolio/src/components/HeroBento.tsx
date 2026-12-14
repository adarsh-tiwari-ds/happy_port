import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  Check,
  Clock,
  Copy,
  GraduationCap,
  MapPin,
  Terminal,
} from 'lucide-react'
import { profile } from '../data/portfolioData'
import { cn } from '../lib/utils'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const cardBase =
  'relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/80 p-6 sm:p-7'

function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(cardBase, 'group', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.09), transparent 70%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

function useIstClock() {
  const formatter = useRef(
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }),
  )
  const [time, setTime] = useState(() => formatter.current.format(new Date()))

  useEffect(() => {
    const tick = () => setTime(formatter.current.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

export default function HeroBento() {
  const [imgError, setImgError] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | undefined>(undefined)
  const istTime = useIstClock()

  useEffect(() => {
    return () => {
      if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const copyEmail = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(profile.email)
      ok = true
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = profile.email
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        ok = false
      }
    }
    if (ok) {
      setCopied(true)
      if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000)
    }
  }

  const motionProps = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' as const },
    transition: { duration: 0.5, delay, ease: 'easeOut' as const },
  })

  return (
    <section
      id="home"
      className="scroll-mt-24 bg-[#09090B] bg-grid font-sans text-zinc-100"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-32 sm:px-6 sm:pt-36">
        <div className="grid gap-4 md:grid-cols-3">
          {/* Main identity card */}
          <motion.div {...motionProps(0)} className="md:col-span-2">
            <SpotlightCard className="h-full">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {imgError ? (
                    <div
                      aria-hidden="true"
                      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-white/15 bg-zinc-800 font-mono text-2xl font-bold text-white sm:h-32 sm:w-32 sm:text-4xl"
                    >
                      {profile.monogram}
                    </div>
                  ) : (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-white/15 bg-zinc-800 sm:h-32 sm:w-32">
                      <img
                        src={profile.photoUrl}
                        alt="Portrait of Adarsh Tiwari"
                        width={1254}
                        height={1254}
                        decoding="async"
                        className="absolute inset-0 h-full w-full origin-[54%_30%] scale-[2.15] object-cover"
                        onError={() => setImgError(true)}
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                      {profile.headline}
                    </p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      Hi, I&apos;m Adarsh Tiwari
                    </h1>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  </span>
                  {profile.availability}
                </span>
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300">
                {profile.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {profile.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('skills')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  Explore Stack
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
                <span className="inline-flex items-center gap-1.5 text-sm text-zinc-400">
                  <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* IST clock card */}
          <motion.div {...motionProps(0.08)}>
            <SpotlightCard className="h-full">
              <div className="flex items-center gap-2 text-zinc-400">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.18em]">
                  Ayodhya, UP — IST
                </p>
              </div>
              <p
                className="mt-4 font-mono text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl"
                aria-live="off"
              >
                {istTime}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                Local time in Ayodhya, Uttar Pradesh — updates every second.
              </p>
              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-zinc-500">
                Asia/Kolkata · UTC+5:30
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Education & focus card */}
          <motion.div {...motionProps(0.12)}>
            <SpotlightCard className="h-full">
              <div className="flex items-center gap-2 text-zinc-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-mono text-xs uppercase tracking-[0.18em]">
                  Education
                </h2>
              </div>
              <p className="mt-4 text-base font-semibold leading-snug text-white">
                {profile.education.degree}
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                {profile.education.university}
              </p>

              <p className="mt-6 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Currently focusing on
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.currentFocus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Terminal card */}
          <motion.div {...motionProps(0.18)} className="md:col-span-2">
            <SpotlightCard className="h-full p-0">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                <Terminal className="ml-2 h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-400">
                  adarsh_pipeline.py
                </span>
                <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-wider text-zinc-600 sm:inline">
                  illustrative snippet
                </span>
              </div>
              <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-6 text-zinc-300">
                <code>
                  <span className="text-zinc-500"># illustrative snippet — learning workflow</span>
                  {'\n'}
                  <span className="text-emerald-300">import</span> pandas{' '}
                  <span className="text-emerald-300">as</span> pd{'\n'}
                  <span className="text-emerald-300">import</span> matplotlib.pyplot{' '}
                  <span className="text-emerald-300">as</span> plt{'\n'}
                  {'\n'}
                  df = pd.read_csv(<span className="text-emerald-300">&quot;data.csv&quot;</span>)
                  {'\n'}
                  df = df.dropna(){'\n'}
                  summary = df.groupby(<span className="text-emerald-300">&quot;category&quot;</span>).mean()
                  {'\n'}
                  summary.plot(kind=<span className="text-emerald-300">&quot;bar&quot;</span>){'\n'}
                  plt.show(){'\n'}
                  <span className="text-zinc-500"># &gt; cleaned rows · grouped summary · chart rendered</span>
                </code>
              </pre>
              <p className="border-t border-white/10 px-5 py-3 font-mono text-[11px] tracking-wide text-zinc-500">
                Python · SQL · EDA stack
              </p>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
