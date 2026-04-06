import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bug, Clock, CheckCircle2 } from 'lucide-react'
import { useHighlighter } from '../../hooks/useHighlighter'
import { cn } from '../../utils/cn'
import { useSound } from '../../hooks/useSound'
import { useProgress } from '../../hooks/useProgress'
import { XP_VALUES } from '../../utils/constants'
import type { BugHunterGame } from '../../data/types'

interface BugHunterProps {
  game: BugHunterGame
  onComplete: () => void
}

export function BugHunter({ game, onComplete }: BugHunterProps) {
  const [selectedLine, setSelectedLine] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [timer, setTimer] = useState(30)
  const [tokens, setTokens] = useState<string[]>([])
  const { play } = useSound()
  const { addXP } = useProgress()
  const highlighter = useHighlighter()

  const lines = game.code.split('\n')

  useEffect(() => {
    if (!highlighter) return
    const htmlLines = lines.map((line) => {
      const result = highlighter.codeToHtml(line || ' ', {
        lang: 'tsx',
        theme: 'vitesse-dark',
      })
      const match = result.match(/<code[^>]*>([\s\S]*?)<\/code>/)
      return match ? match[1] : line
    })
    setTokens(htmlLines)
  }, [game.code, highlighter])

  // Timer countdown
  useEffect(() => {
    if (revealed) return
    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(interval)
          setRevealed(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [revealed])

  const handleLineClick = (lineNum: number) => {
    if (revealed) return
    setSelectedLine(lineNum)
    setRevealed(true)

    const isCorrect = lineNum === game.bugLine
    play(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) addXP(XP_VALUES.MINI_GAME_COMPLETE)
  }

  const isCorrect = selectedLine === game.bugLine

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bug className="w-5 h-5 text-brand-red" />
          <h3 className="font-display text-lg font-bold text-text-primary m-0">Bug Hunter</h3>
        </div>
        {!revealed && (
          <div className={cn(
            'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold font-display',
            timer <= 10 ? 'bg-brand-red/10 text-brand-red' : 'bg-surface-sunken text-text-muted',
          )}>
            <Clock className="w-3.5 h-3.5" />
            {timer}s
          </div>
        )}
      </div>

      <p className="text-sm text-text-secondary mb-4">{game.description}</p>

      {/* Code with clickable lines */}
      <div className="rounded-xl overflow-hidden border border-border-default">
        <div className="px-4 py-2 bg-[#1a1a2e] border-b border-border-default/50 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-gold/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green/60" />
          </div>
          <span className="text-[10px] text-brand-red font-mono ml-2">find the bug!</span>
        </div>

        <div className="bg-[#121220] p-4">
          {lines.map((line, i) => {
            const lineNum = i + 1
            const isSelected = selectedLine === lineNum
            const isBug = lineNum === game.bugLine
            const showBug = revealed && isBug
            const showWrong = revealed && isSelected && !isBug

            return (
              <motion.div
                key={i}
                onClick={() => handleLineClick(lineNum)}
                whileHover={!revealed ? { backgroundColor: 'rgba(255,75,75,0.05)' } : {}}
                className={cn(
                  'flex items-start px-2 -mx-2 rounded cursor-pointer transition-all font-mono text-[13px] leading-relaxed',
                  showBug && 'bg-brand-green/10 border-l-2 border-brand-green',
                  showWrong && 'bg-brand-red/10 border-l-2 border-brand-red',
                  revealed && !isBug && !isSelected && 'opacity-40',
                  !revealed && 'hover:bg-brand-red/5',
                )}
              >
                <span className="select-none w-8 text-right mr-4 shrink-0 text-[11px] leading-relaxed text-text-muted/50">
                  {lineNum}
                </span>
                {tokens[i] ? (
                  <span className="flex-1" dangerouslySetInnerHTML={{ __html: tokens[i] }} />
                ) : (
                  <span className="flex-1">{line || '\u00A0'}</span>
                )}
                {showBug && <Bug className="w-4 h-4 text-brand-green shrink-0 ml-2 mt-0.5" />}
                {showWrong && <span className="text-brand-red ml-2">✗</span>}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Result */}
      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'mt-4 p-4 rounded-xl border',
            isCorrect ? 'bg-brand-green/5 border-brand-green/20' : 'bg-brand-red/5 border-brand-red/20',
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
            ) : (
              <Bug className="w-5 h-5 text-brand-red" />
            )}
            <span className={cn(
              'font-display font-bold text-sm',
              isCorrect ? 'text-brand-green' : 'text-brand-red',
            )}>
              {isCorrect ? 'Bug found! +30 XP' : `The bug was on line ${game.bugLine}`}
            </span>
          </div>
          <p className="text-xs text-text-secondary">{game.explanation}</p>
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
