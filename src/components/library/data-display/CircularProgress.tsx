import './CircularProgress.css'

export default function CircularProgress() {
  const pct = 68
  const r = 36
  const circumference = 2 * Math.PI * r
  const offset = circumference - (pct / 100) * circumference

  return (
    <div
      className="cpr"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Coverage"
    >
      <svg className="cpr__svg" viewBox="0 0 80 80">
        <circle className="cpr__track" cx="40" cy="40" r={r} />
        <circle
          className="cpr__fill"
          cx="40"
          cy="40"
          r={r}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="cpr__label">{pct}%</span>
    </div>
  )
}
