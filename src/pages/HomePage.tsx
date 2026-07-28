import { Link } from 'react-router-dom'
import { designSystems } from '../data/design-systems'
import { categories } from '../data/categories'
import { componentsRegistry } from '../data/components-registry'
import './HomePage.css'

export default function HomePage() {
  const featured = componentsRegistry.slice(0, 6)

  return (
    <div className="home">
      <section className="home__hero">
        <h1 className="home__headline">
          Components that look made, not generated.
        </h1>
        <p className="home__lede">
          An open-source UI library with 108 components across 6 design systems.
          Every component ships with source code and the AI prompt that produced it.
        </p>
        <div className="home__actions">
          <Link to="/components" className="home__cta home__cta--primary">
            Browse components
          </Link>
          <Link to="/systems/editorial" className="home__cta home__cta--secondary">
            Explore design systems
          </Link>
        </div>
      </section>

      <section className="home__stats">
        <div className="home__stat">
          <span className="home__stat-number">108</span>
          <span className="home__stat-label">Components</span>
        </div>
        <div className="home__stat">
          <span className="home__stat-number">6</span>
          <span className="home__stat-label">Design systems</span>
        </div>
        <div className="home__stat">
          <span className="home__stat-number">108</span>
          <span className="home__stat-label">AI prompts</span>
        </div>
        <div className="home__stat">
          <span className="home__stat-number">10</span>
          <span className="home__stat-label">Categories</span>
        </div>
      </section>

      <section className="home__systems">
        <h2 className="home__section-title">Design Systems</h2>
        <div className="home__systems-grid">
          {designSystems.map((system) => (
            <Link
              key={system.id}
              to={`/systems/${system.id}`}
              className="home__system-card"
            >
              <h3>{system.name}</h3>
              <p>{system.tagline}</p>
              <span className="home__system-face">{system.displayFace}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home__categories">
        <h2 className="home__section-title">Categories</h2>
        <div className="home__categories-grid">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.id}`} className="home__category-link">
              <span className="home__category-name">{cat.name}</span>
              <span className="home__category-count">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home__featured">
        <h2 className="home__section-title">Featured Components</h2>
        <div className="home__featured-grid">
          {featured.map((comp) => (
            <Link
              key={comp.slug}
              to={`/components/${comp.slug}`}
              className="home__featured-card"
            >
              <span className="home__featured-name">{comp.name}</span>
              <span className="home__featured-cat">{comp.category}</span>
            </Link>
          ))}
        </div>
        <Link to="/components" className="home__view-all">
          View all 108 components →
        </Link>
      </section>
    </div>
  )
}
