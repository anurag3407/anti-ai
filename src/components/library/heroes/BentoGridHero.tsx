import './BentoGridHero.css'

export default function BentoGridHero() {
  return (
    <section className="bgh">
      <div className="bgh__cell bgh__cell--main">
        <h1 className="bgh__headline">Build faster.<br />Ship better.</h1>
        <p className="bgh__sub">The platform for modern teams.</p>
      </div>
      <div className="bgh__cell bgh__cell--stat">
        <span className="bgh__stat-number">10x</span>
        <span className="bgh__stat-label">Faster deploys</span>
      </div>
      <div className="bgh__cell bgh__cell--feature">
        <h3>Real-time sync</h3>
        <p>Changes propagate instantly across all devices.</p>
      </div>
      <div className="bgh__cell bgh__cell--cta">
        <a href="#" className="bgh__cta-link">Get started free →</a>
      </div>
    </section>
  )
}
