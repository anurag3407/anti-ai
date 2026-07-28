import { useState } from 'react'
import './Popover.css'

export default function Popover() {
  const [open, setOpen] = useState(true)

  return (
    <div className="pop">
      <button className="pop__trigger" onClick={() => setOpen(!open)} aria-expanded={open}>
        Token info
      </button>
      {open && (
        <div className="pop__panel" role="dialog" aria-label="Token information">
          <p className="pop__title">--color-accent</p>
          <p className="pop__desc">
            Primary interactive color. Used for links, buttons, and focus indicators.
            Defined in OKLCH for perceptual uniformity.
          </p>
          <code className="pop__value">oklch(55% 0.12 80)</code>
        </div>
      )}
    </div>
  )
}
