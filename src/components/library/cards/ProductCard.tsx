import './ProductCard.css'

export default function ProductCard() {
  return (
    <div className="prd">
      <div className="prd__image">
        <span className="prd__tag">New</span>
      </div>
      <div className="prd__body">
        <span className="prd__category">Lighting</span>
        <h3 className="prd__name">Arc Floor Lamp</h3>
        <div className="prd__footer">
          <span className="prd__price">$189</span>
          <button className="prd__add" aria-label="Add to cart">+</button>
        </div>
      </div>
    </div>
  )
}
