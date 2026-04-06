import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { useAchievements } from '../../hooks/useAchievements'
import { cn } from '../../utils/cn'

export function AchievementGrid() {
  const { achievements, allDefs } = useAchievements()

  const unlockedCount = Object.keys(achievements).length
  if (unlockedCount === 0 && allDefs.length === 0) return null

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Trophy className="w-5 h-5 text-brand-gold" />
        <h2 className="font-display text-lg font-bold text-text-primary">
          Achievements
        </h2>
        <span className="text-xs font-bold text-text-muted bg-surface-sunken rounded-full px-2 py-0.5">
          {unlockedCount}/{allDefs.length}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
        {allDefs.map((def, i) => {
          const unlocked = !!achievements[def.id]

          return (
            <motion.div
              key={def.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className={cn(
                'relative flex flex-col items-center gap-1 p-3 rounded-xl border text-center group transition-all',
                unlocked
                  ? 'bg-surface-raised border-brand-gold/20 shadow-card'
                  : 'bg-surface-sunken/50 border-border-default opacity-40 grayscale',
              )}
              title={`${def.title}: ${def.description}`}
            >
              <span className={cn(
                'text-2xl transition-transform',
                unlocked && 'group-hover:scale-110',
              )}>
                {def.icon}
              </span>
              <span className={cn(
                'text-[10px] font-bold font-display leading-tight',
                unlocked ? 'text-text-primary' : 'text-text-muted',
              )}>
                {def.title}
              </span>
              {unlocked && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-gold flex items-center justify-center">
                  <span className="text-[8px]">✓</span>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
