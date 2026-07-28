import './DefinitionList.css'

const terms = [
  { term: 'OKLCH', def: 'A perceptually uniform color space using lightness, chroma, and hue.' },
  { term: 'Design token', def: 'A named, reusable value representing a visual design decision.' },
  { term: 'Anti-slop', def: 'Deliberate avoidance of generic AI-generated aesthetic patterns.' },
]

export default function DefinitionList() {
  return (
    <dl className="dfl">
      {terms.map((t) => (
        <div key={t.term} className="dfl__pair">
          <dt className="dfl__term">{t.term}</dt>
          <dd className="dfl__def">{t.def}</dd>
        </div>
      ))}
    </dl>
  )
}
