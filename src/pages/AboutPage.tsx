import { Link } from 'react-router-dom'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <div className="about">
      <header className="about__header">
        <h1 className="about__title">About Anti-AI UI</h1>
        <p className="about__lede">
          A component library that practices what it preaches: AI-generated code
          that looks <em>made</em>, not generated.
        </p>
      </header>

      <section className="about__section">
        <h2>The Problem</h2>
        <p>
          AI-generated interfaces have a look. Purple-to-cyan gradients. Inter everywhere.
          Three-column feature grids with icon circles. Generous border-radius on everything.
          The same five hero layouts recycled across a thousand landing pages.
          It's not that AI can't design — it's that most people don't ask it to.
        </p>
      </section>

      <section className="about__section">
        <h2>The Approach</h2>
        <p>
          Every component in this library was generated with a specific, opinionated prompt.
          Not "make a navbar" — instead: "Build a newspaper masthead navigation with a large
          centered serif wordmark, thin date line, double-rule below, broadsheet energy."
          The prompt is the design brief. The code is the execution.
        </p>
        <p>
          We ship the prompt alongside the component so you can see exactly what was asked,
          adapt it, remix it, make it yours.
        </p>
      </section>

      <section className="about__section">
        <h2>Design Systems</h2>
        <p>
          Six distinct design systems, each with its own tokens, typography, and philosophy.
          Components consume CSS custom properties — switch the token file, restyle everything.
          No component is married to one aesthetic.
        </p>
        <ul className="about__principles">
          <li>OKLCH color space — perceptually uniform, no pure black or white</li>
          <li>No Tailwind — hand-written CSS to demonstrate craft</li>
          <li>Single icon library (Lucide) — never mixed</li>
          <li>8-state discipline — every interactive component ships all states</li>
          <li>Font pairing discipline — max 3 families per system</li>
          <li>No purple gradients. No Inter. No 3-column icon grids.</li>
        </ul>
      </section>

      <section className="about__section">
        <h2>Open Source</h2>
        <p>
          This project is open source. Take the components, take the prompts, take the tokens.
          Fork it, extend it, make it weirder. The goal is to raise the floor of what
          AI-generated UI looks like.
        </p>
      </section>

      <section className="about__cta">
        <Link to="/components" className="about__cta-link">
          Browse 108 components →
        </Link>
      </section>
    </div>
  )
}
