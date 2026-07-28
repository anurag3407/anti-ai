import './ProductCardGrid.css'

const products = [
  { name: 'Desk Lamp', price: '$89', tag: 'New' },
  { name: 'Ceramic Mug', price: '$24', tag: null },
  { name: 'Notebook Set', price: '$32', tag: 'Bestseller' },
  { name: 'Pen Holder', price: '$45', tag: null },
  { name: 'Wall Clock', price: '$120', tag: null },
  { name: 'Desk Tray', price: '$56', tag: 'New' },
]

export default function ProductCardGrid() {
  return (
    <section className="pcg">
      <h2 className="pcg__heading">Shop</h2>
      <div className="pcg__grid">
        {products.map((product) => (
          <div key={product.name} className="pcg__card">
            <div className="pcg__image">
              {product.tag && (
                <span className="pcg__tag">{product.tag}</span>
              )}
            </div>
            <div className="pcg__info">
              <h3 className="pcg__name">{product.name}</h3>
              <span className="pcg__price">{product.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
