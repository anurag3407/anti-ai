import './LetterHero.css'

export default function LetterHero() {
  return (
    <section className="lth">
      <div className="lth__content">
        <p className="lth__greeting">Dear future collaborator,</p>
        <h1 className="lth__headline">
          We started this studio because we were tired of
          watching good ideas die in bad execution.
        </h1>
        <p className="lth__body">
          So we built a practice around craft. Around saying no to templates.
          Around treating every project like it's the only one that matters.
          Because it is.
        </p>
        <p className="lth__signoff">
          — The team at Studio
        </p>
      </div>
    </section>
  )
}
