import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  WarningCircle,
  Sparkle,
  CaretDown,
  CaretUp,
  BookOpen,
  ArrowClockwise,
  Compass,
  Warning,
  Lightbulb,
} from '@phosphor-icons/react'
import type {
  PracticeQuestion,
  QuestionAttempt,
  UnitAttemptResult,
  UnitData,
} from '../types/curriculum'
import { MathText } from './MathText'
import { InteractiveLab } from './simulations/InteractiveLab'

type StageSegment = 'briefing' | 'review' | 'test' | 'redemption' | 'results'
type ReviewSubStep = 0 | 1 | 2

interface UnitStageProps {
  unit: UnitData
  initialSegment?: 'review' | 'test'
  initialReviewIndex?: number
  onExit: () => void
  onComplete: (result: UnitAttemptResult) => void
}

const LETTERS = ['A', 'B', 'C', 'D'] as const
const EASE_OUT = [0.32, 0.72, 0, 1] as const

const REVIEW_STEPS: { id: ReviewSubStep; label: string }[] = [
  { id: 0, label: '1. Core Idea' },
  { id: 1, label: '2. Equation & Variables' },
  { id: 2, label: '3. Interactive Lab' },
]

const CARD_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 24, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -24, scale: 0.98 }),
}

function evaluateNumerical(input: number, target: number, tolerancePct = 2): boolean {
  if (!Number.isFinite(input)) return false
  if (target === 0) return Math.abs(input) <= 0.01
  const pctDiff = (Math.abs(input - target) / Math.abs(target)) * 100
  return pctDiff <= tolerancePct
}

function getNumericalDiagnostic(
  q: Extract<PracticeQuestion, { type: 'numerical' }>,
  val: number
): string {
  if (!Number.isFinite(val)) return q.numericalDiagnostics.defaultError
  if (Math.sign(val) !== Math.sign(q.correctValue) && q.numericalDiagnostics.signOrMagnitude) {
    return q.numericalDiagnostics.signOrMagnitude
  }
  if (val > q.correctValue) return q.numericalDiagnostics.tooHigh
  if (val < q.correctValue) return q.numericalDiagnostics.tooLow
  return q.numericalDiagnostics.defaultError
}

