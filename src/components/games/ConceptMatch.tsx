import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link2, CheckCircle2 } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useSound } from '../../hooks/useSound'
import { useProgress } from '../../hooks/useProgress'
import { shuffle } from '../../utils/shuffle'
import { XP_VALUES } from '../../utils/constants'
import type { ConceptMatchGame } from '../../data/types'

interface ConceptMatchProps {
  game: ConceptMatchGame
  onComplete: () => void
}

export function ConceptMatch({ game, onComplete }: ConceptMatchProps) {
  const { play } = useSound()
  const { addXP } = useProgress()

  const shuffledTerms = useMemo(() => shuffle(game.pairs.map((p, i) => ({ ...p, index: i }))), [game.pairs])
  const shuffledDefs = useMemo(() => shuffle(game.pairs.map((p, i) => ({ ...p, index: i }))), [game.pairs])

  const [selectedTerm, setSelectedTerm] = useState<number | null>(null)
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [wrongPair, setWrongPair] = useState<{ term: number; def: number } | null>(null)

  const handleTermClick = (index: number) => {
    if (matched.has(index)) return
    setSelectedTerm(index)
    setWrongPair(null)
  }

  const handleDefClick = (defIndex: number) => {
    if (selectedTerm === null || matched.has(defIndex)) return

    if (selectedTerm === defIndex) {
      // Correct match!
      play('correct')
      setMatched(prev => {
        const next = new Set(prev)
        next.add(defIndex)
        return next
      })
      setSelectedTerm(null)

      // Check if all matched
      if (matched.size + 1 === game.pairs.length) {
        addXP(XP_VALUES.MINI_GAME_COMPLETE)
      }
    } else {
      // Wrong match
      play('wrong')
      setWrongPair({ term: selectedTerm, def: defIndex })
      setTimeout(() => {
        setWrongPair(null)
        setSelectedTerm(null)
      }, 800)
    }
  }

  const allMatched = matched.size === game.pairs.length

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Link2 className="w-5 h-5 text-brand-blue" />
        <h3 className="font-display text-lg font-bold text-text-primary m-0">Concept Match</h3>
        <span className="text-xs font-bold text-text-muted bg-surface-sunken rounded-full px-2 py-0.5 ml-auto">
          {matched.size}/{game.pairs.length}
        </span>
      </div>

      <p className="text-sm text-text-secondary mb-5">{game.title}</p>

      {/* Two columns */}
      <div className="grid grid-cols-2 gap-3">
        {/* Terms */}
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Terms</p>
          {shuffledTerms.map((item) => {
            const isMatched = matched.has(item.index)
            const isSelected = selectedTerm === item.index
            const isWrong = wrongPair?.term === item.index

            return (
              <motion.button
                key={`term-${item.index}`}
                onClick={() => handleTermClick(item.index)}
                disabled={isMatched}
                animate={isWrong ? { x: [0, -4, 4, -4, 0] } : {}}
                transition={{ duration: 0.3 }}
                className={cn(
                  'w-full text-left px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer',
                  isMatched && 'bg-brand-green/10 border-brand-green/30 text-brand-green opacity-60',
                  isSelected && !isMatched && 'bg-brand-blue/10 border-brand-blue text-brand-blue',
                  isWrong && 'bg-brand-red/10 border-brand-red text-brand-red',
                  !isMatched && !isSelected && !isWrong && 'bg-surface-sunken border-border-default text-text-secondary hover:border-brand-blue/50',
                )}
              >
                {isMatched && <CheckCircle2 className="w-3 h-3 inline mr-1.5" />}
                {item.term}
              </motion.button>
            )
          })}
        </div>

        {/* Definitions */}
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Definitions</p>
          {shuffledDefs.map((item) => {
            const isMatched = matched.has(item.index)
            const isWrong = wrongPair?.def === item.index

            return (
              <motion.button
                key={`def-${item.index}`}
                onClick={() => handleDefClick(item.index)}
                disabled={isMatched || selectedTerm === null}
                animate={isWrong ? { x: [0, 4, -4, 4, 0] } : {}}
                transition={{ duration: 0.3 }}
                className={cn(
                  'w-full text-left px-3 py-2.5 rounded-xl border-2 text-xs transition-all cursor-pointer',
                  isMatched && 'bg-brand-green/10 border-brand-green/30 text-brand-green opacity-60',
                  isWrong && 'bg-brand-red/10 border-brand-red text-brand-red',
                  !isMatched && !isWrong && selectedTerm !== null && 'bg-surface-sunken border-border-default text-text-secondary hover:border-brand-purple/50',
                  !isMatched && !isWrong && selectedTerm === null && 'bg-surface-sunken border-border-default text-text-muted opacity-60',
                )}
              >
                {isMatched && <CheckCircle2 className="w-3 h-3 inline mr-1.5" />}
                {item.definition}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Complete */}
      {allMatched && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 text-center p-6 bg-brand-green/5 border border-brand-green/20 rounded-2xl"
        >
          <span className="text-3xl block mb-2">🎯</span>
          <p className="font-display text-lg font-bold text-brand-green m-0">All Matched! +30 XP</p>
          <button
            onClick={onComplete}
            className="mt-3 text-sm font-bold text-brand-blue hover:underline cursor-pointer bg-transparent border-none"
          >
            Continue →
          </button>
        </motion.div>
      )}
    </div>
  )
}
