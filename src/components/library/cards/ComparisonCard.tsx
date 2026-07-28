import './ComparisonCard.css'

export default function ComparisonCard() {
  return (
    <div className="cmc">
      <div className="cmc__header">
        <span className="cmc__plan">Free</span>
        <span className="cmc__arrow">→</span>
        <span className="cmc__plan cmc__plan--highlight">Pro</span>
      </div>
      <ul className="cmc__list">
        <li className="cmc__item">
          <span className="cmc__feature">Projects</span>
          <span className="cmc__val">3</span>
          <span className="cmc__val cmc__val--new">Unlimited</span>
        </li>
        <li className="cmc__item">
          <span className="cmc__feature">Storage</span>
          <span className="cmc__val">1 GB</span>
          <span className="cmc__val cmc__val--new">100 GB</span>
        </li>
        <li className="cmc__item">
          <span className="cmc__feature">Support</span>
          <span className="cmc__val">Community</span>
          <span className="cmc__val cmc__val--new">Priority</span>
        </li>
        <li className="cmc__item">
          <span className="cmc__feature">Custom domains</span>
          <span className="cmc__val">—</span>
          <span className="cmc__val cmc__val--new">✓</span>
        </li>
      </ul>
    </div>
  )
}
