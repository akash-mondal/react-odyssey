import { motion } from 'framer-motion'
import { Trophy, Zap, BookOpen, Target } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import { LEVEL_THRESHOLDS, TOTAL_CHAPTERS } from '../../utils/constants'
import { cn } from '../../utils/cn'

export function StatsPanel() {
  const { state } = useProgress()

  const completedCount = Object.values(state.chapters).filter(c => c.status === 'completed').length
  const totalQuizzes = Object.values(state.chapters).reduce((acc, c) => acc + c.quizAttempts.length, 0)
  const currentLevel = [...LEVEL_THRESHOLDS].reverse().find(l => state.xp >= l.min) ?? LEVEL_THRESHOLDS[0]

  const stats = [
    {
      icon: Zap,
      label: 'Total XP',
      value: state.xp.toString(),
      accent: 'text-brand-gold',
      bg: 'bg-brand-gold/10',
    },
    {
      icon: BookOpen,
      label: 'Chapters',
      value: `${completedCount}/${TOTAL_CHAPTERS}`,
      accent: 'text-brand-green',
      bg: 'bg-brand-green/10',
    },
    {
      icon: Target,
      label: 'Quizzes Taken',
      value: totalQuizzes.toString(),
      accent: 'text-brand-blue',
      bg: 'bg-brand-blue/10',
    },
    {
      icon: Trophy,
      label: 'Level',
      value: currentLevel.label,
      accent: 'text-brand-purple',
      bg: 'bg-brand-purple/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="bg-surface-raised border border-border-default rounded-2xl p-4 shadow-card"
        >
          <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-2', stat.bg)}>
            <stat.icon className={cn('w-4.5 h-4.5', stat.accent)} />
          </div>
          <p className={cn('font-display text-xl font-extrabold m-0', stat.accent)}>{stat.value}</p>
          <p className="text-[11px] text-text-muted uppercase tracking-wider font-semibold mt-0.5 m-0">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  )
}
