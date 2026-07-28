import './Tooltip.css'

export default function Tooltip() {
  return (
    <div className="ttp">
      <span className="ttp__trigger" tabIndex={0} aria-describedby="ttp-demo">
        Hover me
      </span>
      <span className="ttp__bubble" role="tooltip" id="ttp-demo">
        Components consume design tokens via CSS custom properties.
      </span>
    </div>
  )
}
