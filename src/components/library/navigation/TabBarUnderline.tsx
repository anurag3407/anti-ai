import { useState } from 'react'
import './TabBarUnderline.css'

const tabs = ['Overview', 'Features', 'Pricing', 'Docs']

export default function TabBarUnderline() {
  const [active, setActive] = useState(0)

  return (
    <div className="tbu" role="tablist" aria-label="Content sections">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === i}
          className={`tbu__tab ${active === i ? 'tbu__tab--active' : ''}`}
          onClick={() => setActive(i)}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
