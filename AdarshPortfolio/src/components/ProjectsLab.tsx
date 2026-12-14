import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2, Star } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { githubReposApiUrl, profile } from '../data/portfolioData'

type GitHubRepo = {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  updated_at: string
  topics?: string[]
}

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const repo = value as Record<string, unknown>
  return (
    typeof repo.id === 'number' &&
    typeof repo.name === 'string' &&
    typeof repo.html_url === 'string' &&
    (typeof repo.description === 'string' || repo.description === null) &&
    (typeof repo.language === 'string' || repo.language === null) &&
    typeof repo.stargazers_count === 'number' &&
    typeof repo.updated_at === 'string' &&
    (repo.topics === undefined ||
      (Array.isArray(repo.topics) &&
        repo.topics.every((topic) => typeof topic === 'string')))
  )
}

function formatUpdatedDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function ProjectsLab() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepositories() {
      try {
        const response = await fetch(githubReposApiUrl, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        })
        if (!response.ok) {
          throw new Error(
            `GitHub request failed with status ${response.status}`,
          )
        }
        const data: unknown = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('Unexpected GitHub response shape')
        }
        setRepos(data.filter(isGitHubRepo))
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }
        // Any failure (offline, rate limit, bad payload) falls back to the
        // "building in public" card. The visitor never sees an error.
        setRepos([])
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadRepositories()

    return () => {
      controller.abort()
    }
  }, [])

  const showFallback = !isLoading && repos.length === 0

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="lab"
        aria-labelledby="lab-heading"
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
              id="lab-heading"
              className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
            >
              Data Lab &amp; GitHub Repositories
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {
                'Live public repositories from GitHub — new Python, SQL & EDA notebooks land here as they are built.'
              }
            </p>
          </motion.div>

          {isLoading ? (
            <>
              <p className="sr-only" role="status">
                Loading GitHub repositories…
              </p>
              <div
                aria-hidden="true"
                className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {[0, 1, 2].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="animate-pulse rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="mt-4 space-y-2.5">
                      <div className="h-3.5 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
                      <div className="h-3.5 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
                      <div className="h-3.5 w-4/6 rounded bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                    <div className="mt-6 flex gap-2">
                      <div className="h-6 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                      <div className="h-6 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : showFallback ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-10 rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900/40"
            >
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                <FolderGit2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                Currently Building in Public
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {
                  'Python, SQL & EDA notebooks are being built and published on GitHub.'
                }
              </p>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <GithubIcon className="h-4 w-4" />
                View GitHub Profile
              </a>
            </motion.div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo, index) => {
                const updatedLabel = formatUpdatedDate(repo.updated_at)
                return (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: 'easeOut',
                    }}
                    className="h-full"
                  >
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} on GitHub (opens in a new tab)`}
                      className="group flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="break-all font-mono text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                          {repo.name}
                        </h3>
                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 text-zinc-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {repo.description ?? 'No description provided.'}
                      </p>

                      {repo.topics && repo.topics.length > 0 ? (
                        <ul
                          className="mt-4 flex flex-wrap gap-1.5"
                          aria-label="Repository topics"
                        >
                          {repo.topics.slice(0, 3).map((topic) => (
                            <li
                              key={topic}
                              className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                        {repo.language ? (
                          <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            {repo.language}
                          </span>
                        ) : null}
                        <span
                          className="inline-flex items-center gap-1.5"
                          aria-label={`${repo.stargazers_count} stars`}
                        >
                          <Star
                            className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                            aria-hidden="true"
                          />
                          {repo.stargazers_count}
                        </span>
                        {updatedLabel ? (
                          <span>Updated {updatedLabel}</span>
                        ) : null}
                      </div>
                    </a>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  )
}
