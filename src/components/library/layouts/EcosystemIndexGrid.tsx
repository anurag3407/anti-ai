import './EcosystemIndexGrid.css'

const items = [
  { name: 'Core', desc: 'The foundation layer', status: 'Stable' },
  { name: 'Plugins', desc: 'Extend functionality', status: 'Stable' },
  { name: 'Themes', desc: 'Customize appearance', status: 'Beta' },
  { name: 'CLI', desc: 'Command-line tools', status: 'Stable' },
  { name: 'API', desc: 'Programmatic access', status: 'Stable' },
  { name: 'SDK', desc: 'Build integrations', status: 'Alpha' },
]

export default function EcosystemIndexGrid() {
  return (
    <section className="eig">
      <h2 className="eig__heading">Ecosystem</h2>
      <div className="eig__grid">
        {items.map((item) => (
          <a key={item.name} href="#" className="eig__card">
            <div className="eig__card-header">
              <h3 className="eig__name">{item.name}</h3>
              <span className={`eig__status eig__status--${item.status.toLowerCase()}`}>
                {item.status}
              </span>
            </div>
            <p className="eig__desc">{item.desc}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
