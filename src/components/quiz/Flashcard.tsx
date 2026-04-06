import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { useSound } from '../../hooks/useSound'

interface FlashcardProps {
  question: string
  options: string[]
  correctIndex: number
  onAnswer: (isCorrect: boolean) => void
  questionNumber: number
  total: number
}

export function Flashcard({ question, options, correctIndex, onAnswer, questionNumber, total }: FlashcardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const { play } = useSound()

  const handleSelect = (index: number) => {
    if (revealed) return
    setSelectedIndex(index)
    setRevealed(true)
    const isCorrect = index === correctIndex
    play(isCorrect ? 'correct' : 'wrong')

    setTimeout(() => {
      onAnswer(isCorrect)
      setSelectedIndex(null)
      setRevealed(false)
    }, 1400)
  }

  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-xl mx-auto"
    >
      {/* Question */}
      <div className="mb-6">
        <span className="text-[11px] font-bold font-display text-text-muted uppercase tracking-wider">
          {questionNumber} of {total}
        </span>
        <p className="font-body text-lg text-text-primary font-bold leading-relaxed m-0 mt-2">
          {question}
        </p>
      </div>

      {/* Options  - no card wrapper */}
      <div className="space-y-2.5">
        {options.map((option, index) => {
          const isSelected = selectedIndex === index
          const isCorrect = index === correctIndex
          const showCorrect = revealed && isCorrect
          const showWrong = revealed && isSelected && !isCorrect

          return (
            <motion.button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={revealed}
              whileTap={!revealed ? { scale: 0.98 } : {}}
              className={cn(
                'w-full text-left px-4 py-3 rounded-xl border-2 transition-all duration-150 cursor-pointer font-body text-sm',
                // Default
                !revealed && 'bg-surface-raised border-border-default text-text-primary hover:border-brand-blue shadow-card active:translate-y-[2px] active:shadow-none',
                // Correct
                showCorrect && 'bg-brand-green/8 border-brand-green text-brand-green-dark shadow-none',
                // Wrong
                showWrong && 'bg-brand-red/8 border-brand-red text-brand-red animate-[shake_0.4s]',
                // Dimmed
                revealed && !isSelected && !isCorrect && 'opacity-30 shadow-none',
                revealed && 'cursor-default',
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn(
                  'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-display shrink-0',
                  showCorrect && 'bg-brand-green/15 text-brand-green',
                  showWrong && 'bg-brand-red/15 text-brand-red',
                  !revealed && 'bg-surface-sunken text-text-muted',
                  revealed && !isSelected && !isCorrect && 'bg-surface-sunken text-text-muted',
                )}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showCorrect && <span className="text-brand-green font-bold">✓</span>}
                {showWrong && <span className="text-brand-red font-bold">✗</span>}
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
