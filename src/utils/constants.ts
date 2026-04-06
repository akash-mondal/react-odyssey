export const QUIZ_SIZE = 20
export const PASS_THRESHOLD = 15
export const STORAGE_KEY = 'react-odyssey-progress'
export const REVIEW_QUEUE_KEY = 'react-odyssey-review-queue'
export const TOTAL_CHAPTERS = 8

export const XP_VALUES = {
  SECTION_READ: 10,
  CHAPTER_COMPLETE: 50,
  QUIZ_CORRECT: 5,
  QUIZ_FIRST_TRY_BONUS: 100,
  MINI_GAME_COMPLETE: 30,
  REVIEW_CARD_CORRECT: 15,
} as const

export const LEVEL_THRESHOLDS = [
  { min: 0, label: 'Beginner', emoji: '🌱' },
  { min: 100, label: 'Explorer', emoji: '🧭' },
  { min: 300, label: 'Builder', emoji: '🔨' },
  { min: 600, label: 'Architect', emoji: '🏗️' },
  { min: 1000, label: 'React Master', emoji: '⚛️' },
] as const

/** Flat accent color per chapter  - no gradients, just solid bg */
export const CHAPTER_COLORS: Record<string, { bg: string; accent: string; text: string }> = {
  ch1: { bg: 'bg-brand-green', accent: 'text-brand-green', text: 'text-text-inverse' },
  ch2: { bg: 'bg-brand-blue', accent: 'text-brand-blue', text: 'text-text-inverse' },
  ch3: { bg: 'bg-brand-purple', accent: 'text-brand-purple', text: 'text-text-inverse' },
  ch4: { bg: 'bg-brand-orange', accent: 'text-brand-orange', text: 'text-text-inverse' },
  ch5: { bg: 'bg-brand-red', accent: 'text-brand-red', text: 'text-text-inverse' },
  ch6: { bg: 'bg-brand-gold', accent: 'text-brand-gold', text: 'text-text-primary' },
  ch7: { bg: 'bg-brand-blue', accent: 'text-brand-blue', text: 'text-text-inverse' },
  ch8: { bg: 'bg-brand-purple', accent: 'text-brand-purple', text: 'text-text-inverse' },
}

export const ENCOURAGEMENTS = {
  correct: ['Nailed it!', 'Brilliant!', 'Crushed it!', 'React genius!'],
  wrong: ['Almost! Keep going', 'You\'ll get it next time!', 'Learning in progress...', 'No worries, try again!'],
  chapterComplete: ['Chapter complete!', 'Knowledge unlocked!', 'Unstoppable!'],
  quizPass: ['Quiz conquered!', 'Moving forward!', 'Next chapter awaits!'],
  quizFail: ['So close! Review and try again', 'You got this  - one more try!', 'Almost there!'],
}
