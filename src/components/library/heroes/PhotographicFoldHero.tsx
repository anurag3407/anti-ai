import './PhotographicFoldHero.css'

export default function PhotographicFoldHero() {
  return (
    <section className="pfh">
      <div className="pfh__image-side">
        <div className="pfh__image-placeholder">
          <span>Full-bleed photograph</span>
        </div>
      </div>
      <div className="pfh__content-side">
        <span className="pfh__eyebrow">Field Notes</span>
        <h1 className="pfh__headline">
          Shot on location.<br />Built in studio.
        </h1>
        <p className="pfh__body">
          Every project starts with observation. We go where the work lives,
          then bring it back to shape.
        </p>
        <a href="#" className="pfh__link">View the process →</a>
      </div>
    </section>
  )
}
