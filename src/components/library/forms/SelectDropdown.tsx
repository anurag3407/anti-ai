import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './SelectDropdown.css'

const options = [
  { value: 'minimalist', label: 'Minimalist' },
  { value: 'maximalist', label: 'Maximalist' },
  { value: 'neobrutalism', label: 'Neobrutalism' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'atmospheric', label: 'Atmospheric' },
  { value: 'playful', label: 'Playful' },
]

export default function SelectDropdown() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(options[3])

  return (
    <div className="sdd">
      <label className="sdd__label" id="sdd-label">
        Design system
      </label>
      <div className="sdd__wrapper">
        <button
          className="sdd__trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby="sdd-label"
          onClick={() => setOpen(!open)}
        >
          <span>{selected.label}</span>
          <ChevronDown size={16} className={`sdd__chevron ${open ? 'sdd__chevron--open' : ''}`} />
        </button>
        {open && (
          <ul className="sdd__list" role="listbox" aria-labelledby="sdd-label">
            {options.map((opt) => (
              <li
                key={opt.value}
                role="option"
                aria-selected={opt.value === selected.value}
                className={`sdd__option ${opt.value === selected.value ? 'sdd__option--active' : ''}`}
                onClick={() => {
                  setSelected(opt)
                  setOpen(false)
                }}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
