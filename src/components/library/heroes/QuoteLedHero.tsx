import './QuoteLedHero.css'

export default function QuoteLedHero() {
  return (
    <section className="qlh">
      <blockquote className="qlh__quote">
        <p className="qlh__text">
          "The best interface is the one you don't notice.
          It just works, quietly, without asking for attention."
        </p>
        <footer className="qlh__attribution">
          <cite className="qlh__author">Dieter Rams</cite>
          <span className="qlh__role">Industrial Designer</span>
        </footer>
      </blockquote>
      <div className="qlh__rule" aria-hidden="true" />
    </section>
  )
}
