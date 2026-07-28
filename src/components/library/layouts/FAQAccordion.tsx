import { useState } from 'react'
import './FAQAccordion.css'

const faqs = [
  { q: 'How long does a project take?', a: 'Most projects run 6-12 weeks depending on scope. We define timeline during discovery.' },
  { q: 'Do you work with startups?', a: 'Yes. About 40% of our clients are early-stage. We offer flexible engagement models.' },
  { q: 'What is your pricing model?', a: 'Fixed-scope projects are quoted upfront. Ongoing work is billed monthly with no long-term commitment.' },
  { q: 'Can we see work in progress?', a: 'Always. You get access to our project board and weekly demo calls.' },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq">
      <h2 className="faq__heading">Frequently asked</h2>
      <div className="faq__list">
        {faqs.map((item, i) => (
          <div key={i} className="faq__item">
            <button
              className="faq__question"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              <span>{item.q}</span>
              <span className={`faq__icon ${openIndex === i ? 'faq__icon--open' : ''}`}>
                +
              </span>
            </button>
            {openIndex === i && (
              <p className="faq__answer">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
