import { useParams, Link, Navigate } from 'react-router-dom'
import { getSystemById, designSystems } from '../data/design-systems'
import { getComponentsByCategory } from '../data/components-registry'
import ComponentCard from '../components/shared/ComponentCard'
import './DesignSystemPage.css'

export default function DesignSystemPage() {
  const { systemId } = useParams<{ systemId: string }>()
  const system = systemId ? getSystemById(systemId) : undefined

  if (!system) {
    return <Navigate to="/" replace />
  }

  // Show a sample of components (first 6 from navigation)
  const sampleComponents = getComponentsByCategory('navigation').slice(0, 6)

  return (
    <div className="ds-page">
      <nav className="ds-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{system.name}</span>
      </nav>

      <header className="ds-page__header">
        <h1 className="ds-page__title">{system.name}</h1>
        <p className="ds-page__tagline">{system.tagline}</p>
        <p className="ds-page__philosophy">{system.philosophy}</p>
      </header>

      <section className="ds-page__tokens" aria-label="Design tokens">
        <h2>Token Overview</h2>
        <div className="ds-page__token-grid">
          <div className="ds-page__token-card">
            <h3>Paper</h3>
            <div
              className="ds-page__token-swatch"
              style={{ background: system.paper }}
            />
            <code>{system.paper}</code>
          </div>
          <div className="ds-page__token-card">
            <h3>Display Face</h3>
            <p className="ds-page__token-value">{system.displayFace}</p>
          </div>
          <div className="ds-page__token-card">
            <h3>Body Face</h3>
            <p className="ds-page__token-value">{system.bodyFace}</p>
          </div>
          <div className="ds-page__token-card">
            <h3>Accent</h3>
            <p className="ds-page__token-value">{system.accent}</p>
          </div>
          <div className="ds-page__token-card">
            <h3>Borders</h3>
            <p className="ds-page__token-value">{system.borders}</p>
          </div>
          <div className="ds-page__token-card">
            <h3>Shadows</h3>
            <p className="ds-page__token-value">{system.shadows}</p>
          </div>
        </div>
      </section>

      <section className="ds-page__components" aria-label="Components in this system">
        <h2>Components</h2>
        <p className="ds-page__components-note">
          All 108 components can be rendered with {system.name} tokens.
          Switch systems on any component page to see the restyling.
        </p>
        <div className="ds-page__components-grid">
          {sampleComponents.map((comp) => (
            <ComponentCard key={comp.slug} component={comp} />
          ))}
        </div>
        <Link to="/components" className="ds-page__view-all">
          View all components →
        </Link>
      </section>

      <section className="ds-page__other-systems" aria-label="Other design systems">
        <h2>Other Systems</h2>
        <div className="ds-page__systems-list">
          {designSystems
            .filter((s) => s.id !== system.id)
            .map((s) => (
              <Link key={s.id} to={`/systems/${s.id}`} className="ds-page__system-link">
                <span className="ds-page__system-name">{s.name}</span>
                <span className="ds-page__system-tagline">{s.tagline}</span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
