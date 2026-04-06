import { useEffect, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { useHighlighter } from '../../hooks/useHighlighter'
import { cn } from '../../utils/cn'

interface CodeBlockProps {
  code: string
  language: string
  highlights?: number[]
  caption?: string
  className?: string
}

export function CodeBlock({ code, language, highlights, caption, className }: CodeBlockProps) {
  const [html, setHtml] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const highlighter = useHighlighter()

  useEffect(() => {
    if (!highlighter) return
    const result = highlighter.codeToHtml(code.trim(), {
      lang: language as any,
      theme: 'vitesse-dark',
      transformers: [{
        line(node, line) {
          if (highlights?.includes(line)) {
            this.addClassToHast(node, 'highlighted-line')
          }
        },
      }],
    })
    setHtml(result)
  }, [code, language, highlights, highlighter])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn('rounded-xl overflow-hidden border border-border-default group', className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a2e] border-b border-border-default/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-gold/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green/60" />
          </div>
          <span className="text-[10px] text-text-muted font-mono ml-2">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          aria-label={copied ? 'Copied' : 'Copy code'}
          className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[10px] text-text-muted hover:text-text-primary"
        >
          {copied ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {html ? (
        <div
          className="overflow-x-auto text-[13px] leading-relaxed [&_pre]:!bg-[#121220] [&_pre]:p-4 [&_pre]:m-0 [&_.highlighted-line]:bg-brand-blue/10 [&_.highlighted-line]:border-l-2 [&_.highlighted-line]:border-brand-blue [&_.highlighted-line]:pl-3 [&_.highlighted-line]:-ml-1"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <div className="overflow-x-auto">
          <pre className="bg-[#121220] p-4 m-0">
            <code className="text-text-muted font-mono text-[13px]">{code.trim()}</code>
          </pre>
        </div>
      )}

      {caption && (
        <div className="px-4 py-2 bg-[#121220] border-t border-border-default/30">
          <p className="text-[11px] text-text-muted italic m-0">{caption}</p>
        </div>
      )}
    </div>
  )
}
