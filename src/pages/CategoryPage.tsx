import { useParams, Link, Navigate } from 'react-router-dom'
import { getCategoryById, categories } from '../data/categories'
import { getComponentsByCategory } from '../data/components-registry'
import ComponentCard from '../components/shared/ComponentCard'
import './CategoryPage.css'

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const category = categoryId ? getCategoryById(categoryId) : undefined

  if (!category) {
    return <Navigate to="/components" replace />
  }

  const components = getComponentsByCategory(category.id)

  return (
    <div className="cat-page">
      <nav className="cat-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/components">Components</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{category.name}</span>
      </nav>

      <header className="cat-page__header">
        <h1 className="cat-page__title">{category.name}</h1>
        <p className="cat-page__desc">{category.description}</p>
        <span className="cat-page__count">
          {components.length} component{components.length !== 1 ? 's' : ''}
        </span>
      </header>

      <div className="cat-page__grid">
        {components.map((comp) => (
          <ComponentCard key={comp.slug} component={comp} />
        ))}
      </div>

      <section className="cat-page__other" aria-label="Other categories">
        <h2>Other Categories</h2>
        <div className="cat-page__other-list">
          {categories
            .filter((c) => c.id !== category.id)
            .map((c) => (
              <Link key={c.id} to={`/category/${c.id}`} className="cat-page__other-link">
                <span>{c.name}</span>
                <span className="cat-page__other-count">{c.count}</span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
