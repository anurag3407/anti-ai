import './StatStrip.css'

const stats = [
  { label: 'Components', value: '108' },
  { label: 'Design systems', value: '6' },
  { label: 'Prompts', value: '108' },
  { label: 'States each', value: '8' },
]

export default function StatStrip() {
  return (
    <div className="sts2">
      {stats.map((s) => (
        <div key={s.label} className="sts2__item">
          <span className="sts2__value">{s.value}</span>
          <span className="sts2__label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
