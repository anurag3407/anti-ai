import './TextHighlightMark.css'

export default function TextHighlightMark() {
  return (
    <div className="thm">
      <p className="thm__text">
        Use <mark className="thm__mark">design tokens</mark> to keep your system consistent.
        Avoid <mark className="thm__mark thm__mark--warn">hardcoded hex values</mark> and
        prefer <mark className="thm__mark thm__mark--accent">OKLCH color space</mark> for
        perceptual uniformity.
      </p>
    </div>
  )
}
