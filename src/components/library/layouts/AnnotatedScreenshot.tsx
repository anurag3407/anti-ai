import './AnnotatedScreenshot.css'

const annotations = [
  { num: '1', label: 'Command bar', top: '12%', left: '50%' },
  { num: '2', label: 'Sidebar navigation', top: '45%', left: '8%' },
  { num: '3', label: 'Content canvas', top: '50%', left: '55%' },
]

export default function AnnotatedScreenshot() {
  return (
    <section className="ans">
      <h2 className="ans__heading">Interface overview</h2>
      <div className="ans__frame">
        <div className="ans__screenshot">
          {annotations.map((a) => (
            <div
              key={a.num}
              className="ans__marker"
              style={{ top: a.top, left: a.left }}
            >
              <span className="ans__num">{a.num}</span>
              <span className="ans__label">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
      <ol className="ans__legend">
        {annotations.map((a) => (
          <li key={a.num} className="ans__legend-item">
            <span className="ans__legend-num">{a.num}</span>
            <span>{a.label}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
