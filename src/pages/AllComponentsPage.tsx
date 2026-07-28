import { useState, useMemo } from 'react'
import { componentsRegistry } from '../data/components-registry'
import { categories } from '../data/categories'
import ComponentCard from '../components/shared/ComponentCard'
import './AllComponentsPage.css'

export default function AllComponentsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return componentsRegistry.filter((comp) => {
      const matchesCategory = activeCategory === 'all' || comp.category === activeCategory
      const matchesSearch =
        search === '' ||
        comp.name.toLowerCase().includes(search.toLowerCase()) ||
        comp.description.toLowerCase().includes(search.toLowerCase()) ||
        comp.tags.some((t) => t.includes(search.toLowerCase()))
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  return (
    <div className="all-comp">
      <header className="all-comp__header">
        <h1 className="all-comp__title">All Components</h1>
        <p className="all-comp__subtitle">
          {componentsRegistry.length} components across {categories.length} categories.
          Each ships with source code and the AI prompt that produced it.
        </p>
      </header>

      <div className="all-comp__controls">
        <input
          type="search"
          className="all-comp__search"
          placeholder="Search components..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search components"
        />
        <div className="all-comp__filters" role="tablist" aria-label="Filter by category">
          <button
            className={`all-comp__filter ${activeCategory === 'all' ? 'all-comp__filter--active' : ''}`}
            onClick={() => setActiveCategory('all')}
            role="tab"
            aria-selected={activeCategory === 'all'}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`all-comp__filter ${activeCategory === cat.id ? 'all-comp__filter--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              role="tab"
              aria-selected={activeCategory === cat.id}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <p className="all-comp__count" aria-live="polite">
        {filtered.length} component{filtered.length !== 1 ? 's' : ''}
      </p>

      <div className="all-comp__grid">
        {filtered.map((comp) => (
          <ComponentCard key={comp.slug} component={comp} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="all-comp__empty">
          <p>No components match your search.</p>
        </div>
      )}
    </div>
  )
}
