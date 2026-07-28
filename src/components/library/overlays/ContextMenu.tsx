import { Copy, Scissors, Clipboard, Trash2 } from 'lucide-react'
import './ContextMenu.css'

const items = [
  { icon: Copy, label: 'Copy', shortcut: '⌘C' },
  { icon: Scissors, label: 'Cut', shortcut: '⌘X' },
  { icon: Clipboard, label: 'Paste', shortcut: '⌘V' },
  { icon: Trash2, label: 'Delete', shortcut: '⌫', danger: true },
]

export default function ContextMenu() {
  return (
    <div className="ctx">
      <ul className="ctx__menu" role="menu" aria-label="Context menu">
        {items.map((item, i) => (
          <li key={item.label} role="none">
            {i === 3 && <hr className="ctx__divider" />}
            <button
              className={`ctx__item ${item.danger ? 'ctx__item--danger' : ''}`}
              role="menuitem"
            >
              <item.icon size={14} />
              <span className="ctx__label">{item.label}</span>
              <kbd className="ctx__shortcut">{item.shortcut}</kbd>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
