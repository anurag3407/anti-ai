import { Play } from 'lucide-react'
import './VideoEmbed.css'

export default function VideoEmbed() {
  return (
    <div className="vem">
      <div className="vem__frame">
        <button className="vem__play" aria-label="Play video">
          <Play size={24} />
        </button>
        <span className="vem__duration">4:32</span>
      </div>
      <p className="vem__caption">Building the Atmospheric design system — screen recording</p>
    </div>
  )
}
