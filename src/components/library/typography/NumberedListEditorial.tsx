import './NumberedListEditorial.css'

const items = [
  'Choose a design system that matches your brand voice.',
  'Copy the token file into your project root.',
  'Reference tokens via CSS custom properties.',
  'Override only what your brand demands.',
]

export default function NumberedListEditorial() {
  return (
    <ol className="nle">
      {items.map((item, i) => (
        <li key={i} className="nle__item">
          <span className="nle__num">{String(i + 1).padStart(2, '0')}</span>
          <span className="nle__text">{item}</span>
        </li>
      ))}
    </ol>
  )
}
