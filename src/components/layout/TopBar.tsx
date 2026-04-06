import { Menu, Search, Volume2, VolumeX } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import { LEVEL_THRESHOLDS } from '../../utils/constants'

interface TopBarProps {
  onMenuClick: () => void
  onQuickNavClick: () => void
}

export function TopBar({ onMenuClick, onQuickNavClick }: TopBarProps) {
  const { state, setState } = useProgress()

  const currentLevel = [...LEVEL_THRESHOLDS].reverse().find(l => state.xp >= l.min) ?? LEVEL_THRESHOLDS[0]

  const toggleSound = () => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, soundEnabled: !prev.settings.soundEnabled },
    }))
  }

  return (
    <header className="sticky top-0 z-30 bg-surface-base border-b border-border-default">
      <div className="flex items-center gap-3 px-4 py-2.5 md:px-6">
        {/* Mobile menu  - 44px touch target */}
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* XP  - simple text */}
        {state.xp > 0 && (
          <div className="flex items-center gap-1.5" aria-label={`${state.xp} experience points, level ${currentLevel.label}`}>
            <span className="text-sm">{currentLevel.emoji}</span>
            <span className="text-xs font-bold font-display text-brand-gold">{state.xp} XP</span>
          </div>
        )}

        {/* Streak */}
        {state.streak.current > 0 && (
          <div className="flex items-center gap-1" aria-label={`${state.streak.current} day streak`}>
            <span className="text-sm">🔥</span>
            <span className="text-xs font-bold font-display text-brand-orange">{state.streak.current}</span>
          </div>
        )}

        <div className="flex-1" />

        {/* Quick Nav  - 44px touch target */}
        <button
          onClick={onQuickNavClick}
          aria-label="Quick navigation"
          className="w-11 h-11 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Sound Toggle  - 44px touch target */}
        <button
          onClick={toggleSound}
          aria-label={state.settings.soundEnabled ? 'Mute sounds' : 'Enable sounds'}
          className="w-11 h-11 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
        >
          {state.settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>
    </header>
  )
}
