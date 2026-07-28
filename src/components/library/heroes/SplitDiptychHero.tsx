import './SplitDiptychHero.css'

export default function SplitDiptychHero() {
  return (
    <section className="sdh">
      <div className="sdh__left">
        <span className="sdh__eyebrow">Studio — Est. 2019</span>
        <h1 className="sdh__headline">
          Design with<br />intention.
        </h1>
        <p className="sdh__body">
          We build brands and digital experiences for companies
          that care about craft. No templates. No shortcuts.
        </p>
        <div className="sdh__actions">
          <a href="#" className="sdh__cta sdh__cta--primary">Start a project</a>
          <a href="#" className="sdh__cta sdh__cta--ghost">View work</a>
        </div>
      </div>
      <div className="sdh__right">
        <div className="sdh__image-placeholder">
          <span>Image</span>
        </div>
      </div>
    </section>
  )
}
