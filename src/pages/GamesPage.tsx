import { useState } from 'react'
import { useParams, Navigate, useNavigate } from 'react-router-dom'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { CodeSorter } from '../components/games/CodeSorter'
import { BugHunter } from '../components/games/BugHunter'
import { ConceptMatch } from '../components/games/ConceptMatch'
import { OutputPredictor } from '../components/games/OutputPredictor'
import { useProgress } from '../hooks/useProgress'
import { chapters } from '../data/chapters'
import { getGamesByChapter } from '../data/games'
import { Button } from '../components/ui/Button'
import { ArrowLeft, Gamepad2 } from 'lucide-react'
import type { MiniGame } from '../data/types'

export function GamesPage() {
  const { id } = useParams<{ id: string }>()
  const { state } = useProgress()
  const navigate = useNavigate()
  const [currentGameIndex, setCurrentGameIndex] = useState(0)

  const chapter = chapters.find(c => c.id === id)
  if (!chapter) return <Navigate to="/" replace />

  const progress = state.chapters[chapter.id]
  if (!progress) return <Navigate to="/" replace />

  const games = getGamesByChapter(chapter.id)
  if (games.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-text-muted">No mini-games available for this chapter yet.</p>
        <Button variant="ghost" onClick={() => navigate('/')} className="mt-4">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Button>
      </div>
    )
  }

  const currentGame = games[currentGameIndex]

  const handleComplete = () => {
    if (currentGameIndex < games.length - 1) {
      setCurrentGameIndex(i => i + 1)
    } else {
      navigate('/')
    }
  }

  return (
    <>
      <Breadcrumbs />
      <div className="py-6">
        <div className="flex items-center gap-2 mb-6">
          <Gamepad2 className="w-5 h-5 text-brand-orange" />
          <span className="text-xs font-bold font-display text-text-muted uppercase tracking-wider">
            {chapter.title}  - Game {currentGameIndex + 1}/{games.length}
          </span>
        </div>

        <GameRenderer game={currentGame} onComplete={handleComplete} />
      </div>
    </>
  )
}

function GameRenderer({ game, onComplete }: { game: MiniGame; onComplete: () => void }) {
  switch (game.type) {
    case 'code-sorter':
      return <CodeSorter game={game} onComplete={onComplete} />
    case 'bug-hunter':
      return <BugHunter game={game} onComplete={onComplete} />
    case 'concept-match':
      return <ConceptMatch game={game} onComplete={onComplete} />
    case 'output-predictor':
      return <OutputPredictor game={game} onComplete={onComplete} />
    default:
      return null
  }
}
