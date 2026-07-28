import { useState } from 'react'
import './FloatingPillNavbar.css'

export default function FloatingPillNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fpn" aria-label="Main navigation">
      <div className="fpn__inner">
        <a href="#" className="fpn__wordmark">Studio</a>

        <button
          className="fpn__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          <span className={`fpn__bar ${menuOpen ? 'fpn__bar--open' : ''}`} />
          <span className={`fpn__bar ${menuOpen ? 'fpn__bar--open' : ''}`} />
        </button>

        <div className={`fpn__links ${menuOpen ? 'fpn__links--open' : ''}`}>
          <a href="#" className="fpn__link fpn__link--active">Work</a>
          <a href="#" className="fpn__link">Services</a>
          <a href="#" className="fpn__link">About</a>
          <a href="#" className="fpn__link">Journal</a>
        </div>

        <a href="#" className="fpn__cta">Get in touch</a>
      </div>
    </nav>
  )
}
