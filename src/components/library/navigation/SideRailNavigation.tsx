import './SideRailNavigation.css'

export default function SideRailNavigation() {
  return (
    <nav className="srn" aria-label="Side navigation">
      <div className="srn__brand">
        <span className="srn__logo">◆</span>
      </div>
      <div className="srn__links">
        <a href="#" className="srn__link srn__link--active" aria-current="page">
          <span className="srn__icon">⌂</span>
          <span className="srn__label">Home</span>
        </a>
        <a href="#" className="srn__link">
          <span className="srn__icon">◫</span>
          <span className="srn__label">Projects</span>
        </a>
        <a href="#" className="srn__link">
          <span className="srn__icon">◉</span>
          <span className="srn__label">Activity</span>
        </a>
        <a href="#" className="srn__link">
          <span className="srn__icon">⚙</span>
          <span className="srn__label">Settings</span>
        </a>
      </div>
      <div className="srn__footer">
        <a href="#" className="srn__link">
          <span className="srn__icon">?</span>
          <span className="srn__label">Help</span>
        </a>
      </div>
    </nav>
  )
}
