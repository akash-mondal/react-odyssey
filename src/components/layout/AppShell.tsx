import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { QuickNav } from './QuickNav'
import { useStreak } from '../../hooks/useStreak'

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickNavOpen, setQuickNavOpen] = useState(false)
  const { recordActivity } = useStreak()
  const location = useLocation()

  // Record streak on app load
  useEffect(() => {
    recordActivity()
  }, [])

  // Keyboard shortcut for quick nav
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setQuickNavOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div className="flex min-h-dvh">
      <a href="#main-content" className="skip-to-content">Skip to content</a>

      {/* Sidebar  - desktop always visible, mobile overlay */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          onMenuClick={() => setSidebarOpen(true)}
          onQuickNavClick={() => setQuickNavOpen(true)}
        />
        <main id="main-content" className="flex-1 px-4 pb-8 md:px-8 lg:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="max-w-4xl mx-auto w-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Quick Nav Overlay */}
      <AnimatePresence>
        {quickNavOpen && <QuickNav onClose={() => setQuickNavOpen(false)} />}
      </AnimatePresence>
    </div>
  )
}
