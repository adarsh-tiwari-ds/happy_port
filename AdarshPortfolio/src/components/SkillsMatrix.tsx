import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  BarChart3,
  Brain,
  Check,
  Code2,
  Database,
  Sigma,
  Terminal,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import {
  skillCategories,
  statsTopicsCount,
  type SkillStage,
  type SkillTabId,
} from '../data/portfolioData'
import { cn } from '../lib/utils'

type FilterId = SkillTabId | 'all'

type FilterTab = {
  id: FilterId
  label: string
}

const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All' },
  { id: 'core', label: 'Core Stack' },
  { id: 'libraries-eda', label: 'Libraries & EDA' },
  { id: 'statistics', label: 'Statistics & Math' },
  { id: 'ml-roadmap', label: 'ML Roadmap' },
]

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  programming: Code2,
  tools: Wrench,
  'python-libraries': Terminal,
  'data-analysis': BarChart3,
  'statistics-math': Sigma,
  'machine-learning': Brain,
}

const STAGE_LABELS: Record<SkillStage, string> = {
  Core: 'Core',
  Learning: 'Active Learning',
  Roadmap: 'Roadmap',
}

const STAGE_BADGE_STYLES: Record<SkillStage, string> = {
  Core: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Learning: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  Roadmap: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
}

const STAGE_CHECK_STYLES: Record<SkillStage, string> = {
  Core: 'text-emerald-400',
  Learning: 'text-sky-400',
  Roadmap: 'text-amber-400/70',
}

const STAGE_ORDER: SkillStage[] = ['Core', 'Learning', 'Roadmap']

function StageBadge({ stage }: { stage: SkillStage }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        STAGE_BADGE_STYLES[stage],
      )}
    >
      {STAGE_LABELS[stage]}
    </span>
  )
}

export default function SkillsMatrix() {
  const [activeTab, setActiveTab] = useState<FilterId>('all')
  const reduceMotion = useReducedMotion()

  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((category) => category.tab === activeTab)

  return (
    <section id="skills" className="scroll-mt-24 bg-zinc-950 text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">
            Skills shown by current learning stage — Core fundamentals first,
            ML on the roadmap.
          </p>
        </motion.div>

        <div
          role="group"
          aria-label="Filter skills by learning stage"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = tab.id === activeTab
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none',
                  isActive
                    ? 'text-zinc-950'
                    : 'border border-white/10 text-zinc-300 hover:border-white/25 hover:text-white',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div
          aria-label="Skill stage legend"
          className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {STAGE_ORDER.map((stage) => (
            <span key={stage} className="inline-flex items-center gap-2">
              <StageBadge stage={stage} />
              <span className="text-xs text-zinc-500">
                {stage === 'Core' && 'in current stack'}
                {stage === 'Learning' && 'being built now'}
                {stage === 'Roadmap' && 'planned next'}
              </span>
            </span>
          ))}
        </div>

        <motion.div
          layout={!reduceMotion}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Database
              const isStatistics = category.id === 'statistics-math'
              return (
                <motion.article
                  key={category.id}
                  layout={!reduceMotion}
                  initial={
                    reduceMotion ? false : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className={cn(
                    'rounded-xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-white/20',
                    isStatistics &&
                      'border-sky-400/40 ring-1 ring-sky-400/30',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {isStatistics && (
                        <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-zinc-950">
                          {statsTopicsCount}-topic foundation
                        </span>
                      )}
                      <StageBadge stage={category.stage} />
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    {category.skills.length}{' '}
                    {category.skills.length === 1 ? 'skill' : 'skills'}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200"
                      >
                        <Check
                          aria-hidden="true"
                          className={cn(
                            'size-3.5 shrink-0',
                            STAGE_CHECK_STYLES[category.stage],
                          )}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
