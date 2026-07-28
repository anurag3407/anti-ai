import './FootnoteMarginalia.css'

export default function FootnoteMarginalia() {
  return (
    <div className="ftn">
      <p className="ftn__text">
        Design tokens are the atomic values of a system.
        <sup className="ftn__ref">
          <a href="#fn1" id="fnref1">1</a>
        </sup>{' '}
        They encode decisions about color, type, spacing, and motion
        into reusable custom properties.
        <sup className="ftn__ref">
          <a href="#fn2" id="fnref2">2</a>
        </sup>
      </p>
      <aside className="ftn__margin">
        <p id="fn1"><sup>1</sup> See Brad Frost, <em>Atomic Design</em>, 2016.</p>
        <p id="fn2"><sup>2</sup> W3C Design Tokens Community Group draft.</p>
      </aside>
    </div>
  )
}
