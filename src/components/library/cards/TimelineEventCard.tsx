import './TimelineEventCard.css'

export default function TimelineEventCard() {
  return (
    <div className="tec">
      <div className="tec__marker">
        <span className="tec__dot" />
        <span className="tec__line" />
      </div>
      <div className="tec__content">
        <time className="tec__date">March 2025</time>
        <h3 className="tec__title">Series B — $24M</h3>
        <p className="tec__desc">
          Led by Meridian Capital. Funding will accelerate product
          development and expand the team to 40.
        </p>
      </div>
    </div>
  )
}
