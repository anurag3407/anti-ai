import './PullQuote.css'

export default function PullQuote() {
  return (
    <blockquote className="plq">
      <p className="plq__text">
        The goal isn't to make AI-generated UI undetectable.
        It's to make it indistinguishable from craft.
      </p>
      <cite className="plq__cite">— Anti-AI UI manifesto, §3</cite>
    </blockquote>
  )
}
