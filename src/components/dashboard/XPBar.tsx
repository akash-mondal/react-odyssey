import { motion } from 'framer-motion'
import { useXP } from '../../hooks/useXP'

export function XPBar() {
  const { xp, currentLevel, nextLevel, levelProgress } = useXP()

  return (
    <div className="bg-surface-raised border border-border-default rounded-2xl p-4 shadow-card">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{currentLevel.emoji}</span>
          <div>
            <p className="font-display text-sm font-bold text-text-primary m-0">{currentLevel.label}</p>
            <p className="text-[11px] text-text-muted m-0">{xp} XP total</p>
          </div>
        </div>
        {nextLevel && (
          <div className="text-right">
            <p className="text-[11px] text-text-muted m-0">Next: {nextLevel.label} {nextLevel.emoji}</p>
            <p className="text-[11px] text-brand-gold font-bold m-0">{nextLevel.min - xp} XP to go</p>
          </div>
        )}
      </div>

      {/* XP Progress Bar */}
      <div className="h-3 rounded-full bg-surface-sunken overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-gold to-brand-orange"
          initial={{ width: 0 }}
          animate={{ width: `${levelProgress}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
