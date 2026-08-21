import ProductCard from './ProductCard'
import './ProductSection.css'

export default function ProductSection({ id, eyebrow, titulo, productos }) {
  return (
    <section id={id} className="product-section">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{titulo}</h2>
        <div className="rayado product-section__rayado" />

        <div className="product-section__grid">
          {productos.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>
      </div>
    </section>
  )
}
