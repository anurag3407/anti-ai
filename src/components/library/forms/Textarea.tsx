import './Textarea.css'

export default function Textarea() {
  return (
    <div className="txa">
      <label className="txa__label" htmlFor="txa-demo">
        Message
      </label>
      <textarea
        id="txa-demo"
        className="txa__field"
        rows={5}
        placeholder="Write your message here…"
        defaultValue=""
      />
      <p className="txa__hint">Markdown supported. Max 2000 characters.</p>
    </div>
  )
}
