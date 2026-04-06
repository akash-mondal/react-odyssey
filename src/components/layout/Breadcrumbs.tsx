import { Link, useLocation, useParams } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { chapters } from '../../data/chapters'

export function Breadcrumbs() {
  const location = useLocation()
  const { id } = useParams<{ id: string }>()

  if (location.pathname === '/') return null

  const chapter = chapters.find(c => c.id === id)
  const isQuiz = location.pathname.startsWith('/quiz/')

  return (
    <nav className="flex items-center gap-1.5 text-xs text-text-muted mb-4 font-body">
      <Link to="/" className="flex items-center gap-1 hover:text-text-primary transition-colors no-underline text-text-muted">
        <Home className="w-3 h-3" />
        <span>Dashboard</span>
      </Link>

      {chapter && (
        <>
          <ChevronRight className="w-3 h-3" />
          {isQuiz ? (
            <Link
              to={`/chapter/${chapter.id}`}
              className="hover:text-text-primary transition-colors no-underline text-text-muted"
            >
              {chapter.title}
            </Link>
          ) : (
            <span className="text-text-secondary font-semibold">{chapter.title}</span>
          )}
        </>
      )}

      {isQuiz && (
        <>
          <ChevronRight className="w-3 h-3" />
          <span className="text-text-secondary font-semibold">Quiz</span>
        </>
      )}
    </nav>
  )
}
