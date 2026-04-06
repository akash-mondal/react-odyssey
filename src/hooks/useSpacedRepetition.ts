import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { REVIEW_QUEUE_KEY } from '../utils/constants'
import type { ReviewCard } from '../data/types'

export function useSpacedRepetition() {
  const [queue, setQueue] = useLocalStorage<ReviewCard[]>(REVIEW_QUEUE_KEY, [])

  const addToReview = useCallback((questionId: string, chapterId: string) => {
    setQueue(prev => {
      // Don't duplicate
      if (prev.some(c => c.questionId === questionId)) return prev
      return [...prev, {
        questionId,
        chapterId,
        interval: 1, // chapters until next review
        nextReview: Date.now() + 1000 * 60 * 30, // 30 min from now
        correctStreak: 0,
      }]
    })
  }, [setQueue])

  const getDueCards = useCallback((currentChapterId: string, limit: number = 5): ReviewCard[] => {
    const now = Date.now()
    return queue
      .filter(card => card.chapterId !== currentChapterId && card.nextReview <= now)
      .slice(0, limit)
  }, [queue])

  const markReviewCorrect = useCallback((questionId: string) => {
    setQueue(prev => prev.map(card => {
      if (card.questionId !== questionId) return card
      const newStreak = card.correctStreak + 1
      const newInterval = card.interval * 2 // SM-2 simplified: double interval
      return {
        ...card,
        correctStreak: newStreak,
        interval: newInterval,
        nextReview: Date.now() + newInterval * 1000 * 60 * 60, // interval in hours
      }
    }))
  }, [setQueue])

  const markReviewWrong = useCallback((questionId: string) => {
    setQueue(prev => prev.map(card => {
      if (card.questionId !== questionId) return card
      return {
        ...card,
        correctStreak: 0,
        interval: 1,
        nextReview: Date.now() + 1000 * 60 * 15, // 15 min from now
      }
    }))
  }, [setQueue])

  return {
    queue,
    addToReview,
    getDueCards,
    markReviewCorrect,
    markReviewWrong,
    totalInQueue: queue.length,
  }
}
