import { useState } from 'react'
import { motion } from 'framer-motion'
import { GripVertical, ArrowUpDown, CheckCircle2, XCircle } from 'lucide-react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '../../utils/cn'
import { useSound } from '../../hooks/useSound'
import { useProgress } from '../../hooks/useProgress'
import { XP_VALUES } from '../../utils/constants'
import type { CodeSorterGame } from '../../data/types'

interface SortableLineProps {
  id: string
  code: string
  disabled: boolean
  status?: 'correct' | 'wrong' | null
}

function SortableLine({ id, code, disabled, status }: SortableLineProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 font-mono text-sm transition-colors',
        isDragging && 'z-10 shadow-lg',
        !disabled && 'cursor-grab active:cursor-grabbing',
        disabled && 'cursor-default',
        status === 'correct' && 'bg-brand-green/10 border-brand-green/30',
        status === 'wrong' && 'bg-brand-red/10 border-brand-red/30',
        !status && 'bg-surface-sunken border-border-default',
      )}
    >
      {!disabled && (
        <div {...attributes} {...listeners} className="text-text-muted hover:text-text-primary">
          <GripVertical className="w-4 h-4" />
        </div>
      )}
      {status === 'correct' && <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />}
      {status === 'wrong' && <XCircle className="w-4 h-4 text-brand-red shrink-0" />}
      <span className={cn(
        'flex-1',
        status === 'correct' && 'text-brand-green',
        status === 'wrong' && 'text-brand-red',
        !status && 'text-text-secondary',
      )}>
        {code}
      </span>
    </div>
  )
}

interface CodeSorterProps {
  game: CodeSorterGame
  onComplete: () => void
}

export function CodeSorter({ game, onComplete }: CodeSorterProps) {
  const [items, setItems] = useState(() =>
    game.lines.map((line, i) => ({ id: `line-${i}`, code: line, originalIndex: i }))
  )
  const [checked, setChecked] = useState(false)
  const [lineStatuses, setLineStatuses] = useState<('correct' | 'wrong' | null)[]>(() =>
    game.lines.map(() => null)
  )
  const { play } = useSound()
  const { addXP } = useProgress()

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      play('click')
      setItems((prev) => {
        const oldIndex = prev.findIndex(item => item.id === active.id)
        const newIndex = prev.findIndex(item => item.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const checkAnswer = () => {
    const statuses = items.map((item, i) => {
      return item.originalIndex === game.correctOrder[i] ? 'correct' as const : 'wrong' as const
    })
    setLineStatuses(statuses)
    setChecked(true)

    const allCorrect = statuses.every(s => s === 'correct')
    play(allCorrect ? 'correct' : 'wrong')
    if (allCorrect) addXP(XP_VALUES.MINI_GAME_COMPLETE)
  }

  const allCorrect = checked && lineStatuses.every(s => s === 'correct')

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <ArrowUpDown className="w-5 h-5 text-brand-orange" />
        <h3 className="font-display text-lg font-bold text-text-primary m-0">Code Sorter</h3>
      </div>

      <p className="text-sm text-text-secondary mb-5">{game.description}</p>

      {/* Sortable Lines */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {items.map((item, index) => (
              <SortableLine
                key={item.id}
                id={item.id}
                code={item.code}
                disabled={checked}
                status={lineStatuses[index]}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Check / Result */}
      <div className="mt-5">
        {!checked ? (
          <button
            onClick={checkAnswer}
            className="w-full py-3 rounded-xl bg-brand-orange text-surface-base font-display font-bold text-sm shadow-[0_4px_0_var(--color-brand-orange-dark)] hover:brightness-110 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer border-none"
          >
            Check Order
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'p-4 rounded-xl border text-center',
              allCorrect ? 'bg-brand-green/5 border-brand-green/20' : 'bg-brand-red/5 border-brand-red/20',
            )}
          >
            <span className="text-2xl block mb-1">{allCorrect ? '🎉' : '🔄'}</span>
            <p className={cn(
              'font-display font-bold text-sm m-0',
              allCorrect ? 'text-brand-green' : 'text-brand-red',
            )}>
              {allCorrect ? 'Perfect order! +30 XP' : 'Not quite  - some lines are out of place'}
            </p>
            <button
              onClick={allCorrect ? onComplete : () => { setChecked(false); setLineStatuses(game.lines.map(() => null)) }}
              className="mt-3 text-xs font-bold text-brand-blue hover:underline cursor-pointer bg-transparent border-none"
            >
              {allCorrect ? 'Continue →' : 'Try again'}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
