import { X } from 'lucide-react'
import './BottomSheet.css'

export default function BottomSheet() {
  return (
    <div className="bts">
      <div className="bts__backdrop" />
      <div className="bts__panel" role="dialog" aria-modal="true" aria-label="Share options">
        <span className="bts__handle" />
        <div className="bts__header">
          <h3 className="bts__title">Share component</h3>
          <button className="bts__close" aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="bts__options">
          <button className="bts__option">Copy link</button>
          <button className="bts__option">Copy source</button>
          <button className="bts__option">Copy prompt</button>
        </div>
      </div>
    </div>
  )
}
