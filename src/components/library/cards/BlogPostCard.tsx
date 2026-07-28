import './BlogPostCard.css'

export default function BlogPostCard() {
  return (
    <article className="bpc">
      <div className="bpc__image" />
      <div className="bpc__body">
        <div className="bpc__meta">
          <span className="bpc__category">Engineering</span>
          <time className="bpc__date">Jun 12, 2025</time>
        </div>
        <h3 className="bpc__title">
          Why we stopped using component libraries (and built our own)
        </h3>
        <p className="bpc__excerpt">
          The tipping point came when we spent more time overriding styles
          than writing them. Here's what we learned.
        </p>
        <span className="bpc__read">8 min read</span>
      </div>
    </article>
  )
}
