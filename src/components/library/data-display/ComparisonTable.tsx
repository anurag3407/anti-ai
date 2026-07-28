import { Check, Minus } from 'lucide-react'
import './ComparisonTable.css'

const features = [
  { name: 'Design tokens', free: true, pro: true, team: true },
  { name: 'Component source', free: true, pro: true, team: true },
  { name: 'AI prompts', free: false, pro: true, team: true },
  { name: 'Figma export', free: false, pro: true, team: true },
  { name: 'Priority support', free: false, pro: false, team: true },
  { name: 'Custom systems', free: false, pro: false, team: true },
]

function Cell({ value }: { value: boolean }) {
  return value ? (
    <Check size={14} className="cmt__check" aria-label="Included" />
  ) : (
    <Minus size={14} className="cmt__dash" aria-label="Not included" />
  )
}

export default function ComparisonTable() {
  return (
    <div className="cmt">
      <table className="cmt__table">
        <thead>
          <tr>
            <th className="cmt__th cmt__th--feature">Feature</th>
            <th className="cmt__th">Free</th>
            <th className="cmt__th">Pro</th>
            <th className="cmt__th">Team</th>
          </tr>
        </thead>
        <tbody>
          {features.map((f) => (
            <tr key={f.name} className="cmt__row">
              <td className="cmt__td cmt__td--feature">{f.name}</td>
              <td className="cmt__td cmt__td--center"><Cell value={f.free} /></td>
              <td className="cmt__td cmt__td--center"><Cell value={f.pro} /></td>
              <td className="cmt__td cmt__td--center"><Cell value={f.team} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
