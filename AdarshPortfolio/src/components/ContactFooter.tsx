import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const cardClass =
  'group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-emerald-400/40 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'

const inputClass =
  'w-full rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30'

export default function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const copyTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (copyTimer.current !== undefined) {
        window.clearTimeout(copyTimer.current)
      }
    }
  }, [])

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (copyTimer.current !== undefined) {
        window.clearTimeout(copyTimer.current)
      }
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    const body = trimmedName ? `From: ${trimmedName}\n\n${message}` : message
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <section id="contact" className="scroll-mt-24 px-6 py-24">
        <div className="mx-auto w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-emerald-400 uppercase">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Contact &amp; Connect
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
              {profile.availability}. Feel free to reach out by email or
              connect with me on GitHub and LinkedIn.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-zinc-400">
              <MapPin className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              {profile.location}
            </p>
          </motion.div>

          <motion.div
            className="mt-12 grid gap-4 md:grid-cols-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          >
            <div className={cardClass}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-zinc-50">Email</h3>
              <p className="mt-1 font-mono text-sm break-all text-zinc-400">
                {profile.email}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-emerald-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy Email'}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:rounded"
                >
                  Send email
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Adarsh Tiwari on GitHub (opens in a new tab)"
              className={cardClass}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-zinc-100">
                <GithubIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-zinc-50">
                GitHub
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-1 font-mono text-sm break-all text-zinc-400">
                github.com/adarsh-tiwari-ds
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Explore my repositories and code.
              </p>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Adarsh Tiwari on LinkedIn (opens in a new tab)"
              className={cardClass}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-zinc-100">
                <LinkedinIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-zinc-50">
                LinkedIn
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-1 text-sm text-zinc-400">Visit my LinkedIn Profile</p>
              <p className="mt-2 text-sm text-zinc-500">
                Connect with me professionally.
              </p>
            </a>
          </motion.div>

          <motion.div
            className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          >
            <h3 className="text-lg font-semibold text-zinc-50">Send a message</h3>
            <p className="mt-1 text-sm text-zinc-400">
              Fill this in and continue in your email app — nothing is sent
              until you press send there.
            </p>
            <form onSubmit={handleSubmit} className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-zinc-200"
                  >
                    Your name{' '}
                    <span className="font-normal text-zinc-500">(optional)</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-zinc-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Subject"
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write your message…"
                  className={`${inputClass} resize-y`}
                />
              </div>
              {subject.trim() ? (
                <p
                  aria-live="polite"
                  className="mt-3 font-mono text-xs break-all text-zinc-500"
                >
                  Subject: {subject.trim()}
                </p>
              ) : null}
              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open in Email App
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-zinc-500">
            <span className="font-mono font-semibold text-zinc-200">
              {profile.wordmark}
            </span>{' '}
            Designed &amp; Built by Adarsh Tiwari | Data Science Portfolio
          </p>
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-emerald-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </footer>
    </>
  )
}

