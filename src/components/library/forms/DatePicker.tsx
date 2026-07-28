import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './DatePicker.css'

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay()
  return day === 0 ? 6 : day - 1
}

export default function DatePicker() {
  const [current, setCurrent] = useState(new Date(2025, 5, 1))
  const [selected, setSelected] = useState(17)

  const year = current.getFullYear()
  const month = current.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)
  const monthName = current.toLocaleString('en', { month: 'long', year: 'numeric' })

  const prevMonth = () => setCurrent(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1))

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  return (
    <div className="dtp">
      <div className="dtp__header">
        <button className="dtp__nav" onClick={prevMonth} aria-label="Previous month">
          <ChevronLeft size={16} />
        </button>
        <span className="dtp__month">{monthName}</span>
        <button className="dtp__nav" onClick={nextMonth} aria-label="Next month">
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="dtp__grid" role="grid">
        {DAYS.map((d) => (
          <span key={d} className="dtp__day-label" role="columnheader">{d}</span>
        ))}
        {cells.map((day, i) =>
          day === null ? (
            <span key={`empty-${i}`} className="dtp__cell dtp__cell--empty" />
          ) : (
            <button
              key={day}
              className={`dtp__cell ${day === selected ? 'dtp__cell--selected' : ''}`}
              onClick={() => setSelected(day)}
              aria-label={`Select day ${day}`}
            >
              {day}
            </button>
          )
        )}
      </div>
    </div>
  )
}
