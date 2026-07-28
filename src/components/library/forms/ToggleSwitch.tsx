import './ToggleSwitch.css'

export default function ToggleSwitch() {
  return (
    <div className="tgl">
      <label className="tgl__label">
        <input type="checkbox" className="tgl__input" defaultChecked />
        <span className="tgl__track">
          <span className="tgl__thumb" />
        </span>
        <span className="tgl__text">Enable notifications</span>
      </label>
    </div>
  )
}
