import './PricingCard.css'

export default function PricingCard() {
  return (
    <div className="pcd">
      <div className="pcd__header">
        <h3 className="pcd__name">Professional</h3>
        <span className="pcd__badge">Popular</span>
      </div>
      <div className="pcd__price">
        <span className="pcd__amount">$29</span>
        <span className="pcd__period">/month</span>
      </div>
      <ul className="pcd__features">
        <li>Unlimited projects</li>
        <li>100 GB storage</li>
        <li>Priority support</li>
        <li>Custom domains</li>
        <li>Advanced analytics</li>
      </ul>
      <button className="pcd__cta">Start free trial</button>
    </div>
  )
}
