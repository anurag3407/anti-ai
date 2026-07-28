import './IndexFirstLinkList.css'

const links = [
  { title: 'Brand Identity', meta: '12 projects' },
  { title: 'Web Design', meta: '28 projects' },
  { title: 'Product Design', meta: '9 projects' },
  { title: 'Motion', meta: '7 projects' },
  { title: 'Design Systems', meta: '5 projects' },
  { title: 'Art Direction', meta: '15 projects' },
]

export default function IndexFirstLinkList() {
  return (
    <section className="ifl">
      <h2 className="ifl__heading">Capabilities</h2>
      <ul className="ifl__list">
        {links.map((link) => (
          <li key={link.title} className="ifl__item">
            <a href="#" className="ifl__link">
              <span className="ifl__title">{link.title}</span>
              <span className="ifl__meta">{link.meta}</span>
              <span className="ifl__arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
