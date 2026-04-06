import { useMemo } from 'react'
import { useProgress } from './useProgress'
import { LEVEL_THRESHOLDS } from '../utils/constants'

export function useXP() {
  const { state, addXP } = useProgress()

  const currentLevel = useMemo(() => {
    return [...LEVEL_THRESHOLDS].reverse().find(l => state.xp >= l.min) ?? LEVEL_THRESHOLDS[0]
  }, [state.xp])

  const nextLevel = useMemo(() => {
    const idx = LEVEL_THRESHOLDS.indexOf(currentLevel)
    return LEVEL_THRESHOLDS[idx + 1] ?? null
  }, [currentLevel])

  const levelProgress = useMemo(() => {
    if (!nextLevel) return 100
    return ((state.xp - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100
  }, [state.xp, currentLevel, nextLevel])

  return {
    xp: state.xp,
    currentLevel,
    nextLevel,
    levelProgress,
    addXP,
  }
}
