import { useParams, Navigate } from 'react-router-dom'
import { ChapterView } from '../components/chapter/ChapterView'
import { useProgress } from '../hooks/useProgress'
import { chapters } from '../data/chapters'

export function ChapterPage() {
  const { id } = useParams<{ id: string }>()
  const { state } = useProgress()

  const chapter = chapters.find(c => c.id === id)
  if (!chapter) return <Navigate to="/" replace />

  const progress = state.chapters[chapter.id]
  if (!progress) return <Navigate to="/" replace />

  return <ChapterView chapter={chapter} progress={progress} />
}
