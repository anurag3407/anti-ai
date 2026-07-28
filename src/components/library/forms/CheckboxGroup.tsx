import './CheckboxGroup.css'

const items = [
  { id: 'cb-a', label: 'Typography scale', checked: true },
  { id: 'cb-b', label: 'Color tokens', checked: true },
  { id: 'cb-c', label: 'Spacing system', checked: false },
  { id: 'cb-d', label: 'Motion tokens', checked: false },
]

export default function CheckboxGroup() {
  return (
    <fieldset className="cbg">
      <legend className="cbg__legend">Include in export</legend>
      <div className="cbg__list">
        {items.map((item) => (
          <label key={item.id} className="cbg__item">
            <input
              type="checkbox"
              className="cbg__input"
              id={item.id}
              defaultChecked={item.checked}
            />
            <span className="cbg__box" aria-hidden="true" />
            <span className="cbg__text">{item.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
