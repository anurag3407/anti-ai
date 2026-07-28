import './TextInput.css'

export default function TextInput() {
  return (
    <div className="tin">
      <label className="tin__label" htmlFor="email">
        Email address
      </label>
      <input
        id="email"
        type="email"
        className="tin__input"
        placeholder="you@example.com"
      />
      <p className="tin__hint">We'll never share your email.</p>
    </div>
  )
}
