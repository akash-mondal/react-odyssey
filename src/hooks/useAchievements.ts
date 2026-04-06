import { useCallback, useEffect, useRef } from 'react'
import { useProgress } from './useProgress'
import { ACHIEVEMENT_DEFS } from '../data/achievements'
import { QUIZ_SIZE, TOTAL_CHAPTERS } from '../utils/constants'
import type { AppState } from '../data/types'

function checkAchievements(state: AppState): string[] {
  const earned: string[] = []
  const chapters = state.chapters

  // Chapter completion badges
  if (chapters.ch1?.status === 'completed') earned.push('first-steps')
  if (chapters.ch3?.status === 'completed') earned.push('hook-master')
  if (chapters.ch5?.status === 'completed') earned.push('state-wizard')
  if (chapters.ch7?.status === 'completed') earned.push('under-the-hood')

  // All chapters
  const completedCount = Object.values(chapters).filter(c => c.status === 'completed').length
  if (completedCount >= TOTAL_CHAPTERS) earned.push('react-master')
  if (completedCount >= 4) earned.push('half-way')

  // Perfect score
  const hasPerfect = Object.values(chapters).some(c =>
    c.quizAttempts.some(a => a.score === QUIZ_SIZE)
  )
  if (hasPerfect) earned.push('perfect-score')

  // Speed demon (under 2 min)
  const hasSpeed = Object.values(chapters).some(c =>
    c.quizAttempts.some(a => a.passed && a.durationMs < 120000)
  )
  if (hasSpeed) earned.push('speed-demon')

  // Comeback kid
  const hasComeback = Object.values(chapters).some(c => {
    const hasFailed = c.quizAttempts.some(a => !a.passed)
    const hasPassed = c.quizAttempts.some(a => a.passed)
    return hasFailed && hasPassed
  })
  if (hasComeback) earned.push('comeback-kid')

  // Streak badges
  if (state.streak.current >= 7 || state.streak.longest >= 7) earned.push('on-fire')
  if (state.streak.current >= 14 || state.streak.longest >= 14) earned.push('dedicated')

  return earned
}

export function useAchievements() {
  const { state, setState } = useProgress()
  const newlyUnlocked = useRef<string[]>([])

  useEffect(() => {
    const earned = checkAchievements(state)
    const currentKeys = new Set(Object.keys(state.achievements))
    const newOnes = earned.filter(id => !currentKeys.has(id))

    if (newOnes.length > 0) {
      newlyUnlocked.current = newOnes
      setState(prev => {
        const updatedAchievements = { ...prev.achievements }
        for (const id of newOnes) {
          const def = ACHIEVEMENT_DEFS.find(d => d.id === id)
          if (def) {
            updatedAchievements[id] = {
              id: def.id,
              title: def.title,
              description: def.description,
              icon: def.icon,
              unlockedAt: Date.now(),
            }
          }
        }
        return { ...prev, achievements: updatedAchievements }
      })
    }
  }, [state.chapters, state.streak])

  const getNewlyUnlocked = useCallback(() => {
    const result = [...newlyUnlocked.current]
    newlyUnlocked.current = []
    return result.map(id => ACHIEVEMENT_DEFS.find(d => d.id === id)).filter(Boolean)
  }, [])

  return {
    achievements: state.achievements,
    allDefs: ACHIEVEMENT_DEFS,
    getNewlyUnlocked,
  }
}
