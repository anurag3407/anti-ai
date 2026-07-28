import './DemoVideoHero.css'

export default function DemoVideoHero() {
  return (
    <section className="dvh">
      <div className="dvh__content">
        <h1 className="dvh__headline">See it in action</h1>
        <p className="dvh__sub">
          Two minutes. No fluff. Just the product doing what it does best.
        </p>
      </div>
      <div className="dvh__video-frame">
        <div className="dvh__video-placeholder">
          <span className="dvh__play-icon">▶</span>
          <span className="dvh__play-label">Watch demo</span>
        </div>
      </div>
    </section>
  )
}
