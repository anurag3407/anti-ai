import { X } from 'lucide-react'
import './ModalDialog.css'

export default function ModalDialog() {
  return (
    <div className="mdl">
      <div className="mdl__backdrop" />
      <div className="mdl__panel" role="dialog" aria-modal="true" aria-labelledby="mdl-title">
        <div className="mdl__header">
          <h2 className="mdl__title" id="mdl-title">Delete component?</h2>
          <button className="mdl__close" aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <p className="mdl__body">
          This will permanently remove the component and its associated prompt.
          This action cannot be undone.
        </p>
        <div className="mdl__footer">
          <button className="mdl__btn mdl__btn--ghost">Cancel</button>
          <button className="mdl__btn mdl__btn--danger">Delete</button>
        </div>
      </div>
    </div>
  )
}
