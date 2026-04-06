import { motion } from 'framer-motion'
import { useProgress } from '../../hooks/useProgress'
import { ChapterCard } from './ChapterCard'
import { chapters } from '../../data/chapters'
import { ResumeBanner } from '../layout/ResumeBanner'
import { LEVEL_THRESHOLDS } from '../../utils/constants'

export function Dashboard() {
  const { state, overallProgress } = useProgress()

  const completedCount = Object.values(state.chapters).filter(c => c.status === 'completed').length
  const currentLevel = [...LEVEL_THRESHOLDS].reverse().find(l => state.xp >= l.min) ?? LEVEL_THRESHOLDS[0]

  return (
    <div className="py-8 space-y-10">
      {/* Resume Banner */}
      <ResumeBanner />

      {/* Hero  - left-aligned, not centered */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-3xl md:text-4xl font-extrabold text-text-primary leading-tight">
          React Odyssey
        </h1>
        <p className="text-text-secondary font-body mt-1 text-base max-w-lg">
          {overallProgress === 0
            ? 'Master every React concept through an interactive journey. Pick a chapter and start learning.'
            : `${completedCount} of ${chapters.length} chapters complete. ${currentLevel.emoji} ${currentLevel.label}  - ${state.xp} XP`
          }
        </p>

        {/* Progress bar  - only if started */}
        {overallProgress > 0 && (
          <div className="mt-4 flex items-center gap-3 max-w-sm">
            <div className="flex-1 h-2.5 rounded-full bg-surface-sunken overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-brand-green"
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <span className="text-sm font-bold font-display text-brand-green">{overallProgress}%</span>
          </div>
        )}
      </motion.div>

      {/* Chapters  - the main content, no wrapper card */}
      <div>
        <div className="space-y-2">
          {chapters.map((chapter, index) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <ChapterCard
                chapter={chapter}
                progress={state.chapters[chapter.id]}
                isFirst={index === 0 && overallProgress === 0}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
