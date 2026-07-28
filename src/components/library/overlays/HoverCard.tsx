import './HoverCard.css'

export default function HoverCard() {
  return (
    <div className="hcd">
      <span className="hcd__trigger" tabIndex={0}>@jarvis</span>
      <div className="hcd__panel">
        <div className="hcd__header">
          <span className="hcd__avatar">JK</span>
          <div className="hcd__info">
            <span className="hcd__name">Jarvis Kaine</span>
            <span className="hcd__handle">@jarvis</span>
          </div>
        </div>
        <p className="hcd__bio">Building design systems that don't look generated. OKLCH evangelist.</p>
        <div className="hcd__stats">
          <span><strong>108</strong> components</span>
          <span><strong>6</strong> systems</span>
        </div>
      </div>
    </div>
  )
}
