import './StatLedHero.css'

export default function StatLedHero() {
  return (
    <section className="slh">
      <div className="slh__stat">
        <span className="slh__number">98%</span>
        <span className="slh__label">Client retention rate</span>
      </div>
      <div className="slh__content">
        <h1 className="slh__headline">
          Numbers don't lie. Neither do we.
        </h1>
        <p className="slh__body">
          For over a decade, we've helped brands find their voice and their audience.
          The results speak for themselves.
        </p>
        <a href="#" className="slh__cta">Read case studies</a>
      </div>
    </section>
  )
}
