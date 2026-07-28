import './AvatarGroup.css'

const people = [
  { initials: 'JK', hue: 250 },
  { initials: 'MR', hue: 145 },
  { initials: 'AL', hue: 30 },
  { initials: 'TS', hue: 320 },
]

export default function AvatarGroup() {
  return (
    <div className="avg">
      <div className="avg__stack">
        {people.map((p) => (
          <span
            key={p.initials}
            className="avg__avatar"
            style={{ background: `oklch(65% 0.12 ${p.hue})` }}
            title={p.initials}
          >
            {p.initials}
          </span>
        ))}
        <span className="avg__avatar avg__avatar--more">+5</span>
      </div>
      <span className="avg__caption">9 contributors</span>
    </div>
  )
}
