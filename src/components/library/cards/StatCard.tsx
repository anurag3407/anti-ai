import './StatCard.css'

export default function StatCard() {
  return (
    <div className="stc">
      <div className="stc__header">
        <span className="stc__label">Monthly Revenue</span>
        <span className="stc__trend stc__trend--up">↑ 12%</span>
      </div>
      <span className="stc__value">$48,290</span>
      <div className="stc__sparkline" aria-hidden="true">
        <svg viewBox="0 0 100 30" preserveAspectRatio="none">
          <polyline
            points="0,25 15,22 30,24 45,18 60,20 75,12 90,8 100,5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  )
}
