import './ProgressBar.css'

export default function ProgressBar() {
  return (
    <div className="pbar">
      <div className="pbar__header">
        <span className="pbar__label">Build progress</span>
        <span className="pbar__pct">72%</span>
      </div>
      <div
        className="pbar__track"
        role="progressbar"
        aria-valuenow={72}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Build progress"
      >
        <div className="pbar__fill" style={{ width: '72%' }} />
      </div>
    </div>
  )
}
