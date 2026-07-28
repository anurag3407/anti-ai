import './MockupSplitHero.css'

export default function MockupSplitHero() {
  return (
    <section className="msh">
      <div className="msh__content">
        <span className="msh__badge">New — v2.0</span>
        <h1 className="msh__headline">
          Your workspace,<br />reimagined.
        </h1>
        <p className="msh__body">
          A cleaner interface. Faster performance. The tools you love,
          refined to their essence.
        </p>
        <div className="msh__actions">
          <a href="#" className="msh__cta msh__cta--primary">Try it free</a>
          <a href="#" className="msh__cta msh__cta--secondary">View changelog</a>
        </div>
      </div>
      <div className="msh__mockup">
        <div className="msh__browser">
          <div className="msh__browser-bar">
            <span className="msh__dot" />
            <span className="msh__dot" />
            <span className="msh__dot" />
          </div>
          <div className="msh__browser-content">
            <span>App screenshot</span>
          </div>
        </div>
      </div>
    </section>
  )
}
