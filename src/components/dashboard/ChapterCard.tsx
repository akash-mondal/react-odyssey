import { Link } from 'react-router-dom'
import { CheckCircle2, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { CHAPTER_COLORS } from '../../utils/constants'
import type { Chapter, ChapterProgress } from '../../data/types'

interface ChapterCardProps {
  chapter: Chapter
  progress?: ChapterProgress
  isFirst?: boolean
}

export function ChapterCard({ chapter, progress, isFirst }: ChapterCardProps) {
  const isComplete = progress?.status === 'completed'
  const isReading = progress?.status === 'reading'
  const colors = CHAPTER_COLORS[chapter.id]

  const sectionsDone = progress?.sectionsCompleted.length ?? 0
  const totalSections = chapter.sections.length
  const readPct = totalSections > 0 ? (sectionsDone / totalSections) * 100 : 0

  return (
    <Link
      to={`/chapter/${chapter.id}`}
      className={cn(
        'flex items-center gap-4 py-3.5 px-4 rounded-2xl transition-all duration-150 no-underline group',
        'hover:bg-surface-raised active:scale-[0.995]',
        isFirst && !isComplete && !isReading && 'bg-surface-raised shadow-card border border-border-default',
        isReading && 'bg-surface-raised shadow-card border border-brand-blue/20',
        isComplete && 'opacity-70 hover:opacity-100',
      )}
    >
      {/* Chapter badge  - solid flat color, no gradient */}
      <div className={cn(
        'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105',
        isComplete ? 'bg-brand-green' : colors?.bg,
      )}>
        {isComplete ? (
          <CheckCircle2 className="w-6 h-6 text-text-inverse" />
        ) : (
          <span className={cn('font-display text-xl font-extrabold', colors?.text)}>{chapter.number}</span>
        )}
      </div>

      {/* Chapter info */}
      <div className="flex-1 min-w-0">
        <h3 className={cn(
          'font-display text-[15px] font-bold m-0 leading-snug',
          isComplete ? 'text-text-muted line-through decoration-1' : 'text-text-primary',
        )}>
          {chapter.title}
        </h3>
        <p className="text-xs text-text-muted mt-0.5 m-0">{chapter.subtitle}</p>

        {/* Reading progress  - inline, no card */}
        {isReading && readPct > 0 && (
          <div className="mt-1.5 flex items-center gap-2 max-w-[200px]">
            <div className="flex-1 h-1 rounded-full bg-surface-sunken overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-brand-blue"
                initial={{ width: 0 }}
                animate={{ width: `${readPct}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <span className="text-[10px] font-bold text-brand-blue">{sectionsDone}/{totalSections}</span>
          </div>
        )}

        {isComplete && progress?.bestScore !== undefined && (
          <p className="text-[11px] text-brand-green mt-0.5 m-0 font-semibold">
            Best: {progress.bestScore}/20
          </p>
        )}
      </div>

      {/* Action hint  - subtle, not a card */}
      {!isComplete && (
        <Play className={cn(
          'w-4 h-4 shrink-0 transition-colors',
          isFirst ? 'text-brand-green' : 'text-text-muted group-hover:text-brand-green',
        )} />
      )}

      {/* First chapter highlight */}
      {isFirst && !isComplete && !isReading && (
        <span className="text-[10px] font-bold font-display text-brand-green uppercase tracking-wider shrink-0">
          Start here
        </span>
      )}
    </Link>
  )
}
