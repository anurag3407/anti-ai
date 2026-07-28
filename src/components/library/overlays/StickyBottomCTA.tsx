import { ArrowRight } from 'lucide-react'
import './StickyBottomCTA.css'

export default function StickyBottomCTA() {
  return (
    <div className="sbc">
      <div className="sbc__inner">
        <p className="sbc__text">
          <strong>108 components</strong> across 6 design systems. Free and open source.
        </p>
        <button className="sbc__btn">
          Browse all
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
