import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import { useHighlighter } from '../../hooks/useHighlighter'
import { cn } from '../../utils/cn'
import { useSound } from '../../hooks/useSound'
import type { CodeStep } from '../../data/types'

interface AnimatedCodeProps {
  code: string
  language: string
  steps: CodeStep[]
  caption?: string
  onComplete?: () => void
}

export function AnimatedCode({ code, language, steps, caption, onComplete }: AnimatedCodeProps) {
  const [currentStep, setCurrentStep] = useState(-1)
  const [, setVisitedSteps] = useState<Set<number>>(new Set())
  const [tokens, setTokens] = useState<string[]>([])
  const { play } = useSound()
  const highlighter = useHighlighter()

  const lines = code.trim().split('\n')

  useEffect(() => {
    if (!highlighter) return
    const htmlLines = lines.map((line) => {
      const result = highlighter.codeToHtml(line || ' ', {
        lang: language as any,
        theme: 'vitesse-dark',
      })
      const match = result.match(/<code[^>]*>([\s\S]*?)<\/code>/)
      return match ? match[1] : line
    })
    setTokens(htmlLines)
  }, [code, language, highlighter])

  const step = currentStep >= 0 && currentStep < steps.length ? steps[currentStep] : null
  const activeLines = step?.lines ?? []

  const markVisited = (step: number) => {
    setVisitedSteps(prev => {
      const next = new Set(prev)
      next.add(step)
      if (next.size === steps.length) onComplete?.()
      return next
    })
  }

  const next = () => {
    play('click')
    const nextStep = Math.min(currentStep + 1, steps.length - 1)
    setCurrentStep(nextStep)
    markVisited(nextStep)
  }
  const prev = () => { play('click'); setCurrentStep(prev => Math.max(prev - 1, -1)) }
  const showAll = () => {
    play('click')
    setCurrentStep(-1)
    // Mark all as visited
    const all = new Set(steps.map((_, i) => i))
    setVisitedSteps(all)
    onComplete?.()
  }

  return (
    <div className="rounded-xl overflow-hidden border border-border-default">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a2e] border-b border-border-default/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-gold/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green/60" />
          </div>
          <span className="text-[10px] text-brand-purple font-mono ml-2">interactive</span>
        </div>
        <div className="text-[10px] text-text-muted" aria-live="polite">
          {currentStep >= 0 ? `Step ${currentStep + 1}/${steps.length}` : 'All code'}
        </div>
      </div>

      <div className="bg-[#121220] p-4 overflow-x-auto">
        <div className="font-mono text-[13px] leading-relaxed">
          {lines.map((line, i) => {
            const lineNum = i + 1
            const isActive = currentStep === -1 || activeLines.includes(lineNum)
            const isDimmed = currentStep >= 0 && !isActive

            return (
              <div
                key={i}
                className={cn(
                  'flex items-start px-1 -mx-1 rounded transition-opacity duration-300',
                  isDimmed && 'opacity-25',
                  isActive && currentStep >= 0 && 'bg-brand-blue/10 border-l-2 border-brand-blue pl-2',
                )}
              >
                <span className={cn(
                  'select-none w-8 text-right mr-4 shrink-0 text-[11px] leading-relaxed',
                  isDimmed ? 'text-text-muted/30' : 'text-text-muted/60',
                )}>
                  {lineNum}
                </span>
                {tokens[i] ? (
                  <span className="flex-1" dangerouslySetInnerHTML={{ __html: tokens[i] }} />
                ) : (
                  <span className="flex-1">{line || '\u00A0'}</span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step && (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="px-4 py-3 bg-brand-blue/5 border-t border-brand-blue/20"
            role="status"
          >
            <p className="text-xs text-brand-blue font-semibold m-0 font-body">
              {step.annotation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1a1a2e] border-t border-border-default/50">
        <button
          onClick={prev}
          disabled={currentStep <= -1}
          aria-label="Previous step"
          className="flex items-center gap-1 text-[11px] text-text-muted hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors py-1 px-2"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Prev
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" role="tablist" aria-label="Code walkthrough steps">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => { play('click'); setCurrentStep(i); markVisited(i) }}
                aria-label={`Step ${i + 1}`}
                aria-selected={i === currentStep}
                role="tab"
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-all',
                  i === currentStep ? 'bg-brand-blue scale-125' : 'bg-text-muted/30 hover:bg-text-muted/60',
                )}
              />
            ))}
          </div>
          <button
            onClick={showAll}
            aria-label="Show all code"
            className="flex items-center gap-1 text-[10px] text-text-muted hover:text-brand-purple transition-colors py-1 px-2"
          >
            <Eye className="w-3 h-3" /> Show All
          </button>
        </div>

        <button
          onClick={next}
          disabled={currentStep >= steps.length - 1}
          aria-label="Next step"
          className="flex items-center gap-1 text-[11px] text-text-muted hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors py-1 px-2"
        >
          Next <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {caption && (
        <div className="px-4 py-2 bg-[#121220] border-t border-border-default/30">
          <p className="text-[11px] text-text-muted italic m-0">{caption}</p>
        </div>
      )}
    </div>
  )
}