export function UnitStage({
  unit,
  initialSegment = 'review',
  initialReviewIndex = 0,
  onExit,
  onComplete,
}: UnitStageProps) {
  const [segment, setSegment] = useState<StageSegment>(
    initialSegment === 'review' ? 'briefing' : 'test'
  )
  const [direction, setDirection] = useState<1 | -1>(1)

  // Micro-review state
  const [reviewIdx, setReviewIdx] = useState(
    Math.min(initialReviewIndex, Math.max(0, unit.reviewCards.length - 1))
  )
  const [reviewSubStep, setReviewSubStep] = useState<ReviewSubStep>(0)
  const [activeSymbolIdx, setActiveSymbolIdx] = useState<number | null>(0)
  const [showQuickCheck, setShowQuickCheck] = useState(false)

  // Test & Redemption state
  const [testQuestions, setTestQuestions] = useState<PracticeQuestion[]>(unit.questions)
  const [qIdx, setQIdx] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const [numericStr, setNumericStr] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [showAllChoices, setShowAllChoices] = useState(false)

  const [coreAttempts, setCoreAttempts] = useState<QuestionAttempt[]>([])
  const [redemptionQueue, setRedemptionQueue] = useState<PracticeQuestion[]>([])
  const [redemptionIdx, setRedemptionIdx] = useState(0)
  const [redemptionAttempts, setRedemptionAttempts] = useState<QuestionAttempt[]>([])

  const currentReview = unit.reviewCards[reviewIdx]
  const currentQuestion =
    segment === 'test'
      ? testQuestions[qIdx]
      : segment === 'redemption'
        ? redemptionQueue[redemptionIdx]
        : undefined

  // Reset per-card interaction state when index/segment changes
  const resetQuestionInputs = useCallback(() => {
    setSelectedChoice(null)
    setNumericStr('')
    setSubmitted(false)
    setShowSolution(false)
    setShowAllChoices(false)
  }, [])

  const startPracticeTest = useCallback(() => {
    setDirection(1)
    resetQuestionInputs()
    setTestQuestions(unit.questions)
    setQIdx(0)
    setCoreAttempts([])
    setRedemptionQueue([])
    setRedemptionAttempts([])
    setSegment('test')
  }, [resetQuestionInputs, unit.questions])

  const startGuidedReview = useCallback(() => {
    setDirection(1)
    setReviewIdx(0)
    setReviewSubStep(0)
    setActiveSymbolIdx(0)
    setShowQuickCheck(false)
    setSegment('review')
  }, [])

  // Build redemption question for a missed subtopic (avoiding duplicates if possible)
  const pickRedemptionForSubtopic = useCallback(
    (subtopicId: string, usedIds: Set<string>): PracticeQuestion | undefined => {
      const pool = unit.redemptionQuestions.filter((rq) => rq.subtopicId === subtopicId)
      const unused = pool.find((rq) => !usedIds.has(rq.id))
      return unused ?? pool[0]
    },
    [unit.redemptionQuestions]
  )

  const finishUnit = useCallback(
    (finalCore: QuestionAttempt[], finalRedemp: QuestionAttempt[]) => {
      const totalCore = finalCore.length || 1
      const rawCorrect = finalCore.filter((a) => a.correct).length
      const redempCorrect = finalRedemp.filter((a) => a.correct).length
      const earnedPoints = rawCorrect + redempCorrect * 0.75
      const rawScorePercent = Math.round((rawCorrect / totalCore) * 100)
      const finalScorePercent = Math.min(100, Math.round((earnedPoints / totalCore) * 100))

      const mergedAttempts = finalCore.map((ca) => {
        const ra = finalRedemp.find((r) => r.subtopicId === ca.subtopicId && !ca.correct)
        if (!ra) return ca
        return { ...ca, redeemed: true, redemptionCorrect: ra.correct }
      })

      onComplete({
        unitId: unit.id,
        completedAt: new Date().toISOString(),
        rawCorrect,
        totalCore,
        redemptionCorrect: redempCorrect,
        redemptionTotal: finalRedemp.length,
        rawScorePercent,
        finalScorePercent,
        attempts: mergedAttempts,
      })
    },
    [onComplete, unit.id]
  )

  const handleSubmitQuestion = useCallback(() => {
    if (!currentQuestion || submitted) return

    let isCorrect = false
    let parsedNum: number | undefined

    if (currentQuestion.type === 'multiple-choice') {
      if (selectedChoice === null) return
      isCorrect = selectedChoice === currentQuestion.correctIndex
    } else {
      parsedNum = parseFloat(numericStr)
      if (!Number.isFinite(parsedNum)) return
      isCorrect = evaluateNumerical(
        parsedNum,
        currentQuestion.correctValue,
        currentQuestion.tolerancePercent ?? 2
      )
    }

    setSubmitted(true)
    if (!isCorrect) {
      setShowSolution(true)
    }

    const attempt: QuestionAttempt = {
      questionId: currentQuestion.id,
      subtopicId: currentQuestion.subtopicId,
      correct: isCorrect,
      selectedIndex: selectedChoice ?? undefined,
      numericInput: parsedNum,
    }

    if (segment === 'test') {
      setCoreAttempts((prev) => [...prev, attempt])
      if (!isCorrect) {
        setRedemptionQueue((prev) => {
          const used = new Set(prev.map((q) => q.id))
          const rq = pickRedemptionForSubtopic(currentQuestion.subtopicId, used)
          return rq ? [...prev, rq] : prev
        })
      }
    } else if (segment === 'redemption') {
      setRedemptionAttempts((prev) => [...prev, attempt])
    }
  }, [
    currentQuestion,
    numericStr,
    pickRedemptionForSubtopic,
    segment,
    selectedChoice,
    submitted,
  ])

  const handleNext = useCallback(() => {
    setDirection(1)

    if (segment === 'briefing') {
      startGuidedReview()
      return
    }

    if (segment === 'review') {
      if (reviewSubStep < 2) {
        setReviewSubStep((s) => (s + 1) as ReviewSubStep)
        return
      }
      setShowQuickCheck(false)
      setActiveSymbolIdx(0)
      if (reviewIdx < unit.reviewCards.length - 1) {
        setReviewIdx((i) => i + 1)
        setReviewSubStep(0)
      } else {
        startPracticeTest()
      }
      return
    }

    if (segment === 'test') {
      if (!submitted) return
      resetQuestionInputs()
      if (qIdx < testQuestions.length - 1) {
        setQIdx((i) => i + 1)
      } else if (redemptionQueue.length > 0) {
        setRedemptionIdx(0)
        setSegment('redemption')
      } else {
        finishUnit(coreAttempts, [])
        setSegment('results')
      }
      return
    }

    if (segment === 'redemption') {
      if (!submitted) return
      resetQuestionInputs()
      if (redemptionIdx < redemptionQueue.length - 1) {
        setRedemptionIdx((i) => i + 1)
      } else {
        finishUnit(coreAttempts, redemptionAttempts)
        setSegment('results')
      }
    }
  }, [
    coreAttempts,
    finishUnit,
    qIdx,
    redemptionAttempts,
    redemptionIdx,
    redemptionQueue.length,
    resetQuestionInputs,
    reviewIdx,
    reviewSubStep,
    segment,
    startGuidedReview,
    startPracticeTest,
    submitted,
    testQuestions.length,
    unit.reviewCards.length,
  ])

  const handlePrev = useCallback(() => {
    if (segment !== 'review') return
    setDirection(-1)
    if (reviewSubStep > 0) {
      setReviewSubStep((s) => (s - 1) as ReviewSubStep)
      return
    }
    if (reviewIdx > 0) {
      setShowQuickCheck(false)
      setActiveSymbolIdx(0)
      setReviewIdx((i) => i - 1)
      setReviewSubStep(2)
      return
    }
    setSegment('briefing')
  }, [reviewIdx, reviewSubStep, segment])

  // Keyboard navigation: ArrowLeft/ArrowRight/Space, 1-4/A-D, Enter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const tag = target?.tagName
      const isTextInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
      if (isTextInput && e.key !== 'Enter') return

      if (segment === 'briefing') {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault()
          handleNext()
        }
        return
      }

      if (segment === 'review') {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault()
          handleNext()
          return
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          handlePrev()
          return
        }
      }

      if ((segment === 'test' || segment === 'redemption') && currentQuestion) {
        if (!submitted && currentQuestion.type === 'multiple-choice' && !isTextInput) {
          const upper = e.key.toUpperCase()
          const idx =
            e.key >= '1' && e.key <= '4'
              ? Number(e.key) - 1
              : LETTERS.indexOf(upper as (typeof LETTERS)[number])
          if (idx >= 0 && idx < 4) {
            e.preventDefault()
            setSelectedChoice(idx)
            return
          }
        }

        if (e.key === 'Enter') {
          e.preventDefault()
          if (!submitted) {
            handleSubmitQuestion()
          } else {
            handleNext()
          }
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentQuestion, handleNext, handlePrev, handleSubmitQuestion, segment, submitted])

  // Progress computation
  const { stepCurrent, stepTotal, segmentLabel } = useMemo(() => {
    if (segment === 'briefing') {
      return {
        stepCurrent: 1,
        stepTotal: 1,
        segmentLabel: 'Unit Briefing',
      }
    }
    if (segment === 'review') {
      return {
        stepCurrent: reviewIdx * 3 + reviewSubStep + 1,
        stepTotal: Math.max(1, unit.reviewCards.length * 3),
        segmentLabel: `Concept ${reviewIdx + 1}/${unit.reviewCards.length}`,
      }
    }
    if (segment === 'test') {
      return {
        stepCurrent: qIdx + 1,
        stepTotal: testQuestions.length,
        segmentLabel: 'Practice Test',
      }
    }
    if (segment === 'redemption') {
      return {
        stepCurrent: redemptionIdx + 1,
        stepTotal: redemptionQueue.length,
        segmentLabel: 'Redemption Round',
      }
    }
    return { stepCurrent: 1, stepTotal: 1, segmentLabel: 'Results & Diagnostics' }
  }, [
    qIdx,
    redemptionIdx,
    redemptionQueue.length,
    reviewIdx,
    reviewSubStep,
    segment,
    testQuestions.length,
    unit.reviewCards.length,
  ])

  const progressPct = Math.round((stepCurrent / Math.max(1, stepTotal)) * 100)

  const jumpToReviewSubtopic = (subtopicId: string) => {
    const idx = unit.reviewCards.findIndex((c) => c.subtopicId === subtopicId)
    setDirection(-1)
    setReviewIdx(idx >= 0 ? idx : 0)
    setReviewSubStep(0)
    setShowQuickCheck(false)
    setSegment('review')
  }

  const retryMissedSubtopics = (missedSubtopicIds: string[]) => {
    const filtered = unit.questions.filter((q) => missedSubtopicIds.includes(q.subtopicId))
    if (filtered.length === 0) return
    resetQuestionInputs()
    setTestQuestions(filtered)
    setQIdx(0)
    setCoreAttempts([])
    setRedemptionQueue([])
    setRedemptionAttempts([])
    setDirection(1)
    setSegment('test')
  }

  const isLastReviewScreen =
    reviewIdx === unit.reviewCards.length - 1 && reviewSubStep === 2

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Top Stage Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-sm px-3 py-1.5 text-xs font-semibold text-[#454952] hover:text-[#0B0C0E] active:scale-[0.98] transition-all"
          >
            <ArrowLeft size={13} weight="bold" />
            All Units
          </button>

          <div className="flex items-center gap-2">
            {redemptionQueue.length > 0 && segment !== 'results' && (
              <motion.span
                key={redemptionQueue.length}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-1 rounded-full bg-[#FBF3DB] border border-[#EFE2B8] text-[#8F5E00] px-2.5 py-0.5 text-[11px] font-mono tabular-nums font-semibold"
              >
                <Sparkle size={12} weight="bold" />
                Redemption Queued (+{redemptionQueue.length})
              </motion.span>
            )}
            <span className="rounded-full bg-[#FFFFFF] ring-1 ring-black/[0.08] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952] font-semibold">
              Unit {unit.number} · {segmentLabel}
            </span>
          </div>
        </div>

        {/* Step Progress Bar */}
        {segment !== 'briefing' && (
          <div className="flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-[#E6E9EF] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F1115] transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-[#454952] font-medium">
              {stepCurrent}/{stepTotal}
            </span>
          </div>
        )}
      </div>

      {/* Single-Card Stage */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`${segment}-${reviewIdx}-${reviewSubStep}-${qIdx}-${redemptionIdx}`}
          custom={direction}
          variants={CARD_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        >
          {/* ============================================================== */}
          {/* 0. UNIT BRIEFING SCREEN                                        */}
          {/* ============================================================== */}
          {segment === 'briefing' && (
            <div className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]">
              <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-6 sm:p-8 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold">
                    <Compass size={13} weight="bold" />
                    Unit {unit.number} Briefing
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B0C0E] mt-3">
                    <MathText text={unit.title} />
                  </h2>
                  <p className="text-sm text-[#454952] mt-2 leading-relaxed">
                    <MathText text={unit.subtitle} />
                  </p>
                </div>

                {/* How Physics + Engineering Merge */}
                <div className="rounded-xl bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4 text-xs sm:text-sm text-[#454952] leading-relaxed">
                  <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#0B0C0E] font-semibold mb-1">
                    Physics + Engineering Synthesis
                  </div>
                  Each concept is broken into three focused screens—core intuition, equation &amp;
                  variables, and an interactive lab—followed by a {unit.questions.length}-question
                  practice test with automatic redemption recovery.
                </div>

                {/* 4 Clean Subtopics */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952] font-semibold">
                    What You Will Master ({unit.subtopics.length} Topics)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {unit.subtopics.map((st, idx) => (
                      <motion.div
                        key={st.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE_OUT }}
                        className="rounded-xl bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-3.5 py-2.5 flex items-center gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#FFFFFF] border border-[#DFE3EB] text-[10px] font-mono font-semibold text-[#0B0C0E] flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[#0B0C0E]">
                          <MathText text={st.title} />
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#DFE3EB] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={startPracticeTest}
                    className="rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-4 py-2 text-xs font-semibold text-[#0B0C0E] hover:bg-[#E6E9EF]/70 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  >
                    Skip to Practice Test
                  </button>
                  <button
                    type="button"
                    onClick={startGuidedReview}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F1115] pl-5 pr-2.5 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] hover:bg-[#1B1E25] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  >
                    <span>Begin Guided Review</span>
                    <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                      <ArrowRight size={12} weight="bold" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* A. MICRO-REVIEW CARD (3 SINGLE-PURPOSE SCREENS)                */}
          {/* ============================================================== */}
          {segment === 'review' && currentReview && (
            <div className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]">
              <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-6 sm:p-8 space-y-6">
                {/* Top Subtopic Tag + 3-Pill Segmented Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className="inline-block w-fit rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-3 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold">
                    <MathText
                      text={
                        unit.subtopics.find((s) => s.id === currentReview.subtopicId)?.title ??
                        'Concept'
                      }
                    />
                  </span>

                  <div className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] self-start sm:self-auto">
                    {REVIEW_STEPS.map((st) => {
                      const active = reviewSubStep === st.id
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            setDirection(st.id > reviewSubStep ? 1 : -1)
                            setReviewSubStep(st.id)
                          }}
                          className={`relative rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                            active ? 'text-white' : 'text-[#454952] hover:text-[#0B0C0E]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="review-substep-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#0F1115] shadow-sm"
                            />
                          )}
                          <span className="relative z-10">{st.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* SUB-STEP 0: CORE IDEA */}
                {reviewSubStep === 0 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0B0C0E]">
                        {currentReview.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#454952] mt-2 leading-relaxed">
                        <MathText text={currentReview.intuition} />
                      </p>
                    </div>

                    {currentReview.keyPoints && currentReview.keyPoints.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952] font-semibold">
                          Key Takeaways
                        </div>
                        <ul className="space-y-2">
                          {currentReview.keyPoints.map((kp, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: idx * 0.06, ease: EASE_OUT }}
                              className="rounded-xl bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-4 py-2.5 text-xs sm:text-sm text-[#0B0C0E] flex items-start gap-2.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0F1115] mt-2 shrink-0" />
                              <span className="leading-relaxed">
                                <MathText text={kp} />
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {currentReview.whenToUse && (
                      <div className="rounded-xl bg-[#EDF3EC] border border-[#D6E5D4] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#2B5B2E]">
                        <Lightbulb size={16} weight="bold" className="shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold">When to use: </span>
                          <MathText text={currentReview.whenToUse} />
                        </div>
                      </div>
                    )}

                    {currentReview.examTrap && (
                      <div className="rounded-xl bg-[#FBF3DB] border border-[#EFE2B8] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#8F5E00]">
                        <Warning size={16} weight="bold" className="shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold">Exam trap: </span>
                          <MathText text={currentReview.examTrap} />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SUB-STEP 1: EQUATION & VARIABLES */}
                {reviewSubStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-lg font-semibold text-[#0B0C0E]">
                        {currentReview.title}
                      </h2>
                      <p className="text-xs text-[#454952] mt-0.5">
                        Inspect the governing equation and tap any symbol for its physical meaning and SI units.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-5 sm:p-6">
                      <div className="text-center text-lg sm:text-xl text-[#0B0C0E] max-w-full overflow-x-auto py-2">
                        <MathText text={currentReview.featuredEquation} block />
                      </div>

                      {currentReview.symbols.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-[#DFE3EB]">
                          <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952] mb-2.5">
                            Variables &amp; Units
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {currentReview.symbols.map((sym, idx) => {
                              const active = activeSymbolIdx === idx
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setActiveSymbolIdx(active ? null : idx)}
                                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                    active
                                      ? 'text-white'
                                      : 'bg-[#FFFFFF] border border-[#DFE3EB] text-[#0B0C0E] hover:border-[#B8C0CC]'
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="active-symbol-pill"
                                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                      className="absolute inset-0 rounded-full bg-[#0F1115] shadow-sm"
                                    />
                                  )}
                                  <span className="relative z-10">
                                    <MathText text={sym.symbol} />
                                  </span>
                                </button>
                              )
                            })}
                          </div>

                          <AnimatePresence mode="wait">
                            {activeSymbolIdx !== null && currentReview.symbols[activeSymbolIdx] && (
                              <motion.div
                                key={activeSymbolIdx}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.2, ease: EASE_OUT }}
                                className="mt-3 rounded-xl border border-[#DFE3EB] bg-[#FFFFFF] px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3 shadow-[0_4px_12px_-4px_rgba(15,23,42,0.06)]"
                              >
                                <span className="text-[#0B0C0E] font-medium">
                                  <MathText text={currentReview.symbols[activeSymbolIdx].meaning} />
                                </span>
                                <span className="font-mono text-xs text-[#454952] bg-[#F5F7FA] border border-[#DFE3EB] rounded-full px-2.5 py-0.5 shrink-0">
                                  <MathText text={currentReview.symbols[activeSymbolIdx].unit} />
                                </span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* SUB-STEP 2: INTERACTIVE LAB + QUICK CHECK */}
                {reviewSubStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-lg font-semibold text-[#0B0C0E]">
                        {currentReview.title}
                      </h2>
                    </div>

                    <InteractiveLab config={currentReview.lab} />

                    <div className="rounded-xl bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-xs sm:text-sm text-[#0B0C0E] font-medium">
                          <span className="font-mono uppercase text-[10px] tracking-[0.06em] text-[#454952] block mb-1">
                            Quick Check
                          </span>
                          <MathText text={currentReview.quickCheck.prompt} />
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowQuickCheck((v) => !v)}
                          className="shrink-0 rounded-full border border-[#DFE3EB] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#0B0C0E] hover:bg-[#E6E9EF]/50 active:scale-[0.98] transition-all"
                        >
                          {showQuickCheck ? 'Hide Answer' : 'Reveal Answer'}
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {showQuickCheck && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-[#DFE3EB] text-xs sm:text-sm space-y-1">
                              <div className="font-semibold text-[#2B5B2E]">
                                <MathText text={currentReview.quickCheck.answer} />
                              </div>
                              <div className="text-[#454952]">
                                <MathText text={currentReview.quickCheck.explanation} />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* Navigation Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-[#DFE3EB]">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-4 py-2 text-xs font-semibold text-[#0B0C0E] hover:bg-[#E6E9EF]/70 active:scale-[0.98] transition-all"
                  >
                    <ArrowLeft size={13} weight="bold" />
                    Back
                    <kbd>←</kbd>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0F1115] pl-4 pr-2.5 py-1.5 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] hover:bg-[#1B1E25] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  >
                    <span>
                      {isLastReviewScreen
                        ? 'Start Practice Test'
                        : reviewSubStep < 2
                          ? 'Next Step'
                          : 'Next Concept'}
                    </span>
                    <kbd className="!bg-[#2B2E36] !border-[#3E424D] !text-white">→</kbd>
                    <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                      <ArrowRight size={12} weight="bold" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* B & C. PRACTICE TEST / REDEMPTION QUESTION CARD                */}
          {/* ============================================================== */}
          {(segment === 'test' || segment === 'redemption') && currentQuestion && (
            <div className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]">
              <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold ${
                      segment === 'redemption'
                        ? 'bg-[#FBF3DB] text-[#8F5E00]'
                        : 'bg-[#EBF4FF] text-[#1D5D9B]'
                    }`}
                  >
                    {segment === 'redemption' ? 'Redemption · 75% Recovery' : 'Core Practice'} ·{' '}
                    <MathText
                      text={
                        unit.subtopics.find((s) => s.id === currentQuestion.subtopicId)?.title ?? ''
                      }
                    />
                  </span>
                  {currentQuestion.canvasRef && (
                    <span className="text-[11px] font-mono text-[#454952]">
                      {currentQuestion.canvasRef}
                    </span>
                  )}
                </div>

                <div className="text-base font-medium text-[#0B0C0E] leading-relaxed">
                  <MathText text={currentQuestion.prompt} block />
                </div>

                {currentQuestion.lab && <InteractiveLab config={currentQuestion.lab} />}

                {/* Multiple Choice Input */}
                {currentQuestion.type === 'multiple-choice' ? (
                  <div className="space-y-2.5">
                    {currentQuestion.choices.map((choice, idx) => {
                      const isSelected = selectedChoice === idx
                      const isRight = idx === currentQuestion.correctIndex

                      let style =
                        'border-[#DFE3EB] bg-[#FFFFFF] hover:border-[#B8C0CC] hover:bg-[#F5F7FA]/60'
                      if (!submitted && isSelected) {
                        style =
                          'border-[#0F1115] bg-[#F5F7FA] ring-1 ring-[#0F1115] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]'
                      } else if (submitted) {
                        if (isRight) {
                          style = 'border-[#2B5B2E] bg-[#EDF3EC]'
                        } else if (isSelected && !isRight) {
                          style = 'border-[#9F2F2D] bg-[#FDEBEC]'
                        } else {
                          style = 'border-[#DFE3EB] bg-[#F5F7FA] opacity-60'
                        }
                      }

                      return (
                        <motion.button
                          key={idx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setSelectedChoice(idx)}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE_OUT }}
                          whileHover={!submitted ? { y: -1 } : undefined}
                          whileTap={!submitted ? { scale: 0.99 } : undefined}
                          className={`w-full text-left rounded-xl border px-4 py-3 flex items-center gap-3 transition-colors ${style}`}
                        >
                          <kbd className="shrink-0">{LETTERS[idx]}</kbd>
                          <div className="text-sm text-[#0B0C0E] flex-1">
                            <MathText text={choice} />
                          </div>
                        </motion.button>
                      )
                    })}
                  </div>
                ) : (
                  /* Numerical Input */
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      step="any"
                      disabled={submitted}
                      value={numericStr}
                      onChange={(e) => setNumericStr(e.target.value)}
                      placeholder="Enter numerical value"
                      className="flex-1 rounded-xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] px-4 py-2.5 font-mono tabular-nums text-sm text-[#0B0C0E] focus:outline-none focus:border-[#0F1115]"
                    />
                    <span className="rounded-xl border border-[#DFE3EB] bg-[#FFFFFF] px-3.5 py-2.5 font-mono text-xs text-[#454952]">
                      <MathText text={currentQuestion.unit} />
                    </span>
                  </div>
                )}

                {/* Submit or Feedback */}
                {!submitted ? (
                  <div className="flex items-center justify-between pt-3 border-t border-[#DFE3EB]">
                    <span className="text-xs text-[#454952]">
                      {currentQuestion.type === 'multiple-choice'
                        ? 'Press 1–4 or A–D to select'
                        : `Accepted tolerance: ±${currentQuestion.tolerancePercent ?? 2}%`}
                    </span>
                    <button
                      type="button"
                      onClick={handleSubmitQuestion}
                      disabled={
                        currentQuestion.type === 'multiple-choice'
                          ? selectedChoice === null
                          : numericStr.trim() === ''
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F1115] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] disabled:opacity-40 hover:bg-[#1B1E25] active:scale-[0.98] transition-all"
                    >
                      Check Answer
                      <kbd className="!bg-[#2B2E36] !border-[#3E424D] !text-white">Enter</kbd>
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="space-y-4 pt-3 border-t border-[#DFE3EB]"
                  >
                    {(() => {
                      const isRight =
                        currentQuestion.type === 'multiple-choice'
                          ? selectedChoice === currentQuestion.correctIndex
                          : evaluateNumerical(
                              parseFloat(numericStr),
                              currentQuestion.correctValue,
                              currentQuestion.tolerancePercent ?? 2
                            )

                      if (isRight) {
                        return (
                          <div className="rounded-xl border border-[#D6E5D4] bg-[#EDF3EC] p-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2B5B2E]">
                              <CheckCircle size={18} weight="bold" />
                              {segment === 'redemption'
                                ? 'Redeemed! +0.75 pt recovered.'
                                : 'Correct!'}
                            </div>
                            <button
                              type="button"
                              onClick={() => setShowSolution((s) => !s)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B5B2E] underline-offset-2 hover:underline"
                            >
                              {showSolution ? 'Hide' : 'Show'} Step-by-Step Derivation
                              {showSolution ? <CaretUp size={12} /> : <CaretDown size={12} />}
                            </button>
                          </div>
                        )
                      }

                      const diagnostic =
                        currentQuestion.type === 'multiple-choice'
                          ? currentQuestion.distractorDiagnostics[selectedChoice ?? -1] ??
                            'Review the formula and units for this problem.'
                          : getNumericalDiagnostic(currentQuestion, parseFloat(numericStr))

                      return (
                        <div className="rounded-xl border border-[#F7D1D4] bg-[#FDEBEC] p-4 space-y-1.5">
                          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.05em] text-[#9F2F2D] font-semibold">
                            <WarningCircle size={15} weight="bold" />
                            Why That Missed
                          </div>
                          <div className="text-sm text-[#0B0C0E]">
                            <MathText text={diagnostic} />
                          </div>
                          {currentQuestion.type === 'numerical' && (
                            <div className="text-xs font-mono text-[#9F2F2D] pt-1">
                              Expected: {currentQuestion.correctValue} {currentQuestion.unit}
                            </div>
                          )}
                        </div>
                      )
                    })()}

                    {/* Step-by-Step KaTeX Derivation */}
                    <AnimatePresence initial={false}>
                      {showSolution && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div className="rounded-xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4 space-y-2.5">
                            <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952] font-semibold">
                              Step-by-Step Solution
                            </div>
                            <ol className="space-y-2">
                              {currentQuestion.solutionSteps.map((step, i) => (
                                <li key={i} className="text-xs sm:text-sm flex gap-2.5">
                                  <span className="font-mono text-[#454952] shrink-0">{i + 1}.</span>
                                  <div className="min-w-0 flex-1">
                                    <span className="font-semibold text-[#0B0C0E]">
                                      {step.label}:{' '}
                                    </span>
                                    <MathText text={step.math} />
                                  </div>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Expandable Choice-by-Choice Breakdown (MC) */}
                    {currentQuestion.type === 'multiple-choice' && (
                      <div className="rounded-xl border border-[#DFE3EB] bg-[#FFFFFF] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setShowAllChoices((v) => !v)}
                          className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-[#454952] hover:text-[#0B0C0E] hover:bg-[#F5F7FA] transition-colors"
                        >
                          <span>Choice-by-Choice Breakdown (All 4 Options)</span>
                          {showAllChoices ? <CaretUp size={13} /> : <CaretDown size={13} />}
                        </button>
                        <AnimatePresence initial={false}>
                          {showAllChoices && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25, ease: EASE_OUT }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 pb-3 pt-2 space-y-2 border-t border-[#DFE3EB]">
                                {currentQuestion.choices.map((ch, idx) => {
                                  const isRight = idx === currentQuestion.correctIndex
                                  return (
                                    <div
                                      key={idx}
                                      className={`rounded-lg border px-3 py-2 text-xs ${
                                        isRight
                                          ? 'border-[#D6E5D4] bg-[#EDF3EC]'
                                          : 'border-[#DFE3EB] bg-[#F5F7FA]'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2 font-semibold text-[#0B0C0E]">
                                        <kbd>{LETTERS[idx]}</kbd>
                                        <MathText text={ch} />
                                      </div>
                                      <div className="mt-1 text-[#454952]">
                                        {isRight ? (
                                          <span className="text-[#2B5B2E] font-medium">
                                            Correct answer — matches the derivation above.
                                          </span>
                                        ) : (
                                          <MathText
                                            text={
                                              currentQuestion.distractorDiagnostics[idx] ??
                                              'Incorrect option.'
                                            }
                                          />
                                        )}
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#0F1115] pl-4 pr-2.5 py-1.5 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] hover:bg-[#1B1E25] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      >
                        <span>Continue</span>
                        <kbd className="!bg-[#2B2E36] !border-[#3E424D] !text-white">Enter</kbd>
                        <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                          <ArrowRight size={12} weight="bold" />
                        </span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* D. RESULTS & WEAK-TOPIC DIAGNOSTIC SCREEN                      */}
          {/* ============================================================== */}
          {segment === 'results' && (
            <ResultsView
              unit={unit}
              coreAttempts={coreAttempts}
              redemptionAttempts={redemptionAttempts}
              onJumpToReview={jumpToReviewSubtopic}
              onRetryMissed={retryMissedSubtopics}
              onBackHome={onExit}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function ResultsView({
  unit,
  coreAttempts,
  redemptionAttempts,
  onJumpToReview,
  onRetryMissed,
  onBackHome,
}: {
  unit: UnitData
  coreAttempts: QuestionAttempt[]
  redemptionAttempts: QuestionAttempt[]
  onJumpToReview: (subtopicId: string) => void
  onRetryMissed: (subtopicIds: string[]) => void
  onBackHome: () => void
}) {
  const totalCore = coreAttempts.length || 1
  const rawCorrect = coreAttempts.filter((a) => a.correct).length
  const redempCorrect = redemptionAttempts.filter((a) => a.correct).length
  const rawPct = Math.round((rawCorrect / totalCore) * 100)
  const finalPct = Math.min(
    100,
    Math.round(((rawCorrect + redempCorrect * 0.75) / totalCore) * 100)
  )

  const subtopicStats = unit.subtopics
    .map((st) => {
      const cAtt = coreAttempts.filter((a) => a.subtopicId === st.id)
      const rAtt = redemptionAttempts.filter((a) => a.subtopicId === st.id)
      const cRight = cAtt.filter((a) => a.correct).length
      const missedCore = cAtt.some((a) => !a.correct)
      const missedRedemption = rAtt.some((a) => !a.correct)
      const priority = missedRedemption ? 2 : missedCore ? 1 : 0
      const accPct = cAtt.length ? Math.round((cRight / cAtt.length) * 100) : 100
      return { subtopic: st, cRight, total: cAtt.length, accPct, priority, missedRedemption }
    })
    .sort((a, b) => b.priority - a.priority)

  const struggled = subtopicStats.filter((s) => s.priority > 0)

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]">
        <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-6 sm:p-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#454952]">
            Unit {unit.number} Summary
          </div>
          <h2 className="text-2xl font-semibold text-[#0B0C0E] mt-1">{unit.title}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
            <div className="rounded-xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4">
              <div className="text-xs text-[#454952]">Final Score</div>
              <div className="text-2xl font-mono tabular-nums font-semibold text-[#0B0C0E] mt-1">
                {finalPct}%
              </div>
            </div>
            <div className="rounded-xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4">
              <div className="text-xs text-[#454952]">Raw Core Score</div>
              <div className="text-2xl font-mono tabular-nums font-semibold text-[#0B0C0E] mt-1">
                {rawCorrect}/{totalCore} ({rawPct}%)
              </div>
            </div>
            <div className="rounded-xl border border-[#D6E5D4] bg-[#EDF3EC] p-4">
              <div className="text-xs text-[#2B5B2E]">Redemption Recovery</div>
              <div className="text-2xl font-mono tabular-nums font-semibold text-[#2B5B2E] mt-1">
                +{((redempCorrect * 0.75) / totalCore * 100).toFixed(0)}% ({redempCorrect}/
                {redemptionAttempts.length})
              </div>
            </div>
          </div>

          {/* Subtopic Accuracy Bars */}
          <div className="mt-6 pt-5 border-t border-[#DFE3EB] space-y-3">
            <div className="text-xs font-mono uppercase tracking-[0.05em] text-[#454952]">
              Subtopic Accuracy
            </div>
            {subtopicStats.map(({ subtopic, accPct, total }) => (
              <div key={subtopic.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#0B0C0E]">
                    <MathText text={subtopic.title} />
                  </span>
                  <span className="font-mono tabular-nums text-[#454952]">
                    {total > 0 ? `${accPct}%` : 'Not tested'}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#F5F7FA] border border-[#DFE3EB] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      accPct >= 80 ? 'bg-[#2B5B2E]' : accPct >= 50 ? 'bg-[#8F5E00]' : 'bg-[#9F2F2D]'
                    }`}
                    style={{ width: `${accPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prioritized Weak-Topic Diagnostic */}
      <div className="rounded-[24px] bg-[#E6E9EF]/85 p-1.5 ring-1 ring-black/[0.06]">
        <div className="rounded-[18px] bg-[#FFFFFF] ring-1 ring-black/[0.08] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(15,23,42,0.05)] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#0B0C0E]">
                What to Review &amp; Work On Yourself
              </h3>
              <p className="text-xs text-[#454952] mt-0.5">
                Ranked by priority: missed redemptions first, then topics needing redemption.
              </p>
            </div>
            {struggled.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryMissed(struggled.map((s) => s.subtopic.id))}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1115] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.28)] hover:bg-[#1B1E25] active:scale-[0.98] transition-all shrink-0"
              >
                <ArrowClockwise size={13} weight="bold" />
                Retry Missed Subtopics
              </button>
            )}
          </div>

          {struggled.length === 0 ? (
            <div className="rounded-xl border border-[#D6E5D4] bg-[#EDF3EC] p-4 text-sm text-[#2B5B2E] flex items-center gap-2">
              <CheckCircle size={18} weight="bold" />
              All tested subtopics were mastered on the first attempt.
            </div>
          ) : (
            <div className="space-y-3">
              {struggled.map(({ subtopic, missedRedemption }) => (
                <div
                  key={subtopic.id}
                  className="rounded-xl border border-[#DFE3EB] bg-[#F5F7FA] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.05em] font-semibold ${
                          missedRedemption
                            ? 'bg-[#FDEBEC] text-[#9F2F2D]'
                            : 'bg-[#FBF3DB] text-[#8F5E00]'
                        }`}
                      >
                        {missedRedemption ? 'High Priority' : 'Needs Review'}
                      </span>
                      <span className="text-sm font-semibold text-[#0B0C0E]">
                        <MathText text={subtopic.title} />
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToReview(subtopic.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE3EB] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#0B0C0E] hover:bg-[#E6E9EF]/50 transition-colors"
                    >
                      <BookOpen size={13} weight="bold" />
                      Jump to Review Card
                    </button>
                  </div>

                  <p className="text-xs text-[#454952] leading-relaxed">
                    <MathText text={subtopic.selfStudyNote} />
                  </p>

                  {subtopic.keyFormulas.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {subtopic.keyFormulas.map((kf, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-[#DFE3EB] bg-[#FFFFFF] px-2.5 py-1 text-xs"
                        >
                          <MathText text={kf} />
                        </div>
                      ))}
                    </div>
                  )}

                  {subtopic.canvasReferences.length > 0 && (
                    <div className="text-[11px] font-mono text-[#454952]">
                      Canvas Refs: {subtopic.canvasReferences.join(' · ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onBackHome}
              className="rounded-full bg-[#F5F7FA] border border-[#DFE3EB] px-4 py-2 text-xs font-semibold text-[#0B0C0E] hover:bg-[#E6E9EF]/70 transition-colors"
            >
              Back to All Units
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
