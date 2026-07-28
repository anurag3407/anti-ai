import { useState } from 'react'
import { Search } from 'lucide-react'
import './SearchInput.css'

const allResults = [
  'Floating pill navbar',
  'Brutal slab navbar',
  'Feature card',
  'File upload dropzone',
  'FAQ accordion',
  'Footer with columns',
]

export default function SearchInput() {
  const [query, setQuery] = useState('')
  const results = query.length > 1
    ? allResults.filter((r) => r.toLowerCase().includes(query.toLowerCase()))
    : []

  return (
    <div className="sin">
      <div className="sin__field-wrap">
        <Search size={16} className="sin__icon" />
        <input
          type="search"
          className="sin__field"
          placeholder="Search components…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search components"
        />
      </div>
      {results.length > 0 && (
        <ul className="sin__results" role="listbox">
          {results.map((r) => (
            <li key={r} className="sin__result" role="option" aria-selected={false}>
              {r}
            </li>
          ))}
        </ul>
      )}
      {query.length > 1 && results.length === 0 && (
        <p className="sin__empty">No results for “{query}”</p>
      )}
    </div>
  )
}
