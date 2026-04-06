import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-display font-bold rounded-xl transition-all duration-100',
          'active:translate-y-[2px] disabled:opacity-40 disabled:pointer-events-none',
          variant === 'primary' && 'bg-brand-green text-text-inverse shadow-btn-green hover:brightness-105 active:shadow-none',
          variant === 'secondary' && 'bg-surface-raised text-text-primary border-2 border-border-default hover:border-brand-blue shadow-card active:shadow-none',
          variant === 'danger' && 'bg-brand-red text-text-inverse shadow-btn-red hover:brightness-105 active:shadow-none',
          variant === 'ghost' && 'text-text-secondary hover:text-text-primary hover:bg-surface-hover',
          size === 'sm' && 'text-xs px-3 py-1.5',
          size === 'md' && 'text-sm px-5 py-2.5',
          size === 'lg' && 'text-base px-7 py-3',
          className,
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
