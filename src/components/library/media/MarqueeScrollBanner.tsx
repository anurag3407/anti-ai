import './MarqueeScrollBanner.css'

const words = ['ANTI-AI', 'DESIGN TOKENS', 'OKLCH', 'HAND-CRAFTED', 'OPEN SOURCE', '108 COMPONENTS']

export default function MarqueeScrollBanner() {
  return (
    <div className="msb" aria-hidden="true">
      <div className="msb__track">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="msb__item">
            {w}
            <span className="msb__dot">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
