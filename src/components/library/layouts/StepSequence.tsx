import './StepSequence.css'

const steps = [
  { num: '01', title: 'Discovery', desc: 'We learn your business, users, and constraints.' },
  { num: '02', title: 'Definition', desc: 'We define scope, success metrics, and timeline.' },
  { num: '03', title: 'Design', desc: 'We prototype, test, and iterate until it works.' },
  { num: '04', title: 'Delivery', desc: 'We ship, measure, and support post-launch.' },
]

export default function StepSequence() {
  return (
    <section className="sts">
      <h2 className="sts__heading">How we work</h2>
      <div className="sts__grid">
        {steps.map((step) => (
          <div key={step.num} className="sts__step">
            <span className="sts__num">{step.num}</span>
            <h3 className="sts__title">{step.title}</h3>
            <p className="sts__desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
