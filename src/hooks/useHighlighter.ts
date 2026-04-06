import { useEffect, useState } from 'react'
import { createHighlighter, type Highlighter } from 'shiki'

let instance: Promise<Highlighter> | null = null

function getSharedHighlighter() {
  if (!instance) {
    instance = createHighlighter({
      themes: ['vitesse-dark'],
      langs: ['tsx', 'typescript', 'javascript', 'jsx', 'html', 'css', 'json', 'bash'],
    })
  }
  return instance
}

/** Shared Shiki highlighter singleton  - avoids loading grammars multiple times */
export function useHighlighter() {
  const [highlighter, setHighlighter] = useState<Highlighter | null>(null)

  useEffect(() => {
    let cancelled = false
    getSharedHighlighter().then(h => {
      if (!cancelled) setHighlighter(h)
    })
    return () => { cancelled = true }
  }, [])

  return highlighter
}
