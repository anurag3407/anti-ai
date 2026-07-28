import { useState } from 'react'
import './PaginationNumbered.css'

export default function PaginationNumbered() {
  const [current, setCurrent] = useState(3)
  const total = 8

  return (
    <nav className="pgn" aria-label="Pagination">
      <button
        className="pgn__arrow"
        disabled={current === 1}
        onClick={() => setCurrent(current - 1)}
        aria-label="Previous page"
      >
        ←
      </button>

      {Array.from({ length: total }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={`pgn__page ${page === current ? 'pgn__page--active' : ''}`}
          onClick={() => setCurrent(page)}
          aria-current={page === current ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      <button
        className="pgn__arrow"
        disabled={current === total}
        onClick={() => setCurrent(current + 1)}
        aria-label="Next page"
      >
        →
      </button>
    </nav>
  )
}
