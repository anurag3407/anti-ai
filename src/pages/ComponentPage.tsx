import { Suspense } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { getComponentBySlug, getComponentIndex, componentsRegistry } from '../data/components-registry'
import { getCategoryById } from '../data/categories'
import { componentMap } from '../components/library/component-map'
import CodeBlock from '../components/shared/CodeBlock'
import PromptBlock from '../components/shared/PromptBlock'
import './ComponentPage.css'

export default function ComponentPage() {
  const { slug } = useParams<{ slug: string }>()
  const component = slug ? getComponentBySlug(slug) : undefined

  if (!component) {
    return <Navigate to="/components" replace />
  }

  const index = getComponentIndex(component.slug)
  const prev = index > 0 ? componentsRegistry[index - 1] : null
  const next = index < componentsRegistry.length - 1 ? componentsRegistry[index + 1] : null
  const category = getCategoryById(component.category)

  // Generate a representative code sample for the component
  const codeSample = generateCodeSample(component.slug, component.name)

  return (
    <article className="comp-page">
      <nav className="comp-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/components">Components</Link>
        <span aria-hidden="true">/</span>
        {category && (
          <>
            <Link to={`/category/${category.id}`}>{category.name}</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page">{component.name}</span>
      </nav>

      <header className="comp-page__header">
        <h1 className="comp-page__title">{component.name}</h1>
        <p className="comp-page__desc">{component.description}</p>
        <div className="comp-page__meta">
          <span className="comp-page__tag">{component.category}</span>
          {component.hasStates && (
            <span className="comp-page__tag">8 states</span>
          )}
          {component.tags.map((tag) => (
            <span key={tag} className="comp-page__tag comp-page__tag--light">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="comp-page__preview" aria-label="Live preview">
        <div className="comp-page__preview-header">
          <h2>Preview</h2>
          <span className="comp-page__preview-note">
            Rendered with Editorial tokens
          </span>
        </div>
        <div className="comp-page__preview-canvas">
          <Suspense fallback={<div className="comp-page__preview-loading">Loading…</div>}>
            <LiveComponent slug={component.slug} name={component.name} />
          </Suspense>
        </div>
      </section>

      <section className="comp-page__code" aria-label="Source code">
        <h2>Source Code</h2>
        <CodeBlock code={codeSample} language="tsx" filename={`${component.slug}.tsx`} />
      </section>

      <section className="comp-page__prompt" aria-label="AI prompt">
        <h2>AI Prompt</h2>
        <p className="comp-page__prompt-intro">
          The exact prompt used to generate this component. Copy it, adapt it, make it yours.
        </p>
        <PromptBlock prompt={component.prompt} />
      </section>

      {component.hasStates && (
        <section className="comp-page__states" aria-label="Component states">
          <h2>States</h2>
          <div className="comp-page__states-grid">
            {['Default', 'Hover', 'Focus', 'Active', 'Disabled', 'Loading', 'Error', 'Success'].map(
              (state) => (
                <div key={state} className="comp-page__state-item">
                  <div className="comp-page__state-swatch" />
                  <span>{state}</span>
                </div>
              )
            )}
          </div>
        </section>
      )}

      <nav className="comp-page__pagination" aria-label="Component navigation">
        {prev ? (
          <Link to={`/components/${prev.slug}`} className="comp-page__nav-link comp-page__nav-link--prev">
            <span className="comp-page__nav-dir">← Previous</span>
            <span className="comp-page__nav-name">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/components/${next.slug}`} className="comp-page__nav-link comp-page__nav-link--next">
            <span className="comp-page__nav-dir">Next →</span>
            <span className="comp-page__nav-name">{next.name}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}

function LiveComponent({ slug, name }: { slug: string; name: string }) {
  const Comp = componentMap[slug]
  if (!Comp) {
    return <p className="comp-page__preview-label">{name}</p>
  }
  return <Comp />
}

function generateCodeSample(slug: string, name: string): string {
  const componentName = slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

  return `import './${componentName}.css'

export default function ${componentName}() {
  return (
    <div className="${slug}">
      {/* ${name} — full implementation */}
    </div>
  )
}`
}
