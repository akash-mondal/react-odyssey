import { useState, useMemo, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Lock, CheckCircle2, BookOpen, ChevronRight } from 'lucide-react'
import { chapters } from '../../data/chapters'
import { useProgress } from '../../hooks/useProgress'
import { cn } from '../../utils/cn'

interface QuickNavProps {
  onClose: () => void
}

export function QuickNav({ onClose }: QuickNavProps) {
  const [query, setQuery] = useState('')
  const { state } = useProgress()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const filteredChapters = useMemo(() => {
    const q = query.toLowerCase()
    return chapters.map(chapter => ({
      ...chapter,
      sections: chapter.sections.filter(s =>
        !q || s.title.toLowerCase().includes(q) || chapter.title.toLowerCase().includes(q)
      ),
    })).filter(ch => ch.sections.length > 0 || ch.title.toLowerCase().includes(q))
  }, [query])

  const goTo = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ duration: 0.15 }}
        role="dialog"
        aria-label="Quick navigation"
        className="relative w-full max-w-lg bg-surface-raised rounded-2xl border border-border-default shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border-default">
          <Search className="w-5 h-5 text-text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Jump to any section..."
            aria-label="Search chapters and sections"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-text-primary font-body text-sm outline-none placeholder:text-text-muted"
          />
          <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-surface-sunken text-text-muted font-mono border border-border-default">ESC</kbd>
        </div>

        {/* Results */}
        <div className="max-h-[50vh] overflow-y-auto py-2">
          {filteredChapters.map((chapter) => {
            const progress = state.chapters[chapter.id]
            const isLocked = false
            const isComplete = progress?.status === 'completed'

            return (
              <div key={chapter.id}>
                {/* Chapter Header */}
                <button
                  onClick={() => !isLocked && goTo(`/chapter/${chapter.id}`)}
                  disabled={isLocked}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2 text-left transition-colors',
                    isLocked ? 'opacity-40 cursor-not-allowed' : 'hover:bg-surface-hover cursor-pointer',
                  )}
                >
                  <div className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-display shrink-0',
                    isComplete ? 'bg-brand-green/20 text-brand-green' : isLocked ? 'bg-surface-sunken text-text-muted' : 'bg-surface-sunken text-text-secondary',
                  )}>
                    {isComplete ? <CheckCircle2 className="w-3.5 h-3.5" /> : isLocked ? <Lock className="w-3 h-3" /> : chapter.number}
                  </div>
                  <span className={cn(
                    'text-sm font-semibold',
                    isComplete ? 'text-brand-green' : 'text-text-primary',
                  )}>
                    {chapter.title}
                  </span>
                  {progress?.status === 'reading' && (
                    <BookOpen className="w-3.5 h-3.5 text-brand-blue ml-auto" />
                  )}
                </button>

                {/* Sections */}
                {!isLocked && chapter.sections.map((section) => {
                  const isRead = progress?.sectionsCompleted.includes(section.id)
                  const isCurrent = state.lastPosition?.sectionId === section.id

                  return (
                    <button
                      key={section.id}
                      onClick={() => goTo(`/chapter/${chapter.id}#${section.id}`)}
                      className="w-full flex items-center gap-2 pl-14 pr-4 py-1.5 text-left hover:bg-surface-hover transition-colors group cursor-pointer"
                    >
                      {isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse shrink-0" />
                      )}
                      <ChevronRight className="w-3 h-3 text-text-muted shrink-0" />
                      <span className={cn(
                        'text-xs',
                        isRead ? 'text-text-muted' : 'text-text-secondary',
                        'group-hover:text-text-primary transition-colors',
                      )}>
                        {section.title}
                      </span>
                      {isRead && <CheckCircle2 className="w-3 h-3 text-brand-green/50 ml-auto shrink-0" />}
                    </button>
                  )
                })}
              </div>
            )
          })}

          {filteredChapters.length === 0 && (
            <p className="text-center text-sm text-text-muted py-8">No matching sections found</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
