import { useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEY, TOTAL_CHAPTERS, PASS_THRESHOLD, XP_VALUES } from '../utils/constants'
import type { AppState, ChapterProgress, QuizAttempt, QuizInProgress } from '../data/types'

function createInitialState(): AppState {
  const chapters: Record<string, ChapterProgress> = {}
  for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
    const id = `ch${i}`
    chapters[id] = {
      chapterId: id,
      status: 'unlocked',
      sectionsCompleted: [],
      currentSectionId: null,
      scrollPosition: 0,
      quizAttempts: [],
      bestScore: 0,
      unlockedAt: Date.now(),
    }
  }
  return {
    chapters,
    totalTimeSpentMs: 0,
    lastVisited: Date.now(),
    lastPosition: null,
    xp: 0,
    level: 0,
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: '',
      freezeAvailable: false,
    },
    achievements: {},
    settings: {
      animationSpeed: 'normal',
      soundEnabled: true,
    },
  }
}

export function useProgress() {
  const [state, setState] = useLocalStorage<AppState>(STORAGE_KEY, createInitialState())

  const getChapter = useCallback((chapterId: string): ChapterProgress => {
    return state.chapters[chapterId] ?? {
      chapterId,
      status: 'locked' as const,
      sectionsCompleted: [],
      currentSectionId: null,
      scrollPosition: 0,
      quizAttempts: [],
      bestScore: 0,
    }
  }, [state.chapters])

  const markSectionRead = useCallback((chapterId: string, sectionId: string) => {
    setState(prev => {
      const chapter = prev.chapters[chapterId]
      if (!chapter || chapter.sectionsCompleted.includes(sectionId)) return prev
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...chapter,
            status: 'reading',
            sectionsCompleted: [...chapter.sectionsCompleted, sectionId],
            currentSectionId: sectionId,
          },
        },
        lastPosition: { chapterId, sectionId },
        xp: prev.xp + XP_VALUES.SECTION_READ,
        lastVisited: Date.now(),
      }
    })
  }, [setState])

  const saveScrollPosition = useCallback((chapterId: string, sectionId: string, scrollPosition: number) => {
    setState(prev => ({
      ...prev,
      chapters: {
        ...prev.chapters,
        [chapterId]: {
          ...prev.chapters[chapterId],
          currentSectionId: sectionId,
          scrollPosition,
        },
      },
      lastPosition: { chapterId, sectionId },
    }))
  }, [setState])

  const saveQuizProgress = useCallback((chapterId: string, quiz: QuizInProgress) => {
    setState(prev => ({
      ...prev,
      chapters: {
        ...prev.chapters,
        [chapterId]: {
          ...prev.chapters[chapterId],
          quizInProgress: quiz,
        },
      },
    }))
  }, [setState])

  const completeQuiz = useCallback((chapterId: string, attempt: QuizAttempt) => {
    setState(prev => {
      const chapter = prev.chapters[chapterId]
      if (!chapter) return prev
      const passed = attempt.score >= PASS_THRESHOLD
      const isFirstAttempt = chapter.quizAttempts.length === 0
      let xpGain = attempt.score * XP_VALUES.QUIZ_CORRECT
      if (passed && isFirstAttempt) xpGain += XP_VALUES.QUIZ_FIRST_TRY_BONUS
      if (passed) xpGain += XP_VALUES.CHAPTER_COMPLETE

      const nextChapterId = `ch${parseInt(chapterId.replace('ch', '')) + 1}`
      const nextChapter = prev.chapters[nextChapterId]

      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...chapter,
            status: passed ? 'completed' : chapter.status,
            quizAttempts: [...chapter.quizAttempts, attempt],
            bestScore: Math.max(chapter.bestScore, attempt.score),
            quizInProgress: undefined,
            completedAt: passed ? Date.now() : chapter.completedAt,
          },
          ...(passed && nextChapter && nextChapter.status === 'locked' ? {
            [nextChapterId]: {
              ...nextChapter,
              status: 'unlocked' as const,
              unlockedAt: Date.now(),
            },
          } : {}),
        },
        xp: prev.xp + xpGain,
      }
    })
  }, [setState])

  const addXP = useCallback((amount: number) => {
    setState(prev => ({ ...prev, xp: prev.xp + amount }))
  }, [setState])

  const resetProgress = useCallback(() => {
    setState(createInitialState())
  }, [setState])

  const overallProgress = useMemo(() => {
    const completed = Object.values(state.chapters).filter(c => c.status === 'completed').length
    return Math.round((completed / TOTAL_CHAPTERS) * 100)
  }, [state.chapters])

  return {
    state,
    setState,
    getChapter,
    markSectionRead,
    saveScrollPosition,
    saveQuizProgress,
    completeQuiz,
    addXP,
    resetProgress,
    overallProgress,
  }
}
