import { Check } from 'lucide-react'
import './ProgressStepper.css'

const steps = [
  { label: 'Install', done: true },
  { label: 'Configure', done: true },
  { label: 'Build', done: false, active: true },
  { label: 'Deploy', done: false },
]

export default function ProgressStepper() {
  return (
    <ol className="pst">
      {steps.map((s, i) => (
        <li
          key={s.label}
          className={`pst__step ${s.done ? 'pst__step--done' : ''} ${s.active ? 'pst__step--active' : ''}`}
        >
          <span className="pst__dot">
            {s.done ? <Check size={12} /> : i + 1}
          </span>
          <span className="pst__label">{s.label}</span>
          {i < steps.length - 1 && <span className="pst__connector" />}
        </li>
      ))}
    </ol>
  )
}
