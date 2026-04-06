import { useCallback } from 'react'
import { useProgress } from './useProgress'

function getDateString(date: Date = new Date()): string {
  return date.toISOString().split('T')[0]
}

function getYesterdayString(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return getDateString(d)
}

export function useStreak() {
  const { state, setState } = useProgress()
  const streak = state.streak

  const recordActivity = useCallback(() => {
    const today = getDateString()
    if (streak.lastActiveDate === today) return // Already recorded today

    setState(prev => {
      const yesterday = getYesterdayString()
      const wasYesterday = prev.streak.lastActiveDate === yesterday
      const isConsecutive = wasYesterday || prev.streak.lastActiveDate === ''

      let newCurrent = isConsecutive ? prev.streak.current + 1 : 1
      // If streak broken but freeze available, keep streak
      if (!isConsecutive && prev.streak.freezeAvailable && prev.streak.current > 0) {
        newCurrent = prev.streak.current + 1
      }

      const newLongest = Math.max(prev.streak.longest, newCurrent)
      const freezeAvailable = newCurrent >= 7 ? true : (!isConsecutive ? false : prev.streak.freezeAvailable)

      return {
        ...prev,
        streak: {
          current: newCurrent,
          longest: newLongest,
          lastActiveDate: today,
          freezeAvailable,
        },
      }
    })
  }, [streak.lastActiveDate, setState])

  return {
    current: streak.current,
    longest: streak.longest,
    lastActiveDate: streak.lastActiveDate,
    freezeAvailable: streak.freezeAvailable,
    recordActivity,
  }
}
