import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { componentsRegistry } from '../../data/components-registry'
import './SearchModal.css'

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const results = query.length > 0
    ? componentsRegistry.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase()) ||
        c.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 8)
    : []

  const handleSelect = (slug: string) => {
    navigate(`/components/${slug}`)
    onClose()
  }

  return (
    <div className="srch" role="dialog" aria-modal="true" aria-label="Search components">
      <div className="srch__backdrop" onClick={onClose} />
      <div className="srch__panel">
        <div className="srch__input-wrap">
          <Search size={16} className="srch__icon" />
          <input
            ref={inputRef}
            className="srch__input"
            placeholder="Search 108 components…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search"
          />
          <button className="srch__close" onClick={onClose} aria-label="Close search">
            <X size={14} />
          </button>
        </div>
        {results.length > 0 && (
          <ul className="srch__results">
            {results.map((r) => (
              <li key={r.slug}>
                <button className="srch__result" onClick={() => handleSelect(r.slug)}>
                  <span className="srch__result-name">{r.name}</span>
                  <span className="srch__result-cat">{r.category}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {query.length > 0 && results.length === 0 && (
          <p className="srch__empty">No components match “{query}”</p>
        )}
      </div>
    </div>
  )
}
