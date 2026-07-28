import './CookieConsentBar.css'

export default function CookieConsentBar() {
  return (
    <div className="ccb" role="dialog" aria-label="Cookie consent">
      <p className="ccb__text">
        We use cookies to remember your design system preferences. No tracking, no analytics.
      </p>
      <div className="ccb__actions">
        <button className="ccb__btn ccb__btn--ghost">Decline</button>
        <button className="ccb__btn ccb__btn--solid">Accept</button>
      </div>
    </div>
  )
}
