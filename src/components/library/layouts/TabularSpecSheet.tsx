import './TabularSpecSheet.css'

const specs = [
  { label: 'Dimensions', value: '120 × 80 × 45 mm' },
  { label: 'Weight', value: '340 g' },
  { label: 'Material', value: 'Anodized aluminum' },
  { label: 'Finish', value: 'Matte black' },
  { label: 'Warranty', value: '5 years' },
  { label: 'Origin', value: 'Made in Japan' },
]

export default function TabularSpecSheet() {
  return (
    <section className="tss">
      <h2 className="tss__title">Specifications</h2>
      <dl className="tss__list">
        {specs.map((spec) => (
          <div key={spec.label} className="tss__row">
            <dt className="tss__label">{spec.label}</dt>
            <dd className="tss__value">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
