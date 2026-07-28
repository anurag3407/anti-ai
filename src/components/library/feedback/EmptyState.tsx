import { SearchX } from 'lucide-react'
import './EmptyState.css'

export default function EmptyState() {
  return (
    <div className="emp">
      <SearchX size={32} className="emp__icon" />
      <h3 className="emp__title">No components found</h3>
      <p className="emp__desc">
        Try adjusting your filters or search terms to find what you're looking for.
      </p>
      <button className="emp__action">Clear filters</button>
    </div>
  )
}
