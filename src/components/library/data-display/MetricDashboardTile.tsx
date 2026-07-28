import { TrendingUp } from 'lucide-react'
import './MetricDashboardTile.css'

export default function MetricDashboardTile() {
  return (
    <div className="mdt">
      <div className="mdt__header">
        <span className="mdt__label">Weekly downloads</span>
        <span className="mdt__delta">
          <TrendingUp size={12} />
          +12.4%
        </span>
      </div>
      <span className="mdt__value">24,891</span>
      <div className="mdt__spark" aria-hidden="true">
        {[30, 45, 38, 52, 48, 65, 58, 72, 68, 80, 75, 90].map((h, i) => (
          <span key={i} className="mdt__bar" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  )
}
