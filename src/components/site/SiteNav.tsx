import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search } from 'lucide-react'
import SearchModal from './SearchModal'
import './SiteNav.css'

export default function SiteNav() {
  const location = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === '/' && !searchOpen) {
        const tag = (e.target as HTMLElement).tagName
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault()
          setSearchOpen(true)
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [searchOpen])

  const links = [
    { to: '/components', label: 'Components' },
    { to: '/systems/editorial', label: 'Design Systems' },
    { to: '/about', label: 'About' },
  ]

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <Link to="/" className="site-nav__wordmark">
          Anti-AI UI
        </Link>

        <nav className="site-nav__links" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`site-nav__link ${
                location.pathname.startsWith(link.to.split('/').slice(0, 2).join('/'))
                  ? 'site-nav__link--active'
                  : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-nav__actions">
          <button className="site-nav__search" aria-label="Search components" onClick={() => setSearchOpen(true)}>
            <Search size={16} />
            <span className="site-nav__search-hint">Search</span>
            <kbd className="site-nav__kbd">/</kbd>
          </button>
          <a
            href="https://github.com"
            className="site-nav__github"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
