import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { QuizView } from '../components/quiz/QuizView'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { useProgress } from '../hooks/useProgress'
import { chapters } from '../data/chapters'

export function QuizPage() {
  const { id } = useParams<{ id: string }>()
  const { state } = useProgress()
  const [attempt, setAttempt] = useState(0)

  const chapter = chapters.find(c => c.id === id)
  if (!chapter) return <Navigate to="/" replace />

  const progress = state.chapters[chapter.id]
  if (!progress) return <Navigate to="/" replace />

  return (
    <>
      <Breadcrumbs />
      <QuizView key={attempt} chapter={chapter} onRetry={() => setAttempt(a => a + 1)} />
    </>
  )
}
