import { useState } from 'react'
import { X } from 'lucide-react'
import './MultiSelectChips.css'

const available = ['React', 'Vue', 'Svelte', 'Angular', 'Solid', 'Qwik', 'Astro', 'Next.js']

export default function MultiSelectChips() {
  const [selected, setSelected] = useState<string[]>(['React', 'Svelte'])

  const toggle = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    )
  }

  return (
    <div className="msc">
      <span className="msc__label">Frameworks</span>
      {selected.length > 0 && (
        <div className="msc__selected">
          {selected.map((s) => (
            <span key={s} className="msc__chip">
              {s}
              <button
                className="msc__chip-remove"
                onClick={() => toggle(s)}
                aria-label={`Remove ${s}`}
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="msc__options">
        {available.filter((a) => !selected.includes(a)).map((item) => (
          <button
            key={item}
            className="msc__option"
            onClick={() => toggle(item)}
          >
            + {item}
          </button>
        ))}
      </div>
    </div>
  )
}
