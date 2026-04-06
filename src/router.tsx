import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { ChapterPage } from './pages/ChapterPage'
import { QuizPage } from './pages/QuizPage'
import { GamesPage } from './pages/GamesPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'chapter/:id', element: <ChapterPage /> },
      { path: 'quiz/:id', element: <QuizPage /> },
      { path: 'games/:id', element: <GamesPage /> },
    ],
  },
])
