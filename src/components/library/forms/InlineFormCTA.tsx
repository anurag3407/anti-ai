import { ArrowRight } from 'lucide-react'
import './InlineFormCTA.css'

export default function InlineFormCTA() {
  return (
    <div className="ifc">
      <p className="ifc__heading">Get the weekly dispatch</p>
      <p className="ifc__sub">One email. Five links. No fluff. Unsubscribe anytime.</p>
      <form className="ifc__form" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          className="ifc__input"
          placeholder="you@studio.com"
          aria-label="Email address"
          required
        />
        <button type="submit" className="ifc__btn">
          Subscribe
          <ArrowRight size={14} />
        </button>
      </form>
    </div>
  )
}
