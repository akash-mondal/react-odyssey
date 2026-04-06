import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import { chapters } from '../../data/chapters'

export function ResumeBanner() {
  const { state } = useProgress()
  const navigate = useNavigate()

  if (!state.lastPosition) return null

  const chapter = chapters.find(c => c.id === state.lastPosition!.chapterId)
  if (!chapter) return null

  const section = chapter.sections.find(s => s.id === state.lastPosition!.sectionId)
  const chapterProgress = state.chapters[chapter.id]
  if (!chapterProgress || chapterProgress.status === 'completed') return null

  return (
    <motion.button
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => navigate(`/chapter/${chapter.id}#${state.lastPosition!.sectionId}`)}
      className="w-full flex items-center gap-3 p-3 rounded-xl bg-brand-blue/8 border border-brand-blue/15 hover:bg-brand-blue/12 transition-colors group cursor-pointer text-left"
    >
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-brand-blue font-bold font-display uppercase tracking-wider m-0">Continue reading</p>
        <p className="text-sm text-text-primary font-semibold truncate m-0 mt-0.5">
          {chapter.title} {section ? ` - ${section.title}` : ''}
        </p>
      </div>
      <ArrowRight className="w-4 h-4 text-brand-blue shrink-0 group-hover:translate-x-0.5 transition-transform" />
    </motion.button>
  )
}
