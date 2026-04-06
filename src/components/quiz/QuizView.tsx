import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ArrowLeft, RotateCcw, ArrowRight } from 'lucide-react'
import { Flashcard } from './Flashcard'
import { Button } from '../ui/Button'
import { useProgress } from '../../hooks/useProgress'
import { useSound } from '../../hooks/useSound'
import { useSpacedRepetition } from '../../hooks/useSpacedRepetition'
import { shuffle, pickRandom } from '../../utils/shuffle'
import { QUIZ_SIZE, PASS_THRESHOLD, ENCOURAGEMENTS, CHAPTER_COLORS } from '../../utils/constants'
import { getQuestionsByChapter } from '../../data/questions'
import { cn } from '../../utils/cn'
import type { Chapter, FlashcardQuestion, QuizAttempt } from '../../data/types'

interface QuizViewProps {
  chapter: Chapter
  onRetry?: () => void
}

export function QuizView({ chapter, onRetry }: QuizViewProps) {
  const navigate = useNavigate()
  const { completeQuiz, state } = useProgress()
  const { play } = useSound()
  const { addToReview } = useSpacedRepetition()
  const colors = CHAPTER_COLORS[chapter.id]

  const allQuestions = getQuestionsByChapter(chapter.id)

  const [shuffledQuestions] = useState<{ question: FlashcardQuestion; shuffledOptions: string[]; correctShuffledIndex: number }[]>(() => {
    const picked = pickRandom(allQuestions, QUIZ_SIZE)
    return picked.map(q => {
      const indexed = q.options.map((opt, i) => ({ opt, originalIndex: i }))
      const shuffled = shuffle(indexed)
      return {
        question: q,
        shuffledOptions: shuffled.map(s => s.opt),
        correctShuffledIndex: shuffled.findIndex(s => s.originalIndex === q.correctIndex),
      }
    })
  })

  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [wrongIds, setWrongIds] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const [startedAt] = useState(Date.now())

  const current = shuffledQuestions[currentIndex]

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(s => s + 1)
    } else {
      setWrongIds(prev => [...prev, current.question.id])
      addToReview(current.question.id, chapter.id)
    }

    if (currentIndex < shuffledQuestions.length - 1) {
      setTimeout(() => setCurrentIndex(i => i + 1), 200)
    } else {
      // Quiz finished
      setTimeout(() => {
        const finalScore = isCorrect ? score + 1 : score
        const passed = finalScore >= PASS_THRESHOLD

        const attempt: QuizAttempt = {
          timestamp: Date.now(),
          score: finalScore,
          total: QUIZ_SIZE,
          passed,
          questionIds: shuffledQuestions.map(q => q.question.id),
          wrongIds: isCorrect ? wrongIds : [...wrongIds, current.question.id],
          durationMs: Date.now() - startedAt,
        }

        completeQuiz(chapter.id, attempt)
        setFinished(true)

        if (passed) {
          play('levelup')
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#58CC02', '#1CB0F6', '#CE82FF', '#FFC800', '#FF9600'],
          })
        } else {
          play('wrong')
        }
      }, 300)
    }
  }, [currentIndex, shuffledQuestions, score, wrongIds, current, completeQuiz, chapter.id, play, startedAt])

  const finalScore = finished ? score : 0
  const passed = finalScore >= PASS_THRESHOLD

  const retry = () => {
    onRetry?.()
  }

  if (finished) {
    const message = passed
      ? ENCOURAGEMENTS.quizPass[Math.floor(Math.random() * ENCOURAGEMENTS.quizPass.length)]
      : ENCOURAGEMENTS.quizFail[Math.floor(Math.random() * ENCOURAGEMENTS.quizFail.length)]

    const nextChapterId = `ch${parseInt(chapter.id.replace('ch', '')) + 1}`
    const nextChapterUnlocked = state.chapters[nextChapterId]?.status !== 'locked'

    return (
      <div className="py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center"
        >
          <div className="bg-surface-raised border border-border-default rounded-2xl p-8 shadow-card">
            {/* Result Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
              className="text-6xl mb-4"
            >
              {passed ? '🏆' : '📚'}
            </motion.div>

            <h2 className="font-display text-2xl font-extrabold text-text-primary mb-2">
              {passed ? 'Quiz Passed!' : 'Not Quite!'}
            </h2>
            <p className="text-sm text-text-secondary mb-4">{message}</p>

            {/* Score Display */}
            <div className={cn(
              'inline-flex items-center gap-2 rounded-full px-6 py-3 mb-6',
              passed ? 'bg-brand-green/10 border border-brand-green/20' : 'bg-brand-red/10 border border-brand-red/20',
            )}>
              <span className={cn(
                'font-display text-3xl font-extrabold',
                passed ? 'text-brand-green' : 'text-brand-red',
              )}>
                {finalScore}
              </span>
              <span className="text-text-muted text-sm">/ {QUIZ_SIZE}</span>
            </div>

            <p className="text-xs text-text-muted mb-6">
              Need {PASS_THRESHOLD} to pass • Time: {Math.round((Date.now() - startedAt) / 1000)}s
            </p>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              {passed && nextChapterUnlocked && (
                <Button onClick={() => navigate(`/chapter/${nextChapterId}`)} size="lg">
                  Next Chapter <ArrowRight className="w-4 h-4" />
                </Button>
              )}
              {passed && (
                <Button variant="secondary" onClick={() => navigate(`/games/${chapter.id}`)}>
                  Play Mini-Games
                </Button>
              )}
              {!passed && (
                <Button onClick={retry} size="lg">
                  <RotateCcw className="w-4 h-4" /> Try Again
                </Button>
              )}
              <Button variant="ghost" onClick={() => navigate('/')}>
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="py-6">
      {/* Quiz Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className={cn(
            'w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br text-surface-base font-display text-sm font-bold',
            colors?.bg,
          )}>
            {chapter.number}
          </div>
          <h1 className="font-display text-xl font-bold text-text-primary m-0">{chapter.title} Quiz</h1>
        </div>

        {/* Progress Bar */}
        <div className="max-w-xs mx-auto mt-4">
          <div className="flex items-center justify-between text-xs text-text-muted mb-1.5">
            <span>Score: <strong className="text-brand-green">{score}</strong></span>
            <span>{currentIndex + 1} of {shuffledQuestions.length}</span>
          </div>
          <div className="h-2 rounded-full bg-surface-sunken overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r bg-brand-green"
              animate={{ width: `${((currentIndex) / shuffledQuestions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Flashcard */}
      <AnimatePresence mode="wait">
        {current && (
          <Flashcard
            key={currentIndex}
            question={current.question.question}
            options={current.shuffledOptions}
            correctIndex={current.correctShuffledIndex}
            onAnswer={handleAnswer}
            questionNumber={currentIndex + 1}
            total={shuffledQuestions.length}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
