import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { User, PencilSimple, Check, Atom, Link as LinkIcon } from '@phosphor-icons/react'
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
  const [copiedLink, setCopiedLink] = useState(false)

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

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 1800)
    } catch {
      // Fallback for restricted clipboard contexts
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 1800)
    }
  }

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
    <div className="min-h-[100dvh] text-[#0B0C0E]">
      {/* Floating Glass Island Header */}
      <div className="sticky top-3 z-30 px-4 sm:px-6 pt-3 pointer-events-none">
        <header className="pointer-events-auto max-w-5xl mx-auto rounded-full bg-white/90 backdrop-blur-xl ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12),0_3px_8px_-2px_rgba(15,23,42,0.05)] px-3 sm:px-4 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveUnitId(null)
              setWeakDrillUnit(null)
            }}
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#0B0C0E] hover:opacity-80 transition-opacity"
          >
            <span className="w-8 h-8 rounded-full bg-[#0F1115] text-white flex items-center justify-center shadow-sm">
              <Atom size={16} weight="bold" />
            </span>
            <span className="hidden xs:inline sm:inline">Physics &amp; Eng Review</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Share Link Button */}
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-3 py-1.5 text-xs font-medium text-[#454952] hover:text-[#0B0C0E] hover:border-[#C7CDD8] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
              title="Copy shareable page link"
            >
              {copiedLink ? (
                <>
                  <Check size={13} weight="bold" className="text-[#2B5B2E]" />
                  <span className="text-[#2B5B2E] font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <LinkIcon size={13} weight="bold" />
                  <span className="hidden sm:inline">Share Link</span>
                </>
              )}
            </button>

            {/* Dual-Learner Profile Switcher with Sliding layoutId Pill */}
            <div className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]">
              {(['learner-1', 'learner-2'] as const).map((pid) => {
                const p = profileState.profiles[pid]
                const isActive = profileState.activeId === pid
                const isEditing = editingProfileId === pid

                if (isEditing) {
                  return (
                    <div
                      key={pid}
                      className="inline-flex items-center gap-1 rounded-full border border-[#0B0C0E] bg-[#FFFFFF] px-2.5 py-1"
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
                        className="w-20 text-xs font-medium text-[#0B0C0E] focus:outline-none"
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
                    className={`relative inline-flex items-center rounded-full text-xs transition-colors ${
                      isActive ? 'text-white' : 'text-[#454952] hover:text-[#0B0C0E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-learner-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0F1115] shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleSelectProfile(pid)}
                      className="relative z-10 inline-flex items-center gap-1.5 px-2.5 py-1 font-medium"
                    >
                      <User size={12} weight="bold" />
                      <span>{p.name}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startRename(pid)}
                      title={`Rename ${p.name}`}
                      className={`relative z-10 pr-2.5 pl-0.5 py-1 opacity-70 hover:opacity-100 ${
                        isActive ? 'text-white' : 'text-[#454952]'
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
      </div>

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
