import { ArrowRight, Clock, MathOperations, CheckCircle, WarningCircle } from '@phosphor-icons/react'
import type { LearnerProfile, UnitData } from '../types/curriculum'

interface HomeHubProps {
  units: UnitData[]
  profile: LearnerProfile
  onStartUnit: (unitId: string, mode?: 'review' | 'test') => void
  onOpenFormulas: () => void
}

export function HomeHub({ units, profile, onStartUnit, onOpenFormulas }: HomeHubProps) {
  const totalMinutes = units.reduce((acc, u) => acc + u.estimatedMinutes, 0)
  const completedCount = units.filter((u) => profile.unitProgress[u.id]?.bestResult).length

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-[#EAEAEA]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF3EC] text-[#2B5B2E] px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em]">
            AP Physics &amp; Engineering Review
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] mt-2">
            Focused Semester Review
          </h1>
          <p className="text-sm text-[#6E6D6A] mt-1 max-w-2xl">
            One concept or problem on screen at a time. Interactive simulations, instant misconception diagnostics, and automatic redemption rounds.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] px-3.5 py-2 text-xs">
            <div className="text-[#6E6D6A]">Study Time</div>
            <div className="font-mono tabular-nums font-semibold text-[#111111] mt-0.5">
              ~{totalMinutes || 100} min ({completedCount}/{units.length} done)
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenFormulas}
            className="inline-flex items-center gap-2 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#111111] hover:border-[#D0D0D0] active:scale-[0.98] transition"
          >
            <MathOperations size={15} weight="bold" />
            Formula Sheet
            <kbd>F</kbd>
          </button>
        </div>
      </div>

      {units.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-8 text-center">
          <p className="text-sm font-medium text-[#111111]">Curriculum units are loading</p>
          <p className="text-xs text-[#6E6D6A] mt-1">
            Units 1–5 will appear here once authored into <code className="font-mono">src/data/</code>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {units.map((unit, idx) => {
            const prog = profile.unitProgress[unit.id]
            const best = prog?.bestResult
            const last = prog?.lastResult

            // Identify weak subtopics from last result
            const weakSubtopics = last
              ? unit.subtopics.filter((st) => {
                  const stAttempts = last.attempts.filter((a) => a.subtopicId === st.id)
                  return stAttempts.some((a) => !a.correct)
                })
              : []

            const isHeroSpan = idx === 0 && units.length % 2 === 1

            return (
              <div
                key={unit.id}
                className={`rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 flex flex-col justify-between transition hover:border-[#D6D6D6] ${
                  isHeroSpan ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em]">
                      Unit {unit.number}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-[#6E6D6A] font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} weight="bold" />
                        ~{unit.estimatedMinutes} min
                      </span>
                      {best && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF3EC] text-[#2B5B2E] px-2 py-0.5 font-semibold">
                          <CheckCircle size={12} weight="bold" />
                          {best.finalScorePercent}%
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="text-lg font-semibold text-[#111111] mt-3">{unit.title}</h2>
                  <p className="text-xs text-[#6E6D6A] mt-1">{unit.subtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {unit.subtopics.map((st) => {
                      const isWeak = weakSubtopics.some((w) => w.id === st.id)
                      return (
                        <span
                          key={st.id}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            isWeak
                              ? 'bg-[#FDEBEC] text-[#9F2F2D]'
                              : 'bg-[#FBFBFA] border border-[#EAEAEA] text-[#6E6D6A]'
                          }`}
                        >
                          {isWeak && <WarningCircle size={11} weight="bold" />}
                          {st.title}
                        </span>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAEAEA] flex items-center justify-between gap-3">
                  <div className="text-xs text-[#6E6D6A] font-mono tabular-nums">
                    {unit.reviewCards.length} concepts · {unit.questions.length} questions
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onStartUnit(unit.id, 'test')}
                      className="rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#111111] hover:border-[#CCCCCC] active:scale-[0.98] transition"
                    >
                      Practice Test
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartUnit(unit.id, 'review')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#333333] active:scale-[0.98] transition"
                    >
                      {best ? 'Review Unit' : 'Start Unit'}
                      <ArrowRight size={13} weight="bold" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
