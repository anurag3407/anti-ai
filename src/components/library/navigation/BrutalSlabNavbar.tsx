import { useState } from 'react'
import './BrutalSlabNavbar.css'

export default function BrutalSlabNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bsn" aria-label="Main navigation">
      <div className="bsn__inner">
        <a href="#" className="bsn__wordmark">PENTAGRAM</a>

        <button
          className="bsn__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          MENU
        </button>

        <div className={`bsn__links ${menuOpen ? 'bsn__links--open' : ''}`}>
          <a href="#" className="bsn__link">PROJECTS</a>
          <a href="#" className="bsn__link">STUDIO</a>
          <a href="#" className="bsn__link">VOICES</a>
          <a href="#" className="bsn__link">CAREERS</a>
          <a href="#" className="bsn__link">CONTACT</a>
        </div>
      </div>
    </nav>
  )
}
