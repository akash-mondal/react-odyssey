import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, BookOpen, X } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import { chapters } from '../../data/chapters'
import { cn } from '../../utils/cn'
import { CHAPTER_COLORS } from '../../utils/constants'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { state } = useProgress()
  const location = useLocation()

  const content = (
    <div className="flex flex-col h-full">
      {/* Logo  - simple text, no icon card */}
      <Link to="/" className="px-5 pt-6 pb-4 no-underline" onClick={onClose}>
        <h1 className="font-display text-lg font-bold text-text-primary leading-tight m-0">React Odyssey</h1>
        <p className="text-[11px] font-body text-text-muted uppercase tracking-widest m-0 mt-0.5">Master React</p>
      </Link>

      <div className="h-px bg-border-light mx-4 mb-2" />

      {/* Chapter List */}
      <nav aria-label="Chapters" className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
        {chapters.map((chapter) => {
          const progress = state.chapters[chapter.id]
          const isComplete = progress?.status === 'completed'
          const isActive = location.pathname === `/chapter/${chapter.id}`
          const colors = CHAPTER_COLORS[chapter.id]

          return (
            <Link
              key={chapter.id}
              to={`/chapter/${chapter.id}`}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-150 no-underline group',
                isActive && 'bg-surface-sunken',
                !isActive && 'hover:bg-surface-hover',
              )}
            >
              <div className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-display shrink-0',
                isComplete && 'bg-brand-green text-text-inverse',
                isActive && !isComplete && cn(colors?.bg, colors?.text),
                !isComplete && !isActive && 'bg-surface-sunken text-text-secondary',
              )}>
                {isComplete ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  chapter.number
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className={cn(
                  'text-sm font-semibold truncate m-0',
                  isActive ? 'text-text-primary' : 'text-text-secondary',
                  isComplete && 'text-brand-green',
                )}>
                  {chapter.title}
                </p>
              </div>

              {progress?.status === 'reading' && (
                <BookOpen className="w-3.5 h-3.5 text-brand-blue shrink-0" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Stats  - just text */}
      <div className="px-5 py-4 border-t border-border-default">
        <p className="text-xs text-text-muted m-0">
          <span className="font-bold text-brand-green">{Object.values(state.chapters).filter(c => c.status === 'completed').length}</span> of {chapters.length} chapters complete
        </p>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden md:flex flex-col w-56 bg-surface-raised border-r border-border-default shrink-0 sticky top-0 h-dvh overflow-hidden">
        {content}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed left-0 top-0 bottom-0 w-56 bg-surface-raised z-50 md:hidden flex flex-col"
            >
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="absolute top-4 right-3 w-11 h-11 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
