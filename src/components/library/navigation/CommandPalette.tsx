import { useState, useEffect, useRef } from 'react'
import './CommandPalette.css'

const commands = [
  { label: 'Go to Dashboard', shortcut: '⌘D' },
  { label: 'Create New Project', shortcut: '⌘N' },
  { label: 'Search Components', shortcut: '⌘F' },
  { label: 'Open Settings', shortcut: '⌘,' },
  { label: 'Toggle Dark Mode', shortcut: '⌘⇧D' },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="cmd">
      <button className="cmd__trigger" onClick={() => setOpen(true)}>
        <span className="cmd__trigger-text">Search commands...</span>
        <kbd className="cmd__kbd">⌘K</kbd>
      </button>

      {open && (
        <div className="cmd__overlay" onClick={() => setOpen(false)}>
          <div
            className="cmd__dialog"
            role="dialog"
            aria-label="Command palette"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              className="cmd__input"
              type="text"
              placeholder="Type a command..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search commands"
            />
            <ul className="cmd__list" role="listbox">
              {filtered.map((cmd) => (
                <li key={cmd.label}>
                  <button className="cmd__item" role="option" aria-selected={false}>
                    <span>{cmd.label}</span>
                    <kbd className="cmd__shortcut">{cmd.shortcut}</kbd>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="cmd__empty">No results found</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
