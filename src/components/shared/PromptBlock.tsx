import { useState } from 'react'
import { Copy, Check, Sparkles } from 'lucide-react'
import './PromptBlock.css'

interface PromptBlockProps {
  prompt: string
}

export default function PromptBlock({ prompt }: PromptBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="prompt-block">
      <div className="prompt-block__header">
        <span className="prompt-block__label">
          <Sparkles size={14} />
          AI Prompt
        </span>
        <button
          className="prompt-block__copy"
          onClick={handleCopy}
          aria-label={copied ? 'Copied' : 'Copy prompt'}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <p className="prompt-block__text">{prompt}</p>
    </div>
  )
}
