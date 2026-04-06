import { CodeBlock } from './CodeBlock'
import type { CodePanel } from '../../data/types'

interface CodeComparisonProps {
  before: CodePanel
  after: CodePanel
  language: string
}

export function CodeComparison({ before, after, language }: CodeComparisonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-brand-red/60" />
          <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">{before.label}</span>
        </div>
        <CodeBlock code={before.code} language={language} />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-brand-green/60" />
          <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">{after.label}</span>
        </div>
        <CodeBlock code={after.code} language={language} />
      </div>
    </div>
  )
}
