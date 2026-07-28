import './TerminalCommandNav.css'

export default function TerminalCommandNav() {
  return (
    <nav className="tcn" aria-label="Terminal navigation">
      <div className="tcn__inner">
        <span className="tcn__prompt">$</span>
        <span className="tcn__command">
          <span className="tcn__binary">studio</span>
          {' '}
          <a href="#" className="tcn__flag">--catalog</a>
          {' '}
          <a href="#" className="tcn__flag">--voice</a>
          {' '}
          <a href="#" className="tcn__flag">--get</a>
          {' '}
          <a href="#" className="tcn__flag">--about</a>
        </span>
        <span className="tcn__cursor" aria-hidden="true" />
      </div>
    </nav>
  )
}
