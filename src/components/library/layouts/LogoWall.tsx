import './LogoWall.css'

const logos = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne', 'Cyberdyne', 'Wonka']

export default function LogoWall() {
  return (
    <section className="lgw">
      <p className="lgw__label">Trusted by teams at</p>
      <div className="lgw__grid">
        {logos.map((logo) => (
          <div key={logo} className="lgw__item">
            <span className="lgw__name">{logo}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
