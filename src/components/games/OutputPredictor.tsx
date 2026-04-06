import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, CheckCircle2, XCircle } from 'lucide-react'
import { useHighlighter } from '../../hooks/useHighlighter'
import { cn } from '../../utils/cn'
import { useSound } from '../../hooks/useSound'
import { useProgress } from '../../hooks/useProgress'
import { XP_VALUES } from '../../utils/constants'
import type { OutputPredictorGame } from '../../data/types'

interface OutputPredictorProps {
  game: OutputPredictorGame
  onComplete: () => void
}

export function OutputPredictor({ game, onComplete }: OutputPredictorProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [html, setHtml] = useState('')
  const { play } = useSound()
  const { addXP } = useProgress()
  const highlighter = useHighlighter()

  useEffect(() => {
    if (!highlighter) return
    const result = highlighter.codeToHtml(game.code.trim(), {
      lang: 'tsx',
      theme: 'vitesse-dark',
    })
    setHtml(result)
  }, [game.code, highlighter])

  const handleSelect = (index: number) => {
    if (revealed) return
    setSelected(index)
    setRevealed(true)

    const isCorrect = index === game.correctIndex
    play(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) addXP(XP_VALUES.MINI_GAME_COMPLETE)
  }

  const isCorrect = selected === game.correctIndex

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Terminal className="w-5 h-5 text-brand-purple" />
        <h3 className="font-display text-lg font-bold text-text-primary m-0">Output Predictor</h3>
      </div>

      <p className="text-sm text-text-secondary mb-4">{game.title}</p>

      {/* Code Display */}
      <div className="rounded-xl overflow-hidden border border-border-default mb-5">
        <div className="px-4 py-2 bg-[#1a1a2e] border-b border-border-default/50 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-gold/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green/60" />
          </div>
          <span className="text-[10px] text-brand-purple font-mono ml-2">what's the output?</span>
        </div>
        <div
          className="overflow-x-auto text-[13px] leading-relaxed [&_pre]:!bg-[#121220] [&_pre]:p-4 [&_pre]:m-0"
          dangerouslySetInnerHTML={html ? { __html: html } : undefined}
        />
      </div>

      {/* Options */}
      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">What does the console log?</p>
      <div className="space-y-2">
        {game.options.map((option, i) => {
          const isThis = selected === i
          const isAnswer = i === game.correctIndex
          const showCorrect = revealed && isAnswer
          const showWrong = revealed && isThis && !isAnswer

          return (
            <motion.button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={revealed}
              whileHover={!revealed ? { scale: 1.01 } : {}}
              className={cn(
                'w-full text-left px-4 py-3 rounded-xl border-2 transition-all font-mono text-sm cursor-pointer',
                !revealed && 'bg-surface-sunken border-border-default hover:border-brand-purple text-text-secondary hover:text-text-primary',
                showCorrect && 'bg-brand-green/10 border-brand-green text-brand-green',
                showWrong && 'bg-brand-red/10 border-brand-red text-brand-red',
                revealed && !isThis && !isAnswer && 'opacity-30',
                revealed && 'cursor-default',
              )}
            >
              <div className="flex items-center gap-3">
                <code className="flex-1">{option}</code>
                {showCorrect && <CheckCircle2 className="w-4 h-4" />}
                {showWrong && <XCircle className="w-4 h-4" />}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Explanation */}
      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'mt-4 p-4 rounded-xl border',
            isCorrect ? 'bg-brand-green/5 border-brand-green/20' : 'bg-brand-red/5 border-brand-red/20',
          )}
        >
          <p className={cn(
            'font-display font-bold text-sm mb-1 m-0',
            isCorrect ? 'text-brand-green' : 'text-brand-red',
          )}>
            {isCorrect ? 'Correct! +30 XP' : 'Not quite!'}
          </p>
          <p className="text-xs text-text-secondary m-0">{game.explanation}</p>
          <button
            onClick={onComplete}
            className="mt-3 text-xs font-bold text-brand-blue hover:underline cursor-pointer bg-transparent border-none"
          >
            Continue →
          </button>
        </motion.div>
      )}
    </div>
  )
}
