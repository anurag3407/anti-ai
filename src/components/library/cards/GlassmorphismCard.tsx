import './GlassmorphismCard.css'

export default function GlassmorphismCard() {
  return (
    <div className="glc__wrapper">
      <div className="glc">
        <h3 className="glc__title">Premium Plan</h3>
        <p className="glc__desc">
          Everything you need to scale. Priority support, unlimited projects,
          and advanced analytics.
        </p>
        <div className="glc__price">
          <span className="glc__amount">$49</span>
          <span className="glc__period">/month</span>
        </div>
        <button className="glc__cta">Upgrade now</button>
      </div>
    </div>
  )
}
