import { useState } from 'react'
import './MegaMenuPanel.css'

export default function MegaMenuPanel() {
  const [open, setOpen] = useState(false)

  return (
    <div className="mmp">
      <button
        className="mmp__trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        Products
        <span className={`mmp__chevron ${open ? 'mmp__chevron--open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="mmp__panel" role="menu">
          <div className="mmp__column">
            <h3 className="mmp__heading">Platform</h3>
            <a href="#" className="mmp__item" role="menuitem">Analytics</a>
            <a href="#" className="mmp__item" role="menuitem">Automation</a>
            <a href="#" className="mmp__item" role="menuitem">Integrations</a>
          </div>
          <div className="mmp__column">
            <h3 className="mmp__heading">Solutions</h3>
            <a href="#" className="mmp__item" role="menuitem">Enterprise</a>
            <a href="#" className="mmp__item" role="menuitem">Startups</a>
            <a href="#" className="mmp__item" role="menuitem">Agencies</a>
          </div>
          <div className="mmp__column">
            <h3 className="mmp__heading">Resources</h3>
            <a href="#" className="mmp__item" role="menuitem">Documentation</a>
            <a href="#" className="mmp__item" role="menuitem">API Reference</a>
            <a href="#" className="mmp__item" role="menuitem">Changelog</a>
          </div>
        </div>
      )}
    </div>
  )
}
