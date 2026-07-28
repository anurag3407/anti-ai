import './LinkStylesCollection.css'

export default function LinkStylesCollection() {
  return (
    <div className="lnk">
      <p className="lnk__row">
        <span className="lnk__label">Underline</span>
        <a href="#" className="lnk__underline">View all components</a>
      </p>
      <p className="lnk__row">
        <span className="lnk__label">Accent</span>
        <a href="#" className="lnk__accent">Read the manifesto</a>
      </p>
      <p className="lnk__row">
        <span className="lnk__label">Arrow</span>
        <a href="#" className="lnk__arrow">Browse design systems →</a>
      </p>
      <p className="lnk__row">
        <span className="lnk__label">Subtle</span>
        <a href="#" className="lnk__subtle">Source on GitHub</a>
      </p>
    </div>
  )
}
