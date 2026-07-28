import './StepIndicator.css'

const steps = ['Account', 'Profile', 'Billing', 'Confirm']

export default function StepIndicator() {
  const currentStep = 1 // 0-indexed, so step 2 is active

  return (
    <nav className="sti" aria-label="Progress">
      <ol className="sti__list">
        {steps.map((step, i) => (
          <li
            key={step}
            className={`sti__step ${
              i < currentStep ? 'sti__step--done' :
              i === currentStep ? 'sti__step--active' : ''
            }`}
            aria-current={i === currentStep ? 'step' : undefined}
          >
            <span className="sti__marker">
              {i < currentStep ? '✓' : i + 1}
            </span>
            <span className="sti__label">{step}</span>
            {i < steps.length - 1 && (
              <span className="sti__connector" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
