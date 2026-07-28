import './IllustrationHero.css'

export default function IllustrationHero() {
  return (
    <section className="ilh">
      <div className="ilh__illustration">
        <div className="ilh__art-placeholder">
          <span>Custom illustration</span>
        </div>
      </div>
      <div className="ilh__content">
        <h1 className="ilh__headline">
          Made by hand.<br />Built for scale.
        </h1>
        <p className="ilh__body">
          Every pixel considered. Every interaction intentional.
          Craft that compounds.
        </p>
        <a href="#" className="ilh__cta">Explore the craft</a>
      </div>
    </section>
  )
}
