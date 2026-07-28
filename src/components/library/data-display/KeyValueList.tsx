import './KeyValueList.css'

const entries = [
  { key: 'Framework', value: 'React 18' },
  { key: 'Bundler', value: 'Vite 5' },
  { key: 'Language', value: 'TypeScript' },
  { key: 'Styling', value: 'CSS custom properties' },
  { key: 'Color space', value: 'OKLCH' },
  { key: 'Icons', value: 'Lucide React' },
]

export default function KeyValueList() {
  return (
    <dl className="kvl">
      {entries.map((e) => (
        <div key={e.key} className="kvl__row">
          <dt className="kvl__key">{e.key}</dt>
          <dd className="kvl__val">{e.value}</dd>
        </div>
      ))}
    </dl>
  )
}
