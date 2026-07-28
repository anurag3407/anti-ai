import './BadgeTag.css'

const badges = [
  { label: 'New', variant: 'accent' },
  { label: 'Stable', variant: 'success' },
  { label: 'Beta', variant: 'warning' },
  { label: 'Deprecated', variant: 'danger' },
  { label: 'v2.4.1', variant: 'neutral' },
]

export default function BadgeTag() {
  return (
    <div className="bdg">
      {badges.map((b) => (
        <span key={b.label} className={`bdg__tag bdg__tag--${b.variant}`}>
          {b.label}
        </span>
      ))}
    </div>
  )
}
