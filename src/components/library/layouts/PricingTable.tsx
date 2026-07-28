import './PricingTable.css'

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    features: ['3 projects', '1 GB storage', 'Community support'],
    cta: 'Get started',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    features: ['Unlimited projects', '100 GB storage', 'Priority support', 'Custom domains'],
    cta: 'Start free trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: ['Everything in Pro', 'SSO / SAML', 'Dedicated support', 'SLA guarantee'],
    cta: 'Contact sales',
    featured: false,
  },
]

export default function PricingTable() {
  return (
    <section className="prt">
      <h2 className="prt__heading">Simple pricing</h2>
      <div className="prt__grid">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`prt__tier ${tier.featured ? 'prt__tier--featured' : ''}`}
          >
            <h3 className="prt__name">{tier.name}</h3>
            <div className="prt__price">
              <span className="prt__amount">{tier.price}</span>
              <span className="prt__period">{tier.period}</span>
            </div>
            <ul className="prt__features">
              {tier.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href="#" className={`prt__cta ${tier.featured ? 'prt__cta--featured' : ''}`}>
              {tier.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
