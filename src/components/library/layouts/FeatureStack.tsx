import './FeatureStack.css'

const features = [
  { title: 'Design', desc: 'Start with intent. Every element earns its place.' },
  { title: 'Build', desc: 'Ship with confidence. Tested, documented, maintained.' },
  { title: 'Scale', desc: 'Grow without breaking. Architecture that compounds.' },
]

export default function FeatureStack() {
  return (
    <section className="fsk">
      {features.map((f, i) => (
        <div key={f.title} className="fsk__item">
          <div className="fsk__sticky">
            <span className="fsk__number">0{i + 1}</span>
            <h3 className="fsk__title">{f.title}</h3>
            <p className="fsk__desc">{f.desc}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
