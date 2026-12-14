import { useState } from 'react'
import { Command, Mail, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { cn } from '../lib/utils'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent('adarsh:open-palette'))
  }

  const handleNav = (id: string) => {
    scrollToSection(id)
    setMenuOpen(false)
  }

  const iconLinkClass =
    'inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6">
        <div className="rounded-full border border-white/10 bg-[#09090B]/80 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="flex items-center gap-2 px-4 py-2.5 sm:px-5">
            <button
              type="button"
              onClick={() => handleNav('home')}
              aria-label="Adarsh — scroll to top"
              className="shrink-0 font-mono text-sm font-bold tracking-[0.18em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full px-1"
            >
              {profile.wordmark}
            </button>

            <nav aria-label="Primary" className="ml-2 hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="rounded-full px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={openPalette}
                aria-label="Open command palette (Control K)"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] leading-none text-zinc-300 sm:inline-block">
                  K
                </kbd>
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className={cn(iconLinkClass, 'hidden sm:inline-flex')}
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className={cn(iconLinkClass, 'hidden sm:inline-flex')}
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                className={iconLinkClass}
              >
                <Mail className="h-[17px] w-[17px]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className={cn(iconLinkClass, 'md:hidden')}
              >
                {menuOpen ? (
                  <X className="h-[18px] w-[18px]" aria-hidden="true" />
                ) : (
                  <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="mt-2 rounded-3xl border border-white/10 bg-[#09090B]/95 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl md:hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className="block w-full rounded-2xl px-4 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {link.label}
              </button>
            ))}
            <div className="mt-1 flex items-center gap-2 border-t border-white/10 px-4 py-3 sm:hidden">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className={iconLinkClass}
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className={iconLinkClass}
              >
                <LinkedinIcon size={17} />
              </a>
              <span className="text-xs text-zinc-500">GitHub · LinkedIn</span>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
