import { Link } from 'react-router-dom'
import type { ComponentEntry } from '../../data/components-registry'
import './ComponentCard.css'

interface ComponentCardProps {
  component: ComponentEntry
}

export default function ComponentCard({ component }: ComponentCardProps) {
  return (
    <Link to={`/components/${component.slug}`} className="comp-card">
      <div className="comp-card__preview">
        <span className="comp-card__placeholder">{component.name.charAt(0)}</span>
      </div>
      <div className="comp-card__body">
        <h3 className="comp-card__name">{component.name}</h3>
        <p className="comp-card__desc">{component.description}</p>
        <div className="comp-card__meta">
          <span className="comp-card__category">{component.category}</span>
          {component.hasStates && (
            <span className="comp-card__states">8 states</span>
          )}
        </div>
      </div>
    </Link>
  )
}
