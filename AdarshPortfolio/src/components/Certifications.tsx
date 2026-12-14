import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { BadgeCheck, Check, Copy, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  async function handleCopy(certificationId: string, credentialId: string) {
    try {
      await navigator.clipboard.writeText(credentialId)
      setCopiedId(certificationId)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null)
      }, 2000)
    } catch {
      // Clipboard access can be unavailable (permissions or a non-secure
      // context). Leave the button in its default state rather than
      // showing feedback for a copy that did not happen.
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="credentials"
        aria-labelledby="credentials-heading"
        className="scroll-mt-24 py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <h2
              id="credentials-heading"
              className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
            >
              Verified Credentials
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Both issued Feb 21, 2026 by IBM SkillsBuild.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {certifications.map((cert, index) => {
              const isCopied = copiedId === cert.id
              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: 'easeOut',
                  }}
                  className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <BadgeCheck className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {cert.issuer}
                  </p>

                  <div className="mt-6 flex items-start gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                        Credential ID
                      </p>
                      <p className="mt-1 break-all font-mono text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                        {cert.credentialId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopy(cert.id, cert.credentialId)}
                      aria-label={
                        isCopied
                          ? 'Credential ID copied'
                          : `Copy credential ID for ${cert.title}`
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-auto pt-6">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 sm:w-auto"
                    >
                      {cert.verifyLabel}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
