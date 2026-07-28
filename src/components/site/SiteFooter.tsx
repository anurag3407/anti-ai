import { Link } from 'react-router-dom'
import './SiteFooter.css'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__wordmark">Anti-AI UI</span>
          <p className="site-footer__tagline">
            Components that look made, not generated.
          </p>
        </div>

        <nav className="site-footer__links" aria-label="Footer navigation">
          <Link to="/components">Components</Link>
          <Link to="/systems/editorial">Design Systems</Link>
          <Link to="/about">About</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>

        <p className="site-footer__meta">
          108 components · 6 design systems · 108 prompts. Open source.
        </p>
      </div>
    </footer>
  )
}
