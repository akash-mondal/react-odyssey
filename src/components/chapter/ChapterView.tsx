import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, CheckCircle2, X } from 'lucide-react'
import { SlideRenderer, isInteractiveBlock } from './SlideRenderer'
import { useProgress } from '../../hooks/useProgress'
import { useSound } from '../../hooks/useSound'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'
import { CHAPTER_COLORS } from '../../utils/constants'
import type { Chapter, ChapterProgress, ContentBlock } from '../../data/types'

interface Slide {
  sectionId: string
  sectionTitle: string
  sectionIndex: number
  blockIndex: number
  block: ContentBlock
  isFirstInSection: boolean
}

interface ChapterViewProps {
  chapter: Chapter
  progress: ChapterProgress
}

export function ChapterView({ chapter, progress }: ChapterViewProps) {
  const { markSectionRead, saveScrollPosition } = useProgress()
  const { play } = useSound()
  const navigate = useNavigate()
  const colors = CHAPTER_COLORS[chapter.id]

  const slides = useMemo<Slide[]>(() => {
    const result: Slide[] = []
    chapter.sections.forEach((section, sIdx) => {
      section.content.forEach((block, bIdx) => {
        result.push({
          sectionId: section.id,
          sectionTitle: section.title,
          sectionIndex: sIdx,
          blockIndex: bIdx,
          block,
          isFirstInSection: bIdx === 0,
        })
      })
    })
    return result
  }, [chapter])

  const initialSlide = useMemo(() => {
    if (progress.currentSectionId) {
      const idx = slides.findIndex(s => s.sectionId === progress.currentSectionId)
      if (idx >= 0) return idx
    }
    return 0
  }, [])

  const [currentSlide, setCurrentSlide] = useState(initialSlide)
  const [direction, setDirection] = useState(0)
  const [interactiveCompleted, setInteractiveCompleted] = useState(false)

  const slide = slides[currentSlide]
  const isLastSlide = currentSlide === slides.length - 1
  const needsInteraction = slide ? isInteractiveBlock(slide.block) : false
  const canContinue = !needsInteraction || interactiveCompleted
  const totalSlides = slides.length
  const progressPct = ((currentSlide + 1) / totalSlides) * 100

  // Reset interactive state on slide change + mark read
  useEffect(() => {
    setInteractiveCompleted(false)
    if (slide) {
      markSectionRead(chapter.id, slide.sectionId)
      saveScrollPosition(chapter.id, slide.sectionId, 0)
    }
  }, [currentSlide])

  useEffect(() => {
    const handleUnload = () => {
      if (slide) saveScrollPosition(chapter.id, slide.sectionId, 0)
    }
    window.addEventListener('beforeunload', handleUnload)
    return () => window.removeEventListener('beforeunload', handleUnload)
  }, [slide, chapter.id])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [currentSlide])

  const goNext = () => {
    if (isLastSlide || !canContinue) return
    play('click')
    setDirection(1)
    setCurrentSlide(prev => prev + 1)
    window.scrollTo({ top: 0 })
  }

  const goPrev = () => {
    if (currentSlide === 0) return
    play('click')
    setDirection(-1)
    setCurrentSlide(prev => prev - 1)
    window.scrollTo({ top: 0 })
  }

  const goToQuiz = () => {
    play('complete')
    navigate(`/quiz/${chapter.id}`)
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  }

  return (
    <div className="py-2">
      {/* Compact top bar  - progress only */}
      <div className="flex items-center gap-3 mb-1">
        <button
          onClick={() => navigate('/')}
          aria-label="Close chapter"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 h-2.5 rounded-full bg-surface-sunken overflow-hidden">
          <motion.div
            className={cn('h-full rounded-full', colors?.bg)}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <span className="text-xs text-text-muted font-display font-bold shrink-0 tabular-nums w-10 text-right">
          {currentSlide + 1}/{totalSlides}
        </span>
      </div>

      {/* Slide content  - flows naturally, not pinned */}
      <div className="mt-6">
        <AnimatePresence mode="wait" custom={direction}>
          {slide && (
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Section heading on first block of each section */}
              {slide.isFirstInSection && (
                <p className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4 m-0">
                  {slide.sectionTitle}
                </p>
              )}

              <SlideRenderer
                block={slide.block}
                onInteractiveComplete={() => setInteractiveCompleted(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Continue button  - right after content, not page bottom */}
      <div className="mt-8 mb-4">
        {isLastSlide ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-brand-green">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-display font-bold text-sm">Chapter complete!</span>
            </div>
            <Button size="lg" onClick={goToQuiz} className="w-full">
              Start Quiz <ArrowRight className="w-4 h-4" />
            </Button>
            <button
              onClick={() => navigate('/')}
              className="w-full text-center text-xs text-text-muted hover:text-text-primary transition-colors py-2 bg-transparent border-none cursor-pointer"
            >
              Back to dashboard
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {currentSlide > 0 && (
              <button
                onClick={goPrev}
                aria-label="Previous"
                className="w-12 h-12 rounded-xl flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-surface-sunken transition-colors shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <Button onClick={goNext} className="flex-1" size="lg" disabled={!canContinue}>
              {needsInteraction && !interactiveCompleted
                ? 'Step through the code first'
                : <>Continue <ArrowRight className="w-4 h-4" /></>
              }
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
