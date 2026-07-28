import { X, CheckCircle } from 'lucide-react'
import './ToastNotification.css'

export default function ToastNotification() {
  return (
    <div className="tst" role="alert" aria-live="polite">
      <CheckCircle size={16} className="tst__icon" />
      <div className="tst__body">
        <p className="tst__title">Component copied</p>
        <p className="tst__msg">Source code added to clipboard.</p>
      </div>
      <button className="tst__close" aria-label="Dismiss">
        <X size={14} />
      </button>
    </div>
  )
}
