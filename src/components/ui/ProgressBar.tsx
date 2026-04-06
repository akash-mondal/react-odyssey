import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface ProgressBarProps {
  value: number
  max?: number
  className?: string
  colorClass?: string
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function ProgressBar({
  value,
  max = 100,
  className,
  colorClass = 'from-brand-green to-brand-green-light',
  showLabel = false,
  size = 'md',
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn(
        'flex-1 rounded-full bg-surface-sunken overflow-hidden',
        size === 'sm' && 'h-1.5',
        size === 'md' && 'h-2.5',
        size === 'lg' && 'h-4',
      )}>
        <motion.div
          className={cn('h-full rounded-full bg-gradient-to-r', colorClass)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-bold font-display text-text-secondary min-w-[3ch] text-right">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  )
}
