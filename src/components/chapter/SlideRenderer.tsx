import { useState } from 'react'
import { motion } from 'framer-motion'
import { CodeBlock } from '../code/CodeBlock'
import { AnimatedCode } from '../code/AnimatedCode'
import { CodeComparison } from '../code/CodeComparison'
import { KeyTakeaway } from './KeyTakeaway'
import type { ContentBlock } from '../../data/types'

interface SlideRendererProps {
  block: ContentBlock
  onInteractiveComplete?: () => void
}

export function SlideRenderer({ block, onInteractiveComplete }: SlideRendererProps) {
  switch (block.type) {
    case 'text':
      return (
        <div>
          <MarkdownText markdown={block.markdown} />
          {block.hinglish && <HinglishBox text={block.hinglish} />}
        </div>
      )

    case 'code':
      if (block.animated && block.steps) {
        return (
          <AnimatedCode
            code={block.code}
            language={block.language}
            steps={block.steps}
            caption={block.caption}
            onComplete={onInteractiveComplete}
          />
        )
      }
      return <CodeBlock code={block.code} language={block.language} highlights={block.highlights} caption={block.caption} />

    case 'code-comparison':
      return <CodeComparison before={block.before} after={block.after} language={block.language} />

    case 'callout':
      return (
        <div>
          <KeyTakeaway variant={block.variant} text={block.text} />
          {block.hinglish && <HinglishBox text={block.hinglish} />}
        </div>
      )

    case 'list':
      return (
        <div className="text-sm text-text-secondary leading-relaxed font-body">
          {block.ordered ? (
            <ol className="list-decimal list-inside space-y-2 pl-1">
              {block.items.map((item, i) => <li key={i}>{item}</li>)}
            </ol>
          ) : (
            <ul className="list-disc list-inside space-y-2 pl-1">
              {block.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          )}
        </div>
      )

    default:
      return null
  }
}

function HinglishBox({ text }: { text: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen(prev => !prev)}
        className="flex items-center gap-2 text-xs font-bold font-display text-brand-orange hover:text-brand-orange-dark transition-colors cursor-pointer bg-transparent border-none px-0"
      >
        <span className="text-sm">💡</span>
        {open ? 'Samjha, band karo' : 'Samjhao yaar, simple mein batao'}
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-2 rounded-xl bg-brand-gold/8 border border-brand-gold/15 px-4 py-3"
        >
          <p className="text-sm text-text-primary leading-relaxed m-0 font-body whitespace-pre-line">{text}</p>
        </motion.div>
      )}
    </div>
  )
}

/** Check if a content block requires interaction before continuing */
export function isInteractiveBlock(block: ContentBlock): boolean {
  return block.type === 'code' && !!block.animated && !!block.steps && block.steps.length > 0
}

function MarkdownText({ markdown }: { markdown: string }) {
  const lines = markdown.split('\n')

  return (
    <div className="text-[15px] text-text-secondary leading-relaxed space-y-3 font-body">
      {lines.map((line, i) => {
        if (!line.trim()) return null

        if (line.startsWith('### ')) {
          return <h3 key={i} className="font-display text-lg font-bold text-text-primary mt-4 mb-2">{formatInline(line.slice(4))}</h3>
        }
        if (line.startsWith('## ')) {
          return <h2 key={i} className="font-display text-xl font-bold text-text-primary mt-4 mb-2">{formatInline(line.slice(3))}</h2>
        }

        if (/^\d+\.\s/.test(line)) {
          return <p key={i} className="ml-4">{formatInline(line)}</p>
        }

        return <p key={i}>{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = []
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    const m = match[0]
    if (m.startsWith('**')) {
      parts.push(<strong key={match.index} className="text-text-primary font-semibold">{m.slice(2, -2)}</strong>)
    } else if (m.startsWith('`')) {
      parts.push(
        <code key={match.index} className="text-xs bg-surface-sunken text-brand-purple px-1.5 py-0.5 rounded font-mono">
          {m.slice(1, -1)}
        </code>
      )
    } else if (m.startsWith('*')) {
      parts.push(<em key={match.index}>{m.slice(1, -1)}</em>)
    }
    lastIndex = match.index + m.length
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts.length > 0 ? parts : text
}
