import './ProductCard.css'

export default function ProductCard({ producto }) {
  const { nombre, ley, atributos, precio, imagen } = producto

  return (
    <article className="product-card">
      <div className="product-card__media" aria-hidden={imagen ? undefined : 'true'}>
        {imagen ? (
          <img src={imagen} alt={nombre} loading="lazy" />
        ) : (
          <span className="product-card__media-mark">VR</span>
        )}
        <span className="product-card__ley">{ley}</span>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__nombre">{nombre}</h3>
        <div className="rayado product-card__rayado" />

        <ul className="product-card__atributos">
          {atributos.map((linea) => (
            <li key={linea}>{linea}</li>
          ))}
        </ul>

        <div className="product-card__footer">
          <span className="product-card__precio">{precio}</span>
          <a
            className="product-card__cta"
            href={`https://wa.me/59800000000?text=${encodeURIComponent(
              `Hola, me interesa: ${nombre} (${ley})`
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            Consultar
          </a>
        </div>
      </div>
    </article>
  )
}
