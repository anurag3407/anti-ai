import './RangeSlider.css'

export default function RangeSlider() {
  return (
    <div className="rsl">
      <div className="rsl__header">
        <label className="rsl__label" htmlFor="rsl-demo">
          Border radius
        </label>
        <output className="rsl__value">8px</output>
      </div>
      <input
        type="range"
        id="rsl-demo"
        className="rsl__track"
        min={0}
        max={24}
        defaultValue={8}
        step={1}
      />
      <div className="rsl__marks">
        <span>0</span>
        <span>12</span>
        <span>24</span>
      </div>
    </div>
  )
}
