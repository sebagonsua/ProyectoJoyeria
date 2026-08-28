import { Link } from 'react-router-dom'
import usePage from '../hooks/usePage'

export default function NoEncontrada() {
  usePage('Página no encontrada — Joyería Vicar')
  return (
    <section className="noe">
      <span className="noe-num">404</span>
      <h1 className="titulo-sec">
        Esta sección está <em>vacía.</em>
      </h1>
      <p className="sub-sec" style={{ textAlign: 'center' }}>
        La página que buscás no existe o cambió de lugar.
      </p>
      <Link to="/" className="btn btn--oro">
        <span>Volver al inicio</span>
      </Link>
    </section>
  )
}
