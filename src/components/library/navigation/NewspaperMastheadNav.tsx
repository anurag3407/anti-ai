import './NewspaperMastheadNav.css'

export default function NewspaperMastheadNav() {
  return (
    <header className="nmn" role="banner">
      <div className="nmn__dateline">
        <span>Vol. XII — No. 47</span>
        <span>Thursday, June 12, 2025</span>
        <span>Price: Free</span>
      </div>
      <h1 className="nmn__wordmark">The Daily Dispatch</h1>
      <nav className="nmn__nav" aria-label="Sections">
        <a href="#" className="nmn__link">World</a>
        <a href="#" className="nmn__link">Politics</a>
        <a href="#" className="nmn__link">Culture</a>
        <a href="#" className="nmn__link">Opinion</a>
        <a href="#" className="nmn__link">Science</a>
        <a href="#" className="nmn__link">Archive</a>
      </nav>
      <div className="nmn__rule" aria-hidden="true" />
    </header>
  )
}
