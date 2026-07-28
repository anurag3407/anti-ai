import './RadioGroup.css'

const options = [
  { id: 'rg-a', label: 'System default', checked: true },
  { id: 'rg-b', label: 'Light mode', checked: false },
  { id: 'rg-c', label: 'Dark mode', checked: false },
]

export default function RadioGroup() {
  return (
    <fieldset className="rdg">
      <legend className="rdg__legend">Appearance</legend>
      <div className="rdg__list">
        {options.map((opt) => (
          <label key={opt.id} className="rdg__item">
            <input
              type="radio"
              name="appearance"
              className="rdg__input"
              id={opt.id}
              defaultChecked={opt.checked}
            />
            <span className="rdg__circle" aria-hidden="true" />
            <span className="rdg__text">{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
