/* ============================================
   React Odyssey  - Core Type Definitions
   ============================================ */

// ---- Chapter Content ----

export interface Chapter {
  id: string
  number: number
  title: string
  subtitle: string
  estimatedMinutes: number
  icon: string
  sections: Section[]
}

export interface Section {
  id: string
  title: string
  content: ContentBlock[]
}

export interface CodeStep {
  lines: number[]
  annotation: string
}

export interface CodePanel {
  code: string
  label: string
}

export type ContentBlock =
  | { type: 'text'; markdown: string; hinglish?: string }
  | { type: 'code'; language: string; code: string; highlights?: number[]; animated?: boolean; steps?: CodeStep[]; caption?: string }
  | { type: 'code-comparison'; before: CodePanel; after: CodePanel; language: string }
  | { type: 'callout'; variant: 'takeaway' | 'warning' | 'tip'; text: string; hinglish?: string }
  | { type: 'diagram'; component: string; props?: Record<string, unknown> }
  | { type: 'list'; ordered: boolean; items: string[] }

// ---- Quiz Questions ----

export interface FlashcardQuestion {
  id: string
  chapterId: string
  question: string
  options: string[]
  correctIndex: number
  difficulty: 'easy' | 'medium' | 'hard'
  explanation?: string
}

// ---- Mini-Games ----

export interface CodeSorterGame {
  type: 'code-sorter'
  id: string
  chapterId: string
  title: string
  description: string
  lines: string[]
  correctOrder: number[]
}

export interface BugHunterGame {
  type: 'bug-hunter'
  id: string
  chapterId: string
  title: string
  description: string
  code: string
  bugLine: number
  explanation: string
}

export interface ConceptMatchGame {
  type: 'concept-match'
  id: string
  chapterId: string
  title: string
  pairs: { term: string; definition: string }[]
}

export interface OutputPredictorGame {
  type: 'output-predictor'
  id: string
  chapterId: string
  title: string
  code: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type MiniGame = CodeSorterGame | BugHunterGame | ConceptMatchGame | OutputPredictorGame

// ---- Progress / State ----

export interface QuizAttempt {
  timestamp: number
  score: number
  total: number
  passed: boolean
  questionIds: string[]
  wrongIds: string[]
  durationMs: number
}

export interface QuizInProgress {
  questionIds: string[]
  currentIndex: number
  answers: Record<string, number>
  score: number
  startedAt: number
}

export interface ChapterProgress {
  chapterId: string
  status: 'locked' | 'unlocked' | 'reading' | 'completed'
  sectionsCompleted: string[]
  currentSectionId: string | null
  scrollPosition: number
  quizAttempts: QuizAttempt[]
  bestScore: number
  quizInProgress?: QuizInProgress
  unlockedAt?: number
  completedAt?: number
}

export interface ReviewCard {
  questionId: string
  chapterId: string
  interval: number
  nextReview: number
  correctStreak: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: number
}

export interface AppState {
  chapters: Record<string, ChapterProgress>
  totalTimeSpentMs: number
  lastVisited: number
  lastPosition: { chapterId: string; sectionId: string } | null
  xp: number
  level: number
  streak: {
    current: number
    longest: number
    lastActiveDate: string
    freezeAvailable: boolean
  }
  achievements: Record<string, Achievement>
  settings: {
    animationSpeed: 'slow' | 'normal' | 'fast'
    soundEnabled: boolean
  }
}
