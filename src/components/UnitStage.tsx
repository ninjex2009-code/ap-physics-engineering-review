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
} from '@phosphor-icons/react'
import type {
  PracticeQuestion,
  QuestionAttempt,
  UnitAttemptResult,
  UnitData,
} from '../types/curriculum'
import { MathText } from './MathText'
import { InteractiveLab } from './simulations/InteractiveLab'

type StageSegment = 'review' | 'test' | 'redemption' | 'results'

interface UnitStageProps {
  unit: UnitData
  initialSegment?: 'review' | 'test'
  initialReviewIndex?: number
  onExit: () => void
  onComplete: (result: UnitAttemptResult) => void
}

const LETTERS = ['A', 'B', 'C', 'D'] as const

const CARD_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -24 }),
}

function evaluateNumerical(input: number, target: number, tolerancePct = 2): boolean {
  if (!Number.isFinite(input)) return false
  if (target === 0) return Math.abs(input) <= 0.01
  const pctDiff = (Math.abs(input - target) / Math.abs(target)) * 100
  return pctDiff <= tolerancePct
}

function getNumericalDiagnostic(q: Extract<PracticeQuestion, { type: 'numerical' }>, val: number): string {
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
  const [segment, setSegment] = useState<StageSegment>(initialSegment)
  const [direction, setDirection] = useState<1 | -1>(1)

  // Micro-review state
  const [reviewIdx, setReviewIdx] = useState(
    Math.min(initialReviewIndex, Math.max(0, unit.reviewCards.length - 1))
  )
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
    if (segment === 'review') {
      setShowQuickCheck(false)
      setActiveSymbolIdx(0)
      if (reviewIdx < unit.reviewCards.length - 1) {
        setReviewIdx((i) => i + 1)
      } else {
        resetQuestionInputs()
        setTestQuestions(unit.questions)
        setQIdx(0)
        setCoreAttempts([])
        setRedemptionQueue([])
        setRedemptionAttempts([])
        setSegment('test')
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
    segment,
    submitted,
    testQuestions.length,
    unit.questions,
    unit.reviewCards.length,
  ])

  const handlePrev = useCallback(() => {
    if (segment === 'review' && reviewIdx > 0) {
      setDirection(-1)
      setShowQuickCheck(false)
      setActiveSymbolIdx(0)
      setReviewIdx((i) => i - 1)
    }
  }, [reviewIdx, segment])

  // Keyboard navigation: ArrowLeft/ArrowRight, 1-4/A-D, Enter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTextInput = target?.tagName === 'INPUT' && (target as HTMLInputElement).type === 'number'

      if (e.key === 'ArrowRight' && segment === 'review') {
        e.preventDefault()
        handleNext()
        return
      }
      if (e.key === 'ArrowLeft' && segment === 'review') {
        e.preventDefault()
        handlePrev()
        return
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
    if (segment === 'review') {
      return {
        stepCurrent: reviewIdx + 1,
        stepTotal: unit.reviewCards.length,
        segmentLabel: 'Micro-Review',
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
  }, [qIdx, redemptionIdx, redemptionQueue.length, reviewIdx, segment, testQuestions.length, unit.reviewCards.length])

  const progressPct = Math.round((stepCurrent / Math.max(1, stepTotal)) * 100)

  const jumpToReviewSubtopic = (subtopicId: string) => {
    const idx = unit.reviewCards.findIndex((c) => c.subtopicId === subtopicId)
    setDirection(-1)
    setReviewIdx(idx >= 0 ? idx : 0)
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

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Top Stage Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6D6A] hover:text-[#111111] transition"
          >
            <ArrowLeft size={14} weight="bold" />
            All Units
          </button>

          <div className="flex items-center gap-2">
            {redemptionQueue.length > 0 && segment !== 'results' && (
              <motion.span
                key={redemptionQueue.length}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-1 rounded-full bg-[#FBF3DB] text-[#8F5E00] px-2.5 py-0.5 text-[11px] font-mono tabular-nums font-medium"
              >
                <Sparkle size={12} weight="bold" />
                Redemption Queued (+{redemptionQueue.length})
              </motion.span>
            )}
            <span className="rounded-full border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.05em] text-[#6E6D6A]">
              Unit {unit.number} · {segmentLabel}
            </span>
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 rounded-full bg-[#EAEAEA] overflow-hidden">
            <div
              className="h-full bg-[#111111] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-mono tabular-nums text-[#6E6D6A]">
            {stepCurrent}/{stepTotal}
          </span>
        </div>
      </div>

      {/* Single-Card Stage */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`${segment}-${reviewIdx}-${qIdx}-${redemptionIdx}`}
          custom={direction}
          variants={CARD_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        >
          {/* ============================================================== */}
          {/* A. MICRO-REVIEW CARD                                           */}
          {/* ============================================================== */}
          {segment === 'review' && currentReview && (
            <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
              <div>
                <span className="inline-block rounded-full bg-[#EBF4FF] text-[#1D5D9B] px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em]">
                  <MathText
                    text={unit.subtopics.find((s) => s.id === currentReview.subtopicId)?.title ?? 'Concept'}
                  />
                </span>
                <h2 className="text-xl font-semibold text-[#111111] mt-2">
                  {currentReview.title}
                </h2>
                <p className="text-sm text-[#6E6D6A] mt-2 leading-relaxed">
                  <MathText text={currentReview.intuition} />
                </p>
              </div>

              {/* Featured Equation + Clickable Symbol Definitions */}
              <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4 sm:p-5">
                <div className="text-center text-base sm:text-lg text-[#111111] max-w-full overflow-x-auto">
                  <MathText text={currentReview.featuredEquation} block />
                </div>

                {currentReview.symbols.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#EAEAEA]">
                    <div className="text-[11px] font-mono uppercase tracking-[0.05em] text-[#6E6D6A] mb-2">
                      Tap a symbol for definition &amp; units
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentReview.symbols.map((sym, idx) => {
                        const active = activeSymbolIdx === idx
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSymbolIdx(active ? null : idx)}
                            className={`rounded-md border px-2.5 py-1 text-xs transition ${
                              active
                                ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                                : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] hover:border-[#CCCCCC]'
                            }`}
                          >
                            <MathText text={sym.symbol} />
                          </button>
                        )
                      })}
                    </div>
                    {activeSymbolIdx !== null && currentReview.symbols[activeSymbolIdx] && (
                      <div className="mt-2.5 rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-2 text-xs flex items-center justify-between gap-3">
                        <span className="text-[#111111] font-medium">
                          <MathText text={currentReview.symbols[activeSymbolIdx].meaning} />
                        </span>
                        <span className="font-mono text-[#6E6D6A] shrink-0">
                          <MathText text={currentReview.symbols[activeSymbolIdx].unit} />
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Interactive Simulation */}
              <InteractiveLab config={currentReview.lab} />

              {/* 1-Click Quick Check */}
              <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs sm:text-sm text-[#111111] font-medium">
                    <span className="font-mono uppercase text-[10px] tracking-[0.06em] text-[#6E6D6A] block mb-1">
                      Quick Check
                    </span>
                    <MathText text={currentReview.quickCheck.prompt} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowQuickCheck((v) => !v)}
                    className="shrink-0 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#111111] hover:border-[#CCCCCC] active:scale-[0.98] transition"
                  >
                    {showQuickCheck ? 'Hide Answer' : 'Reveal Answer'}
                  </button>
                </div>
                {showQuickCheck && (
                  <div className="mt-3 pt-3 border-t border-[#EAEAEA] text-xs space-y-1">
                    <div className="font-semibold text-[#2B5B2E]">
                      <MathText text={currentReview.quickCheck.answer} />
                    </div>
                    <div className="text-[#6E6D6A]">
                      <MathText text={currentReview.quickCheck.explanation} />
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={reviewIdx === 0}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#111111] disabled:opacity-40 hover:border-[#CCCCCC] transition"
                >
                  <ArrowLeft size={13} weight="bold" />
                  Back
                  <kbd>←</kbd>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#333333] active:scale-[0.98] transition"
                >
                  {reviewIdx === unit.reviewCards.length - 1 ? 'Start Practice Test' : 'Next Concept'}
                  <ArrowRight size={13} weight="bold" />
                  <kbd className="!bg-[#2B2B2B] !border-[#444444] !text-[#FFFFFF]">→</kbd>
                </button>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* B & C. PRACTICE TEST / REDEMPTION QUESTION CARD                */}
          {/* ============================================================== */}
          {(segment === 'test' || segment === 'redemption') && currentQuestion && (
            <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.06em] ${
                    segment === 'redemption'
                      ? 'bg-[#FBF3DB] text-[#8F5E00]'
                      : 'bg-[#EBF4FF] text-[#1D5D9B]'
                  }`}
                >
                  {segment === 'redemption' ? 'Redemption · 75% Recovery' : 'Core Practice'} ·{' '}
                  <MathText
                    text={unit.subtopics.find((s) => s.id === currentQuestion.subtopicId)?.title ?? ''}
                  />
                </span>
                {currentQuestion.canvasRef && (
                  <span className="text-[11px] font-mono text-[#6E6D6A]">
                    {currentQuestion.canvasRef}
                  </span>
                )}
              </div>

              <div className="text-base font-medium text-[#111111] leading-relaxed">
                <MathText text={currentQuestion.prompt} block />
              </div>

              {currentQuestion.lab && <InteractiveLab config={currentQuestion.lab} />}

              {/* Multiple Choice Input */}
              {currentQuestion.type === 'multiple-choice' ? (
                <div className="space-y-2.5">
                  {currentQuestion.choices.map((choice, idx) => {
                    const isSelected = selectedChoice === idx
                    const isRight = idx === currentQuestion.correctIndex

                    let style = 'border-[#EAEAEA] bg-[#FFFFFF] hover:border-[#CCCCCC]'
                    if (!submitted && isSelected) {
                      style = 'border-[#111111] bg-[#FBFBFA]'
                    } else if (submitted) {
                      if (isRight) {
                        style = 'border-[#2B5B2E] bg-[#EDF3EC]'
                      } else if (isSelected && !isRight) {
                        style = 'border-[#9F2F2D] bg-[#FDEBEC]'
                      } else {
                        style = 'border-[#EAEAEA] bg-[#FBFBFA] opacity-60'
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setSelectedChoice(idx)}
                        className={`w-full text-left rounded-xl border px-4 py-3 flex items-center gap-3 transition ${style}`}
                      >
                        <kbd className="shrink-0">{LETTERS[idx]}</kbd>
                        <div className="text-sm text-[#111111] flex-1">
                          <MathText text={choice} />
                        </div>
                      </button>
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
                    className="flex-1 rounded-lg border border-[#EAEAEA] bg-[#FBFBFA] px-3.5 py-2.5 font-mono tabular-nums text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                  <span className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-2.5 font-mono text-xs text-[#6E6D6A]">
                    <MathText text={currentQuestion.unit} />
                  </span>
                </div>
              )}

              {/* Submit or Feedback */}
              {!submitted ? (
                <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
                  <span className="text-xs text-[#6E6D6A]">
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
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-xs font-medium text-[#FFFFFF] disabled:opacity-40 hover:bg-[#333333] active:scale-[0.98] transition"
                  >
                    Check Answer
                    <kbd className="!bg-[#2B2B2B] !border-[#444444] !text-[#FFFFFF]">Enter</kbd>
                  </button>
                </div>
              ) : (
                <div className="space-y-4 pt-2 border-t border-[#EAEAEA]">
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
                          <div className="flex items-center gap-2.5 text-sm font-medium text-[#2B5B2E]">
                            <CheckCircle size={18} weight="bold" />
                            {segment === 'redemption'
                              ? 'Redeemed! +0.75 pt recovered.'
                              : 'Correct!'}
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowSolution((s) => !s)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#2B5B2E] underline-offset-2 hover:underline"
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
                        <div className="text-sm text-[#111111]">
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
                  {showSolution && (
                    <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4 space-y-2.5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#6E6D6A] font-semibold">
                        Step-by-Step Solution
                      </div>
                      <ol className="space-y-2">
                        {currentQuestion.solutionSteps.map((step, i) => (
                          <li key={i} className="text-xs sm:text-sm flex gap-2.5">
                            <span className="font-mono text-[#6E6D6A] shrink-0">{i + 1}.</span>
                            <div className="min-w-0 flex-1">
                              <span className="font-semibold text-[#111111]">{step.label}: </span>
                              <MathText text={step.math} />
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Expandable Choice-by-Choice Breakdown (MC) */}
                  {currentQuestion.type === 'multiple-choice' && (
                    <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setShowAllChoices((v) => !v)}
                        className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-medium text-[#6E6D6A] hover:text-[#111111] hover:bg-[#FBFBFA] transition"
                      >
                        <span>Choice-by-Choice Breakdown (All 4 Options)</span>
                        {showAllChoices ? <CaretUp size={13} /> : <CaretDown size={13} />}
                      </button>
                      {showAllChoices && (
                        <div className="px-4 pb-3 pt-1 space-y-2 border-t border-[#EAEAEA]">
                          {currentQuestion.choices.map((ch, idx) => {
                            const isRight = idx === currentQuestion.correctIndex
                            return (
                              <div
                                key={idx}
                                className={`rounded-lg border px-3 py-2 text-xs ${
                                  isRight
                                    ? 'border-[#D6E5D4] bg-[#EDF3EC]'
                                    : 'border-[#EAEAEA] bg-[#FBFBFA]'
                                }`}
                              >
                                <div className="flex items-center gap-2 font-medium text-[#111111]">
                                  <kbd>{LETTERS[idx]}</kbd>
                                  <MathText text={ch} />
                                </div>
                                <div className="mt-1 text-[#6E6D6A]">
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
                      )}
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#333333] active:scale-[0.98] transition"
                    >
                      Continue
                      <ArrowRight size={13} weight="bold" />
                      <kbd className="!bg-[#2B2B2B] !border-[#444444] !text-[#FFFFFF]">Enter</kbd>
                    </button>
                  </div>
                </div>
              )}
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
  const finalPct = Math.min(100, Math.round(((rawCorrect + redempCorrect * 0.75) / totalCore) * 100))

  // Subtopic breakdown & priority ranking:
  // Rank 2: missed core AND missed redemption
  // Rank 1: missed core, redeemed
  // Rank 0: mastered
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
      <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#6E6D6A]">
          Unit {unit.number} Summary
        </div>
        <h2 className="text-2xl font-semibold text-[#111111] mt-1">{unit.title}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4">
            <div className="text-xs text-[#6E6D6A]">Final Score</div>
            <div className="text-2xl font-mono tabular-nums font-semibold text-[#111111] mt-1">
              {finalPct}%
            </div>
          </div>
          <div className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4">
            <div className="text-xs text-[#6E6D6A]">Raw Core Score</div>
            <div className="text-2xl font-mono tabular-nums font-semibold text-[#111111] mt-1">
              {rawCorrect}/{totalCore} ({rawPct}%)
            </div>
          </div>
          <div className="rounded-xl border border-[#D6E5D4] bg-[#EDF3EC] p-4">
            <div className="text-xs text-[#2B5B2E]">Redemption Recovery</div>
            <div className="text-2xl font-mono tabular-nums font-semibold text-[#2B5B2E] mt-1">
              +{((redempCorrect * 0.75) / totalCore * 100).toFixed(0)}% ({redempCorrect}/{redemptionAttempts.length})
            </div>
          </div>
        </div>

        {/* Subtopic Accuracy Bars */}
        <div className="mt-6 pt-5 border-t border-[#EAEAEA] space-y-3">
          <div className="text-xs font-mono uppercase tracking-[0.05em] text-[#6E6D6A]">
            Subtopic Accuracy
          </div>
          {subtopicStats.map(({ subtopic, accPct, total }) => (
            <div key={subtopic.id} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[#111111]">
                  <MathText text={subtopic.title} />
                </span>
                <span className="font-mono tabular-nums text-[#6E6D6A]">
                  {total > 0 ? `${accPct}%` : 'Not tested'}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#EAEAEA] overflow-hidden">
                <div
                  className={`h-full ${accPct >= 80 ? 'bg-[#2B5B2E]' : accPct >= 50 ? 'bg-[#8F5E00]' : 'bg-[#9F2F2D]'}`}
                  style={{ width: `${accPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prioritized Weak-Topic Diagnostic */}
      <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-[#111111]">
              What to Review &amp; Work On Yourself
            </h3>
            <p className="text-xs text-[#6E6D6A] mt-0.5">
              Ranked by priority: missed redemptions first, then topics needing redemption.
            </p>
          </div>
          {struggled.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryMissed(struggled.map((s) => s.subtopic.id))}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#333333] active:scale-[0.98] transition shrink-0"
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
                className="rounded-xl border border-[#EAEAEA] bg-[#FBFBFA] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.05em] ${
                        missedRedemption
                          ? 'bg-[#FDEBEC] text-[#9F2F2D]'
                          : 'bg-[#FBF3DB] text-[#8F5E00]'
                      }`}
                    >
                      {missedRedemption ? 'High Priority' : 'Needs Review'}
                    </span>
                    <span className="text-sm font-semibold text-[#111111]">
                      <MathText text={subtopic.title} />
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToReview(subtopic.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#111111] hover:border-[#CCCCCC] transition"
                  >
                    <BookOpen size={13} weight="bold" />
                    Jump to Review Card
                  </button>
                </div>

                <p className="text-xs text-[#6E6D6A] leading-relaxed">
                  <MathText text={subtopic.selfStudyNote} />
                </p>

                {subtopic.keyFormulas.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {subtopic.keyFormulas.map((kf, i) => (
                      <div key={i} className="rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-1 text-xs">
                        <MathText text={kf} />
                      </div>
                    ))}
                  </div>
                )}

                {subtopic.canvasReferences.length > 0 && (
                  <div className="text-[11px] font-mono text-[#6E6D6A]">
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
            className="rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#111111] hover:border-[#CCCCCC] transition"
          >
            Back to All Units
          </button>
        </div>
      </div>
    </div>
  )
}
