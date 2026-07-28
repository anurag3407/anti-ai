import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import './CodeBlockDisplay.css'

const code = `const tokens = {
  paper: 'oklch(98% 0.005 80)',
  ink: 'oklch(22% 0.02 80)',
  accent: 'oklch(55% 0.12 80)',
}`

export default function CodeBlockDisplay() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="cbd">
      <div className="cbd__header">
        <span className="cbd__filename">tokens.ts</span>
        <button className="cbd__copy" onClick={handleCopy} aria-label="Copy code">
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="cbd__pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}
