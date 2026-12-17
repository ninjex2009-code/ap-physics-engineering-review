import { useEffect, useState } from 'react'
import { User, PencilSimple, Check, Atom } from '@phosphor-icons/react'
import { UNITS, FORMULA_SHEET } from './data'
import type { UnitAttemptResult, UnitData } from './types/curriculum'
import { loadProfiles, saveProfiles, type StoredProfilesState } from './utils/profileStorage'
import { HomeHub } from './components/HomeHub'
import { UnitStage } from './components/UnitStage'
import { FormulaSheetModal } from './components/FormulaSheetModal'

export function App() {
  const [profileState, setProfileState] = useState<StoredProfilesState>(() => loadProfiles())
  const [editingProfileId, setEditingProfileId] = useState<'learner-1' | 'learner-2' | null>(null)
  const [draftName, setDraftName] = useState('')

  const [activeUnitId, setActiveUnitId] = useState<string | null>(null)
  const [weakDrillUnit, setWeakDrillUnit] = useState<UnitData | null>(null)
  const [stageMode, setStageMode] = useState<'review' | 'test'>('review')
  const [formulaOpen, setFormulaOpen] = useState(false)

  useEffect(() => {
    saveProfiles(profileState)
  }, [profileState])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if ((e.key === 'f' || e.key === 'F') && !activeUnitId) {
        e.preventDefault()
        setFormulaOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeUnitId])

  const activeProfile = profileState.profiles[profileState.activeId]
  const activeUnit = weakDrillUnit ?? UNITS.find((u) => u.id === activeUnitId)

  const handleStartWeakDrill = (weakSubtopicIds: string[]) => {
    const subtopics = UNITS.flatMap((u) =>
      u.subtopics.filter((st) => weakSubtopicIds.includes(st.id))
    )
    const reviewCards = UNITS.flatMap((u) =>
      u.reviewCards.filter((c) => weakSubtopicIds.includes(c.subtopicId))
    )
    const questions = UNITS.flatMap((u) =>
      u.questions.filter((q) => weakSubtopicIds.includes(q.subtopicId))
    )
    const redemptionQuestions = UNITS.flatMap((u) =>
      u.redemptionQuestions.filter((rq) => weakSubtopicIds.includes(rq.subtopicId))
    )
    if (questions.length === 0) return
    setWeakDrillUnit({
      id: 'weak-drill',
      number: 0,
      title: 'Cross-Unit Weak-Topic Drill',
      subtitle: 'Targeted practice on subtopics missed across units',
      estimatedMinutes: Math.max(5, Math.round(questions.length * 1.5)),
      canvasSources: [],
      subtopics,
      reviewCards,
      questions,
      redemptionQuestions,
    })
    setStageMode('test')
  }

  const handleSelectProfile = (id: 'learner-1' | 'learner-2') => {
    setProfileState((prev) => ({ ...prev, activeId: id }))
  }

  const startRename = (id: 'learner-1' | 'learner-2') => {
    setEditingProfileId(id)
    setDraftName(profileState.profiles[id].name)
  }

  const commitRename = () => {
    if (!editingProfileId) return
    const trimmed = draftName.trim()
    if (trimmed) {
      setProfileState((prev) => ({
        ...prev,
        profiles: {
          ...prev.profiles,
          [editingProfileId]: {
            ...prev.profiles[editingProfileId],
            name: trimmed,
          },
        },
      }))
    }
    setEditingProfileId(null)
  }

  const handleUnitComplete = (result: UnitAttemptResult) => {
    if (result.unitId === 'weak-drill') return
    setProfileState((prev) => {
      const currentProf = prev.profiles[prev.activeId]
      const prevProg = currentProf.unitProgress[result.unitId]
      const prevBest = prevProg?.bestResult
      const nextBest =
        !prevBest || result.finalScorePercent >= prevBest.finalScorePercent ? result : prevBest

      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [prev.activeId]: {
            ...currentProf,
            unitProgress: {
              ...currentProf.unitProgress,
              [result.unitId]: {
                lastReviewIndex: prevProg?.lastReviewIndex ?? 0,
                bestResult: nextBest,
                lastResult: result,
              },
            },
          },
        },
      }
    })
  }

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#111111]">
      {/* Top Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#EAEAEA] bg-[#FFFFFF]/90 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveUnitId(null)
              setWeakDrillUnit(null)
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[#111111]"
          >
            <Atom size={18} weight="bold" />
            <span>Physics &amp; Eng Review</span>
          </button>

          {/* Dual-Learner Profile Switcher */}
          <div className="flex items-center gap-1.5">
            {(['learner-1', 'learner-2'] as const).map((pid) => {
              const p = profileState.profiles[pid]
              const isActive = profileState.activeId === pid
              const isEditing = editingProfileId === pid

              if (isEditing) {
                return (
                  <div
                    key={pid}
                    className="inline-flex items-center gap-1 rounded-md border border-[#111111] bg-[#FFFFFF] px-2 py-1"
                  >
                    <input
                      type="text"
                      autoFocus
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      onBlur={commitRename}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitRename()
                        if (e.key === 'Escape') setEditingProfileId(null)
                      }}
                      className="w-24 text-xs font-medium text-[#111111] focus:outline-none"
                    />
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault()
                        commitRename()
                      }}
                      className="text-[#2B5B2E]"
                      aria-label="Save name"
                    >
                      <Check size={13} weight="bold" />
                    </button>
                  </div>
                )
              }

              return (
                <div
                  key={pid}
                  className={`inline-flex items-center rounded-md border text-xs transition ${
                    isActive
                      ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                      : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#6E6D6A] hover:text-[#111111]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectProfile(pid)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 font-medium"
                  >
                    <User size={12} weight="bold" />
                    {p.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => startRename(pid)}
                    title={`Rename ${p.name}`}
                    className={`pr-2 pl-0.5 py-1 opacity-70 hover:opacity-100 ${
                      isActive ? 'text-[#FFFFFF]' : 'text-[#6E6D6A]'
                    }`}
                  >
                    <PencilSimple size={11} weight="bold" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </header>

      {activeUnit ? (
        <UnitStage
          key={`${activeProfile.id}-${activeUnit.id}-${stageMode}`}
          unit={activeUnit}
          initialSegment={stageMode}
          onExit={() => {
            setActiveUnitId(null)
            setWeakDrillUnit(null)
          }}
          onComplete={handleUnitComplete}
        />
      ) : (
        <HomeHub
          units={UNITS}
          profile={activeProfile}
          allProfiles={profileState.profiles}
          onStartUnit={(id, mode = 'review') => {
            setWeakDrillUnit(null)
            setStageMode(mode)
            setActiveUnitId(id)
          }}
          onStartWeakDrill={handleStartWeakDrill}
          onOpenFormulas={() => setFormulaOpen(true)}
        />
      )}

      <FormulaSheetModal
        open={formulaOpen}
        onClose={() => setFormulaOpen(false)}
        formulas={FORMULA_SHEET}
        units={UNITS}
      />
    </div>
  )
}

export default App
