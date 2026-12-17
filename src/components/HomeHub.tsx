import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight,
  Clock,
  MathOperations,
  CheckCircle,
  WarningCircle,
  Users,
  Target,
  CaretDown,
} from '@phosphor-icons/react'
import type { LearnerProfile, UnitData } from '../types/curriculum'
import { MathText } from './MathText'

interface HomeHubProps {
  units: UnitData[]
  profile: LearnerProfile
  allProfiles: Record<'learner-1' | 'learner-2', LearnerProfile>
  onStartUnit: (unitId: string, mode?: 'review' | 'test') => void
  onStartWeakDrill: (weakSubtopicIds: string[]) => void
  onOpenFormulas: () => void
}

const EASE_OUT = [0.32, 0.72, 0, 1] as const

export function HomeHub({
  units,
  profile,
  allProfiles,
  onStartUnit,
  onStartWeakDrill,
  onOpenFormulas,
}: HomeHubProps) {
  const [openTopics, setOpenTopics] = useState<Record<string, boolean>>({})

  const totalMinutes = units.reduce((acc, u) => acc + u.estimatedMinutes, 0)
  const completedMinutes = units.reduce(
    (acc, u) => (profile.unitProgress[u.id]?.bestResult ? acc + u.estimatedMinutes : acc),
    0
  )
  const completedCount = units.filter((u) => profile.unitProgress[u.id]?.bestResult).length
  const pacingPct = totalMinutes > 0 ? Math.round((completedMinutes / totalMinutes) * 100) : 0

  // Collect all weak subtopics across attempted units for the active learner
  const allWeakSubtopicIds = Array.from(
    new Set(
      units.flatMap((u) => {
        const last = profile.unitProgress[u.id]?.lastResult
        if (!last) return []
        return u.subtopics
          .filter((st) => last.attempts.some((a) => a.subtopicId === st.id && !a.correct))
          .map((st) => st.id)
      })
    )
  )

  const l1 = allProfiles['learner-1']
  const l2 = allProfiles['learner-2']
  const hasAnyAttempt =
    units.some((u) => l1.unitProgress[u.id]?.bestResult || l2.unitProgress[u.id]?.bestResult)

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Hero & Pacing Header */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-8 border-b border-[#DFE3EB]"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E6E9EF]/80 border border-[#DFE3EB] text-[#0B0C0E] px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] font-semibold">
            AP Physics &amp; Engineering Review
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B0C0E] mt-3">
            Focused Semester Review
          </h1>
          <p className="text-sm text-[#454952] mt-1.5 max-w-2xl leading-relaxed">
            One concept or problem on screen at a time. Interactive simulations, instant misconception diagnostics, and automatic redemption rounds.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="rounded-[18px] bg-[#E6E9EF]/85 p-1 ring-1 ring-black/[0.06]">
            <div className="rounded-[14px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_6px_16px_-6px_rgba(15,23,42,0.08)] px-4 py-2.5 text-xs min-w-[185px]">
              <div className="flex items-center justify-between text-[#454952]">
                <span>Pacing ({completedCount}/{units.length} units)</span>
                <span className="font-mono tabular-nums text-[#0B0C0E] font-semibold">
                  {completedMinutes}/{totalMinutes || 100}m
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden mt-2">
                <div
                  className="h-full rounded-full bg-[#0F1115] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{ width: `${pacingPct}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenFormulas}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_8px_20px_-8px_rgba(15,23,42,0.12),0_2px_4px_-1px_rgba(15,23,42,0.05)] px-4 py-2.5 text-xs font-semibold text-[#0B0C0E] hover:bg-[#F5F7FA] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
          >
            <MathOperations size={15} weight="bold" />
            Formula Sheet
            <kbd>F</kbd>
          </button>
        </div>
      </motion.section>

      {/* Friend-vs-Friend Mastery Strip & Cross-Unit Weak-Topic Drill */}
      {units.length > 0 && (hasAnyAttempt || allWeakSubtopicIds.length > 0) && (
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
          className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]"
        >
          <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2.5 flex-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#454952]">
                <Users size={14} weight="bold" className="text-[#0B0C0E]" />
                Friend-vs-Friend Mastery
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {units.map((u) => {
                  const s1 = l1.unitProgress[u.id]?.bestResult?.finalScorePercent
                  const s2 = l2.unitProgress[u.id]?.bestResult?.finalScorePercent
                  return (
                    <div
                      key={u.id}
                      className="rounded-xl bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-3 py-2 text-xs"
                    >
                      <div className="font-mono text-[10px] text-[#454952]">Unit {u.number}</div>
                      <div className="mt-1 flex items-center justify-between font-mono tabular-nums">
                        <span className="text-[#0B0C0E] truncate max-w-[54px]" title={l1.name}>
                          {l1.name.split(' ')[0]}:
                        </span>
                        <span className="font-semibold text-[#1D5D9B]">
                          {s1 !== undefined ? `${s1}%` : '—'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between font-mono tabular-nums">
                        <span className="text-[#454952] truncate max-w-[54px]" title={l2.name}>
                          {l2.name.split(' ')[0]}:
                        </span>
                        <span className="font-semibold text-[#2B5B2E]">
                          {s2 !== undefined ? `${s2}%` : '—'}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {allWeakSubtopicIds.length > 0 && (
              <div className="lg:pl-5 lg:border-l border-[#DFE3EB] flex flex-col justify-center gap-2.5 shrink-0">
                <div className="text-xs text-[#454952]">
                  <span className="font-mono tabular-nums font-semibold text-[#9F2F2D]">
                    {allWeakSubtopicIds.length}
                  </span>{' '}
                  weak subtopic{allWeakSubtopicIds.length === 1 ? '' : 's'} flagged for {profile.name}
                </div>
                <button
                  type="button"
                  onClick={() => onStartWeakDrill(allWeakSubtopicIds)}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0F1115] pl-4 pr-2.5 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] hover:bg-[#1B1E25] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  <Target size={14} weight="bold" />
                  <span>Practice Weak Subtopics</span>
                  <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                    <ArrowRight size={12} weight="bold" />
                  </span>
                </button>
              </div>
            )}
          </div>
        </motion.section>
      )}

      {/* 5-Unit Double-Bezel Bento Grid */}
      {units.length === 0 ? (
        <div className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]">
          <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] p-8 text-center">
            <p className="text-sm font-medium text-[#0B0C0E]">Curriculum units are loading</p>
            <p className="text-xs text-[#454952] mt-1">
              Units 1–5 will appear here once authored into <code className="font-mono">src/data/</code>.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {units.map((unit, idx) => {
            const prog = profile.unitProgress[unit.id]
            const best = prog?.bestResult
            const last = prog?.lastResult

            const weakSubtopics = last
              ? unit.subtopics.filter((st) =>
                  last.attempts.some((a) => a.subtopicId === st.id && !a.correct)
                )
              : []

            const hasWeak = weakSubtopics.length > 0
            const isTopicsOpen = openTopics[unit.id] ?? hasWeak
            const isHeroSpan = idx === 0 && units.length % 2 === 1
            const scorePct = best?.finalScorePercent ?? 0

            return (
              <motion.div
                key={unit.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                className={`rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06] ${
                  isHeroSpan ? 'md:col-span-2' : ''
                }`}
              >
                <div className="h-full rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold">
                        Unit {unit.number}
                      </span>
                      <div className="flex items-center gap-2.5 text-xs text-[#454952] font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} weight="bold" />
                          ~{unit.estimatedMinutes} min
                        </span>
                        {best && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF3EC] text-[#2B5B2E] px-2.5 py-0.5 font-semibold">
                            <CheckCircle size={12} weight="bold" />
                            {best.finalScorePercent}%
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="text-xl font-semibold tracking-tight text-[#0B0C0E] mt-3.5">
                      <MathText text={unit.title} />
                    </h2>
                    <p className="text-xs sm:text-sm text-[#454952] mt-1 line-clamp-1">
                      <MathText text={unit.subtitle} />
                    </p>

                    {/* Sleek Unit Progress Bar */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#454952]">
                        <span>
                          {unit.reviewCards.length} concepts · {unit.questions.length} questions
                        </span>
                        <span>{best ? `Best ${scorePct}%` : 'Not started'}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                            best
                              ? scorePct >= 80
                                ? 'bg-[#2B5B2E]'
                                : 'bg-[#0F1115]'
                              : 'bg-transparent'
                          }`}
                          style={{ width: `${best ? scorePct : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Compact Collapsible Topics Disclosure */}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTopics((prev) => ({ ...prev, [unit.id]: !isTopicsOpen }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-3 py-1 text-[11px] font-medium text-[#454952] hover:text-[#0B0C0E] transition-colors"
                      >
                        <span>Topics ({unit.subtopics.length})</span>
                        {hasWeak && (
                          <span className="inline-flex items-center gap-0.5 text-[#9F2F2D] font-semibold">
                            · {weakSubtopics.length} weak
                          </span>
                        )}
                        <CaretDown
                          size={11}
                          weight="bold"
                          className={`transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                            isTopicsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isTopicsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2.5 flex flex-wrap gap-1.5 pt-1">
                              {unit.subtopics.map((st) => {
                                const isWeak = weakSubtopics.some((w) => w.id === st.id)
                                return (
                                  <span
                                    key={st.id}
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                      isWeak
                                        ? 'bg-[#FDEBEC] border border-[#F7D1D4] text-[#9F2F2D]'
                                        : 'bg-[#F5F7FA] border border-[#DFE3EB] text-[#454952]'
                                    }`}
                                  >
                                    {isWeak && <WarningCircle size={11} weight="bold" />}
                                    <MathText text={st.title} />
                                  </span>
                                )
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="mt-6 pt-4 border-t border-[#DFE3EB] flex flex-wrap items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => onStartUnit(unit.id, 'test')}
                      className="rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-4 py-2 text-xs font-semibold text-[#0B0C0E] hover:bg-[#E6E9EF]/70 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    >
                      Practice Test
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartUnit(unit.id, 'review')}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#0F1115] pl-4 pr-2 py-1.5 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] hover:bg-[#1B1E25] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    >
                      <span>{best ? 'Review Unit' : 'Start Unit'}</span>
                      <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                        <ArrowRight size={12} weight="bold" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </main>
  )
}
