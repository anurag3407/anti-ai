import { X } from 'lucide-react'
import './SlideOverDrawer.css'

export default function SlideOverDrawer() {
  return (
    <div className="sod">
      <div className="sod__backdrop" />
      <aside className="sod__panel" role="dialog" aria-modal="true" aria-label="Settings drawer">
        <div className="sod__header">
          <h2 className="sod__title">Settings</h2>
          <button className="sod__close" aria-label="Close drawer">
            <X size={16} />
          </button>
        </div>
        <div className="sod__body">
          <p className="sod__text">Configure your design system preferences, token overrides, and export options here.</p>
        </div>
        <div className="sod__footer">
          <button className="sod__save">Save changes</button>
        </div>
      </aside>
    </div>
  )
}
