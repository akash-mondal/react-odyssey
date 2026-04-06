import { Lightbulb, AlertTriangle, Sparkles } from 'lucide-react'
import { cn } from '../../utils/cn'

interface KeyTakeawayProps {
  variant: 'takeaway' | 'warning' | 'tip'
  text: string
}

const config = {
  takeaway: {
    icon: Lightbulb,
    bg: 'bg-brand-green/6',
    border: 'border-brand-green/15',
    iconColor: 'text-brand-green',
    label: 'Key Takeaway',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-brand-orange/6',
    border: 'border-brand-orange/15',
    iconColor: 'text-brand-orange',
    label: 'Watch Out',
  },
  tip: {
    icon: Sparkles,
    bg: 'bg-brand-blue/6',
    border: 'border-brand-blue/15',
    iconColor: 'text-brand-blue',
    label: 'Interview Tip',
  },
}

export function KeyTakeaway({ variant, text }: KeyTakeawayProps) {
  const { icon: Icon, bg, border, iconColor, label } = config[variant]

  return (
    <div className={cn('rounded-xl border p-4', bg, border)}>
      <div className="flex items-start gap-3">
        <Icon className={cn('w-4 h-4 shrink-0 mt-0.5', iconColor)} />
        <div>
          <p className={cn('text-[11px] font-bold font-display uppercase tracking-wider mb-1 m-0', iconColor)}>
            {label}
          </p>
          <p className="text-sm text-text-secondary leading-relaxed m-0 font-body">{text}</p>
        </div>
      </div>
    </div>
  )
}
