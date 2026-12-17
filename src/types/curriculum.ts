export interface SymbolDefinition {
  symbol: string
  meaning: string
  unit: string
}

export interface KinematicsLabConfig {
  mode: 'kinematics-motion'
  title: string
  caption?: string
  defaults?: {
    x0?: number
    v0?: number
    a?: number
    t?: number
    tMax?: number
  }
}

export interface ProjectileLabConfig {
  mode: 'projectile-lab'
  title: string
  caption?: string
  defaults?: {
    v0?: number
    theta?: number
    y0?: number
    g?: number
  }
}

export interface FbdStaticsLabConfig {
  mode: 'fbd-statics'
  title: string
  caption?: string
  variant?: 'incline' | 'lever' | 'pulley' | 'truss'
  defaults?: {
    mass?: number
    theta?: number
    mu?: number
    effortArm?: number
    resistanceArm?: number
    loadForce?: number
    effortForce?: number
    pulleyStrands?: number
  }
}

export interface EnergyMomentumLabConfig {
  mode: 'energy-momentum'
  title: string
  caption?: string
  variant?: 'energy-bars' | 'collision-impulse'
  defaults?: {
    mass?: number
    height?: number
    speed?: number
    springK?: number
    compression?: number
    wExt?: number
    m1?: number
    v1?: number
    m2?: number
    v2?: number
    restitution?: number
    impulsePeak?: number
    impulseDuration?: number
  }
}

export type FunctionExplorerPreset =
  | 'stress-strain'
  | 'ohms-rc'
  | 'rotational'
  | 'inverse-square'
  | 'harmonic-wave'
  | 'linear-fit'
  | 'quadratic-fit'

export interface FunctionExplorerLabConfig {
  mode: 'function-explorer'
  title: string
  caption?: string
  preset: FunctionExplorerPreset
  xLabel: string
  xUnit?: string
  yLabel: string
  yUnit?: string
  defaults?: {
    paramA?: number
    paramB?: number
    paramC?: number
    operatingX?: number
    xMin?: number
    xMax?: number
  }
}

export type InteractiveLabConfig =
  | KinematicsLabConfig
  | ProjectileLabConfig
  | FbdStaticsLabConfig
  | EnergyMomentumLabConfig
  | FunctionExplorerLabConfig

export interface Subtopic {
  id: string
  title: string
  canvasReferences: string[]
  keyFormulas: string[]
  selfStudyNote: string
}

export interface MicroReviewCard {
  id: string
  subtopicId: string
  title: string
  intuition: string
  keyPoints?: string[]
  whenToUse?: string
  examTrap?: string
  featuredEquation: string
  symbols: SymbolDefinition[]
  lab: InteractiveLabConfig
  quickCheck: {
    prompt: string
    answer: string
    explanation: string
  }
}

export interface SolutionStep {
  label: string
  math: string
}

export interface MultipleChoiceQuestion {
  id: string
  subtopicId: string
  type: 'multiple-choice'
  prompt: string
  lab?: InteractiveLabConfig
  choices: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  distractorDiagnostics: Record<number, string>
  solutionSteps: SolutionStep[]
  canvasRef?: string
}

export interface NumericalQuestion {
  id: string
  subtopicId: string
  type: 'numerical'
  prompt: string
  lab?: InteractiveLabConfig
  correctValue: number
  unit: string
  tolerancePercent?: number
  numericalDiagnostics: {
    tooHigh: string
    tooLow: string
    signOrMagnitude?: string
    defaultError: string
  }
  solutionSteps: SolutionStep[]
  canvasRef?: string
}

export type PracticeQuestion = MultipleChoiceQuestion | NumericalQuestion

export interface UnitData {
  id: string
  number: number
  title: string
  subtitle: string
  estimatedMinutes: number
  canvasSources: string[]
  subtopics: Subtopic[]
  reviewCards: MicroReviewCard[]
  questions: PracticeQuestion[]
  redemptionQuestions: PracticeQuestion[]
}

export interface FormulaEntry {
  id: string
  unitId: string
  category: string
  name: string
  equation: string
  notes: string
}

export interface QuestionAttempt {
  questionId: string
  subtopicId: string
  correct: boolean
  selectedIndex?: number
  numericInput?: number
  redeemed?: boolean
  redemptionCorrect?: boolean
}

export interface UnitAttemptResult {
  unitId: string
  completedAt: string
  rawCorrect: number
  totalCore: number
  redemptionCorrect: number
  redemptionTotal: number
  finalScorePercent: number
  rawScorePercent: number
  attempts: QuestionAttempt[]
}

export interface LearnerProfile {
  id: 'learner-1' | 'learner-2'
  name: string
  unitProgress: Record<
    string,
    {
      lastReviewIndex: number
      bestResult?: UnitAttemptResult
      lastResult?: UnitAttemptResult
    }
  >
}
