import './ManifestoHero.css'

export default function ManifestoHero() {
  return (
    <section className="mfh">
      <div className="mfh__content">
        <h1 className="mfh__headline">
          We reject the default.
        </h1>
        <div className="mfh__manifesto">
          <p>No more purple gradients.</p>
          <p>No more Inter on everything.</p>
          <p>No more three-column feature grids.</p>
          <p>No more "clean and modern" sameness.</p>
        </div>
        <p className="mfh__statement">
          Design should have a point of view. Ours is:
          <strong> make it look made.</strong>
        </p>
        <a href="#" className="mfh__cta">Read the manifesto</a>
      </div>
    </section>
  )
}
