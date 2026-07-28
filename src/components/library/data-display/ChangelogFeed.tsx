import './ChangelogFeed.css'

const entries = [
  { version: '2.4.0', date: 'Jun 12, 2025', note: 'Added 12 overlay components' },
  { version: '2.3.0', date: 'May 28, 2025', note: 'New data display category' },
  { version: '2.2.1', date: 'May 15, 2025', note: 'Fixed token contrast ratios' },
  { version: '2.2.0', date: 'Apr 30, 2025', note: 'Playful design system tokens' },
]

export default function ChangelogFeed() {
  return (
    <div className="clf">
      <h3 className="clf__title">Changelog</h3>
      <ol className="clf__list">
        {entries.map((e) => (
          <li key={e.version} className="clf__item">
            <span className="clf__dot" aria-hidden="true" />
            <div className="clf__body">
              <div className="clf__meta">
                <span className="clf__version">v{e.version}</span>
                <time className="clf__date">{e.date}</time>
              </div>
              <p className="clf__note">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
