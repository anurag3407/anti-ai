import './SplitStudio.css'

const sections = [
  {
    title: 'Strategy',
    desc: 'We start with why. Understanding your market, users, and goals before touching a pixel.',
    align: 'left' as const,
  },
  {
    title: 'Design',
    desc: 'Form follows function. Every decision is intentional, every element earns its place.',
    align: 'right' as const,
  },
  {
    title: 'Build',
    desc: 'Craft in execution. Clean code, tested components, documented decisions.',
    align: 'left' as const,
  },
]

export default function SplitStudio() {
  return (
    <section className="sps">
      {sections.map((section) => (
        <div
          key={section.title}
          className={`sps__row ${section.align === 'right' ? 'sps__row--reverse' : ''}`}
        >
          <div className="sps__content">
            <h3 className="sps__title">{section.title}</h3>
            <p className="sps__desc">{section.desc}</p>
          </div>
          <div className="sps__visual">
            <div className="sps__placeholder">Visual</div>
          </div>
        </div>
      ))}
    </section>
  )
}
