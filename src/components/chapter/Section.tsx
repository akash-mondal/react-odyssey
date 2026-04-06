import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { CodeBlock } from '../code/CodeBlock'
import { AnimatedCode } from '../code/AnimatedCode'
import { CodeComparison } from '../code/CodeComparison'
import { KeyTakeaway } from './KeyTakeaway'
import { cn } from '../../utils/cn'
import type { Section as SectionType, ContentBlock } from '../../data/types'

interface SectionProps {
  section: SectionType
  index: number
  isRead: boolean
  chapterColors?: { bg: string; accent: string; text: string }
}

export function Section({ section, index, isRead }: SectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={cn(
          'w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-display shrink-0',
          isRead ? 'bg-brand-green/10 text-brand-green' : 'bg-surface-sunken text-text-muted',
        )}>
          {isRead ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
        </div>
        <h2 className={cn(
          'font-display text-xl font-bold m-0',
          isRead ? 'text-text-primary' : 'text-text-primary',
        )}>
          {section.title}
        </h2>
      </div>

      {/* Content Blocks */}
      <div className="space-y-6 pl-11">
        {section.content.map((block, i) => (
          <ContentBlockRenderer key={i} block={block} />
        ))}
      </div>
    </motion.section>
  )
}

function ContentBlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'text':
      return <MarkdownText markdown={block.markdown} />

    case 'code':
      if (block.animated && block.steps) {
        return <AnimatedCode code={block.code} language={block.language} steps={block.steps} caption={block.caption} />
      }
      return <CodeBlock code={block.code} language={block.language} highlights={block.highlights} caption={block.caption} />

    case 'code-comparison':
      return <CodeComparison before={block.before} after={block.after} language={block.language} />

    case 'callout':
      return <KeyTakeaway variant={block.variant} text={block.text} />

    case 'list':
      return (
        <div className="text-sm text-text-secondary leading-relaxed">
          {block.ordered ? (
            <ol className="list-decimal list-inside space-y-1.5">
              {block.items.map((item, i) => <li key={i}>{item}</li>)}
            </ol>
          ) : (
            <ul className="list-disc list-inside space-y-1.5">
              {block.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          )}
        </div>
      )

    default:
      return null
  }
}

function MarkdownText({ markdown }: { markdown: string }) {
  // Simple markdown-to-JSX renderer for inline formatting
  const lines = markdown.split('\n')

  return (
    <div className="text-sm text-text-secondary leading-relaxed space-y-3 font-body">
      {lines.map((line, i) => {
        if (!line.trim()) return null

        // Headers
        if (line.startsWith('### ')) {
          return <h3 key={i} className="font-display text-lg font-bold text-text-primary mt-6 mb-2">{formatInline(line.slice(4))}</h3>
        }
        if (line.startsWith('## ')) {
          return <h2 key={i} className="font-display text-xl font-bold text-text-primary mt-6 mb-2">{formatInline(line.slice(3))}</h2>
        }

        // Numbered list items
        if (/^\d+\.\s/.test(line)) {
          return <p key={i} className="ml-4">{formatInline(line)}</p>
        }

        return <p key={i}>{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string): React.ReactNode {
  // Bold, inline code, italic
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
