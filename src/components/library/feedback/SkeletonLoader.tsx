import './SkeletonLoader.css'

export default function SkeletonLoader() {
  return (
    <div className="skl" aria-hidden="true">
      <div className="skl__row">
        <span className="skl__circle" />
        <div className="skl__lines">
          <span className="skl__line skl__line--short" />
          <span className="skl__line skl__line--xs" />
        </div>
      </div>
      <span className="skl__line skl__line--full" />
      <span className="skl__line skl__line--full" />
      <span className="skl__line skl__line--med" />
    </div>
  )
}
