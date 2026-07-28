import './Spinner.css'

export default function Spinner() {
  return (
    <div className="spn" role="status" aria-label="Loading">
      <span className="spn__ring" />
      <span className="spn__text">Loading…</span>
    </div>
  )
}
