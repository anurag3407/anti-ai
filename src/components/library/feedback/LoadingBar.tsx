import './LoadingBar.css'

export default function LoadingBar() {
  return (
    <div
      className="ldb"
      role="progressbar"
      aria-label="Loading content"
      aria-busy="true"
    >
      <span className="ldb__bar" />
    </div>
  )
}
