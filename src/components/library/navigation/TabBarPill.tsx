import { useState } from 'react'
import './TabBarPill.css'

const tabs = ['All', 'Active', 'Completed', 'Archived']

export default function TabBarPill() {
  const [active, setActive] = useState(0)

  return (
    <div className="tbp" role="tablist" aria-label="Filter tabs">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === i}
          className={`tbp__tab ${active === i ? 'tbp__tab--active' : ''}`}
          onClick={() => setActive(i)}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
