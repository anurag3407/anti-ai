import { Play } from 'lucide-react'
import './AudioPlayer.css'

export default function AudioPlayer() {
  return (
    <div className="aup">
      <button className="aup__btn" aria-label="Play">
        <Play size={16} />
      </button>
      <div className="aup__info">
        <span className="aup__title">Design systems podcast — Ep. 12</span>
        <div className="aup__track">
          <span className="aup__progress" style={{ width: '35%' }} />
        </div>
      </div>
      <span className="aup__time">12:04 / 34:18</span>
    </div>
  )
}
