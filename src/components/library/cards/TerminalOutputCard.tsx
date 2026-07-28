import './TerminalOutputCard.css'

export default function TerminalOutputCard() {
  return (
    <div className="toc">
      <div className="toc__header">
        <span className="toc__dot toc__dot--red" />
        <span className="toc__dot toc__dot--yellow" />
        <span className="toc__dot toc__dot--green" />
        <span className="toc__title">build.log</span>
      </div>
      <div className="toc__body">
        <p className="toc__line"><span className="toc__prompt">$</span> npm run build</p>
        <p className="toc__line toc__line--dim">✓ Compiled successfully in 2.4s</p>
        <p className="toc__line toc__line--dim">✓ Bundle size: 142kb (gzipped)</p>
        <p className="toc__line toc__line--success">Build complete. Ready to deploy.</p>
      </div>
    </div>
  )
}
