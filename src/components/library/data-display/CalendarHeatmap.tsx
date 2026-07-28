import './CalendarHeatmap.css'

const WEEKS = 20
const DAYS = 7

function generateData() {
  const cells: number[] = []
  for (let i = 0; i < WEEKS * DAYS; i++) {
    cells.push(Math.floor(Math.random() * 5))
  }
  return cells
}

const data = generateData()

export default function CalendarHeatmap() {
  return (
    <div className="chm">
      <div className="chm__grid">
        {data.map((level, i) => (
          <span
            key={i}
            className={`chm__cell chm__cell--${level}`}
            title={`${level} contributions`}
          />
        ))}
      </div>
      <div className="chm__legend">
        <span className="chm__legend-label">Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`chm__cell chm__cell--${l}`} />
        ))}
        <span className="chm__legend-label">More</span>
      </div>
    </div>
  )
}
