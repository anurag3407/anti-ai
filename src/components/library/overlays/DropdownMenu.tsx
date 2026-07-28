import { useState } from 'react'
import { ChevronDown, Copy, Trash2, Settings } from 'lucide-react'
import './DropdownMenu.css'

const items = [
  { icon: Copy, label: 'Duplicate' },
  { icon: Settings, label: 'Configure' },
  { icon: Trash2, label: 'Delete', danger: true },
]

export default function DropdownMenu() {
  const [open, setOpen] = useState(true)

  return (
    <div className="ddm">
      <button className="ddm__trigger" onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open}>
        Actions
        <ChevronDown size={14} />
      </button>
      {open && (
        <ul className="ddm__menu" role="menu">
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                className={`ddm__item ${item.danger ? 'ddm__item--danger' : ''}`}
                role="menuitem"
              >
                <item.icon size={14} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
