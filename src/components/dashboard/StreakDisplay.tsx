import { motion } from 'framer-motion'
import { useStreak } from '../../hooks/useStreak'
import { cn } from '../../utils/cn'

export function StreakDisplay() {
  const { current, longest } = useStreak()

  if (current === 0 && longest === 0) return null

  return (
    <div className="flex items-center gap-4 bg-surface-raised border border-border-default rounded-2xl p-4 shadow-card">
      {/* Fire Icon */}
      <div className="relative">
        <motion.span
          className="text-4xl block"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🔥
        </motion.span>
      </div>

      <div className="flex-1">
        <p className="font-display text-2xl font-extrabold text-brand-orange m-0">
          {current} day{current !== 1 ? 's' : ''}
        </p>
        <p className="text-xs text-text-muted m-0">
          Current streak {longest > current ? `• Best: ${longest} days` : ''}
        </p>
      </div>

      {/* Streak Calendar Mini (last 7 days visual) */}
      <div className="flex gap-1">
        {Array.from({ length: 7 }, (_, i) => {
          const dayIndex = 6 - i
          const isActive = dayIndex < current

          return (
            <div
              key={i}
              className={cn(
                'w-3 h-3 rounded-sm transition-colors',
                isActive ? 'bg-brand-orange' : 'bg-surface-sunken',
              )}
            />
          )
        })}
      </div>
    </div>
  )
}
