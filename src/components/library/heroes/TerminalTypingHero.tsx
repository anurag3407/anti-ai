import { useState, useEffect } from 'react'
import './TerminalTypingHero.css'

const lines = [
  '$ npx create-anti-ai@latest',
  '✓ Scaffolding project...',
  '✓ Installing dependencies...',
  '✓ Generating components...',
  '',
  'Ready. Your UI will never look generated.',
]

export default function TerminalTypingHero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= lines.length) {
          clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 600)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="tth">
      <div className="tth__terminal">
        <div className="tth__titlebar">
          <span className="tth__dot tth__dot--red" />
          <span className="tth__dot tth__dot--yellow" />
          <span className="tth__dot tth__dot--green" />
          <span className="tth__title">terminal</span>
        </div>
        <div className="tth__body">
          {lines.slice(0, visibleLines).map((line, i) => (
            <p
              key={i}
              className={`tth__line ${
                line.startsWith('$') ? 'tth__line--command' :
                line.startsWith('✓') ? 'tth__line--success' :
                line === '' ? 'tth__line--empty' : 'tth__line--output'
              }`}
            >
              {line || '\u00A0'}
            </p>
          ))}
          <span className="tth__cursor" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
