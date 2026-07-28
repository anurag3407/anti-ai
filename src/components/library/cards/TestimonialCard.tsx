import './TestimonialCard.css'

export default function TestimonialCard() {
  return (
    <figure className="tsc">
      <blockquote className="tsc__quote">
        "They didn't just design our product — they understood our business
        better than we did. The result speaks for itself."
      </blockquote>
      <figcaption className="tsc__author">
        <div className="tsc__avatar">SK</div>
        <div className="tsc__info">
          <span className="tsc__name">Sarah Kim</span>
          <span className="tsc__role">CEO, Meridian</span>
        </div>
      </figcaption>
    </figure>
  )
}
