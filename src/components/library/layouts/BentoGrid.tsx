import './BentoGrid.css'

export default function BentoGrid() {
  return (
    <section className="bento">
      <div className="bento__cell bento__cell--wide">
        <h3>Analytics</h3>
        <p>Real-time insights into user behavior.</p>
      </div>
      <div className="bento__cell">
        <h3>Fast</h3>
        <p>Sub-100ms responses.</p>
      </div>
      <div className="bento__cell">
        <h3>Secure</h3>
        <p>SOC 2 compliant.</p>
      </div>
      <div className="bento__cell bento__cell--tall">
        <h3>Integrations</h3>
        <p>Connect with 200+ tools your team already uses. Slack, GitHub, Figma, Linear, and more.</p>
      </div>
      <div className="bento__cell bento__cell--wide">
        <h3>Collaboration</h3>
        <p>Work together in real-time, wherever you are.</p>
      </div>
    </section>
  )
}
