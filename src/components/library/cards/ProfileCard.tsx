import './ProfileCard.css'

export default function ProfileCard() {
  return (
    <div className="prf">
      <div className="prf__avatar">JD</div>
      <h3 className="prf__name">Jane Doe</h3>
      <p className="prf__role">Principal Designer</p>
      <p className="prf__bio">
        15 years shaping digital products. Previously at Figma, Stripe.
      </p>
      <div className="prf__links">
        <a href="#" className="prf__link">Portfolio</a>
        <a href="#" className="prf__link">LinkedIn</a>
        <a href="#" className="prf__link">Twitter</a>
      </div>
    </div>
  )
}
