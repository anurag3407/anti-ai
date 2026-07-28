import './FeatureCard.css'

export default function FeatureCard() {
  return (
    <article className="fcd">
      <div className="fcd__icon">◆</div>
      <div className="fcd__body">
        <h3 className="fcd__title">Precision engineering</h3>
        <p className="fcd__desc">
          Every component is built with obsessive attention to detail.
          Pixel-perfect, accessible, performant.
        </p>
      </div>
      <a href="#" className="fcd__link">Learn more →</a>
    </article>
  )
}
