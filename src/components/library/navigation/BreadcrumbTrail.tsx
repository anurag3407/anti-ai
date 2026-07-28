import './BreadcrumbTrail.css'

export default function BreadcrumbTrail() {
  return (
    <nav className="bct" aria-label="Breadcrumb">
      <ol className="bct__list">
        <li className="bct__item">
          <a href="#" className="bct__link">Home</a>
        </li>
        <li className="bct__separator" aria-hidden="true">/</li>
        <li className="bct__item">
          <a href="#" className="bct__link">Components</a>
        </li>
        <li className="bct__separator" aria-hidden="true">/</li>
        <li className="bct__item">
          <a href="#" className="bct__link">Navigation</a>
        </li>
        <li className="bct__separator" aria-hidden="true">/</li>
        <li className="bct__item">
          <span className="bct__current" aria-current="page">Breadcrumb Trail</span>
        </li>
      </ol>
    </nav>
  )
}
