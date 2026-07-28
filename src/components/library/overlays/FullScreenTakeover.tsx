import { X } from 'lucide-react'
import './FullScreenTakeover.css'

export default function FullScreenTakeover() {
  return (
    <div className="fst">
      <button className="fst__close" aria-label="Close takeover">
        <X size={20} />
      </button>
      <div className="fst__content">
        <span className="fst__eyebrow">Announcement</span>
        <h2 className="fst__title">Anti-AI UI v3 is here</h2>
        <p className="fst__desc">
          108 hand-crafted components. 6 design systems. Zero slop.
          Every component ships with its source and the prompt that made it.
        </p>
        <button className="fst__cta">Explore the library</button>
      </div>
    </div>
  )
}
