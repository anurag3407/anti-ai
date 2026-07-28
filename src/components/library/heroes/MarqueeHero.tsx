import './MarqueeHero.css'

export default function MarqueeHero() {
  return (
    <section className="mqh">
      <div className="mqh__content">
        <h1 className="mqh__headline">
          We design things<br />that don't look designed.
        </h1>
        <p className="mqh__sub">
          A studio for brands that refuse to blend in.
        </p>
        <a href="#" className="mqh__cta">See the work</a>
      </div>
      <div className="mqh__marquee" aria-hidden="true">
        <div className="mqh__track">
          <span>STRATEGY · IDENTITY · DIGITAL · MOTION · STRATEGY · IDENTITY · DIGITAL · MOTION · </span>
          <span>STRATEGY · IDENTITY · DIGITAL · MOTION · STRATEGY · IDENTITY · DIGITAL · MOTION · </span>
        </div>
      </div>
    </section>
  )
}
