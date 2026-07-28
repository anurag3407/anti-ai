import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import './Lightbox.css'

export default function Lightbox() {
  return (
    <div className="lbx">
      <div className="lbx__backdrop" />
      <div className="lbx__content" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button className="lbx__close" aria-label="Close viewer">
          <X size={20} />
        </button>
        <button className="lbx__nav lbx__nav--prev" aria-label="Previous image">
          <ChevronLeft size={20} />
        </button>
        <div className="lbx__image">
          <span className="lbx__placeholder">1200 × 800</span>
        </div>
        <button className="lbx__nav lbx__nav--next" aria-label="Next image">
          <ChevronRight size={20} />
        </button>
        <span className="lbx__counter">2 / 5</span>
      </div>
    </div>
  )
}
