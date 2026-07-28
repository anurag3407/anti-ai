import './IconTileCard.css'

export default function IconTileCard() {
  return (
    <div className="itc">
      <div className="itc__icon">⚡</div>
      <h3 className="itc__title">Instant deploy</h3>
      <p className="itc__desc">Push to git and your site is live in seconds.</p>
    </div>
  )
}
