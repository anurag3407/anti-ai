import { Trash2 } from 'lucide-react'
import './UndoToast.css'

export default function UndoToast() {
  return (
    <div className="udt" role="alert" aria-live="assertive">
      <Trash2 size={14} className="udt__icon" />
      <span className="udt__msg">Component deleted</span>
      <button className="udt__undo">Undo</button>
    </div>
  )
}
