import './Snackbar.css'

export default function Snackbar() {
  return (
    <div className="snk" role="status" aria-live="polite">
      <span className="snk__msg">Settings saved</span>
      <button className="snk__action">Dismiss</button>
    </div>
  )
}
