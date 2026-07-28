import './SuccessCheckmark.css'

export default function SuccessCheckmark() {
  return (
    <div className="sch" role="status" aria-label="Success">
      <svg className="sch__svg" viewBox="0 0 52 52">
        <circle className="sch__circle" cx="26" cy="26" r="24" />
        <path className="sch__check" d="M14 27l8 8 16-16" />
      </svg>
      <span className="sch__text">Deployed successfully</span>
    </div>
  )
}
