import { Search } from 'lucide-react'
import './CommandPaletteModal.css'

const commands = [
  { label: 'Go to HomePage', hint: '⌘1' },
  { label: 'Go to Components', hint: '⌘2' },
  { label: 'Toggle design system', hint: '⌘D' },
  { label: 'Copy all tokens', hint: '⌘⇧C' },
]

export default function CommandPaletteModal() {
  return (
    <div className="cpm">
      <div className="cpm__backdrop" />
      <div className="cpm__panel" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="cpm__input-wrap">
          <Search size={16} className="cpm__icon" />
          <input
            className="cpm__input"
            placeholder="Type a command…"
            autoFocus
            aria-label="Command search"
          />
        </div>
        <ul className="cpm__list" role="listbox">
          {commands.map((cmd) => (
            <li key={cmd.label} className="cpm__item" role="option" aria-selected={false}>
              <span>{cmd.label}</span>
              <kbd className="cpm__hint">{cmd.hint}</kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
