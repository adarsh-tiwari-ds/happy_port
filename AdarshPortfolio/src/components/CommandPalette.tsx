import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Check,
  Command,
  Copy,
  CornerDownLeft,
  ExternalLink,
  Mail,
  Search,
} from 'lucide-react'
import { certifications, navLinks, profile } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { cn } from '../lib/utils'

type PaletteAction = {
  id: string
  label: string
  hint: string
  icon: ReactNode
  run: () => void
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const previousFocusRef = useRef<Element | null>(null)
  const copyTimer = useRef<number | undefined>(undefined)

  const close = () => {
    setOpen(false)
    setQuery('')
    setCopied(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    const onOpenEvent = () => setOpen(true)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('adarsh:open-palette', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('adarsh:open-palette', onOpenEvent)
    }
  }, [])

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement
      setActiveIndex(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 30)
      return () => window.clearTimeout(t)
    }
    const prev = previousFocusRef.current
    if (prev instanceof HTMLElement) prev.focus()
  }, [open])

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

  const actions: PaletteAction[] = useMemo(() => {
    const navActions: PaletteAction[] = navLinks.map((link) => ({
      id: `nav-${link.id}`,
      label: `Go to ${link.label}`,
      hint: 'Section',
      icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
      run: () => {
        scrollToSection(link.id)
        close()
      },
    }))

    const contactActions: PaletteAction[] = [
      {
        id: 'copy-email',
        label: 'Copy email',
        hint: profile.email,
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        ),
        run: () => {
          void copyEmail()
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub',
        hint: 'github.com/adarsh-tiwari-ds',
        icon: <GithubIcon size={16} />,
        run: () => {
          window.open(profile.githubUrl, '_blank', 'noopener,noreferrer')
          close()
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn',
        hint: 'LinkedIn profile',
        icon: <LinkedinIcon size={16} />,
        run: () => {
          window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer')
          close()
        },
      },
      {
        id: 'open-email',
        label: 'Send email',
        hint: profile.email,
        icon: <Mail className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          window.location.href = `mailto:${profile.email}`
          close()
        },
      },
    ]

    const certActions: PaletteAction[] = certifications.map((cert) => ({
      id: `cert-${cert.id}`,
      label: cert.verifyLabel,
      hint: cert.title,
      icon: <Award className="h-4 w-4" aria-hidden="true" />,
      run: () => {
        window.open(cert.verifyUrl, '_blank', 'noopener,noreferrer')
        close()
      },
    }))

    return [...navActions, ...contactActions, ...certActions]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    )
  }, [actions, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (activeIndex > filtered.length - 1) {
      setActiveIndex(Math.max(filtered.length - 1, 0))
    }
  }, [filtered.length, activeIndex])

  const runActive = () => {
    const action = filtered[activeIndex]
    if (action) action.run()
  }

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) =>
        filtered.length === 0 ? 0 : (i + 1) % filtered.length,
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) =>
        filtered.length === 0
          ? 0
          : (i - 1 + filtered.length) % filtered.length,
      )
    } else if (e.key === 'Enter') {
      e.preventDefault()
      runActive()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#101013] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="h-5 w-5 shrink-0 text-zinc-500" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search sections, actions, certifications…"
                aria-label="Search commands"
                className="w-full bg-transparent text-[15px] text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="hidden shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-zinc-400 sm:flex">
                <Command className="h-3 w-3" aria-hidden="true" />K
              </kbd>
            </div>

            <ul
              role="listbox"
              aria-label="Commands"
              className="max-h-[46vh] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-zinc-500">
                  No results for &ldquo;{query}&rdquo;
                </li>
              ) : (
                filtered.map((action, index) => {
                  const isActive = index === activeIndex
                  const isCopyEmail = action.id === 'copy-email'
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={action.run}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-none',
                          isActive
                            ? 'bg-white/[0.08] text-white'
                            : 'text-zinc-300 hover:bg-white/[0.04]',
                        )}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300">
                          {action.icon}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {action.label}
                            {isCopyEmail && copied && (
                              <span className="ml-2 font-normal text-emerald-400">
                                Copied
                              </span>
                            )}
                          </span>
                          <span className="block truncate text-xs text-zinc-500">
                            {action.hint}
                          </span>
                        </span>
                        {isActive ? (
                          <CornerDownLeft
                            className="h-4 w-4 shrink-0 text-zinc-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <ExternalLink
                            className="h-4 w-4 shrink-0 text-zinc-600"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  )
                })
              )}
            </ul>

            <div className="flex items-center gap-4 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
                  ↑↓
                </kbd>
                navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
                  ↵
                </kbd>
                select
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
                  esc
                </kbd>
                close
              </span>
              {copied && (
                <span className="ml-auto flex items-center gap-1 text-emerald-400">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
