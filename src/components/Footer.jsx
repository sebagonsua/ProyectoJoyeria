import { Link } from 'react-router-dom'
import { wspLink } from '../data/productos'

const ENLACES = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Colección' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="pie">
      <Link to="/" className="pie-marca" aria-label="Vicar — volver al inicio">
        VICAR
      </Link>
      <p className="pie-lema">— el joyero del pueblo, desde 2006 —</p>

      <div className="contenedor">
        <div className="pie-grid">
          <div className="pie-col-marca">
            <img
              src="/img/vicar-marca-240.webp"
              alt="Logo de Joyería Vicar"
              width="222"
              height="240"
              style={{ width: 'auto', height: '92px' }}
              loading="lazy"
              decoding="async"
            />
            <p className="pie-blurb">
              Joyas en oro y plata, relojes, cuchillos criollos, mates, bombillas y
              termos. Artesanía con nombre propio en el corazón de Tacuarembó,
              Uruguay.
            </p>
          </div>

          <nav aria-label="Navegación del pie">
            <h3 className="pie-titulo">Recorré</h3>
            <ul className="pie-lista">
              {ENLACES.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="pie-enlace">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="pie-titulo">Visitanos</h3>
            <p className="pie-dato">
              <strong>Tacuarembó</strong>
              <br />
              25 de Mayo 381, Centro
              <br />
              +598 4632 1234
            </p>
          </div>

          <div>
            <h3 className="pie-titulo">Escribinos</h3>
            <ul className="pie-lista">
              <li>
                <a
                  className="pie-enlace"
                  href={wspLink('¡Hola! Quiero hacer una consulta.')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a className="pie-enlace" href="mailto:contacto@joyeriavicar.com.uy">
                  contacto@joyeriavicar.com.uy
                </a>
              </li>
              <li>
                <a
                  className="pie-enlace"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  className="pie-enlace"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pie-bajo">
          <span>© {new Date().getFullYear()} Joyería Vicar · Tacuarembó, Uruguay</span>
          <span>Lun–Vie 9:00–19:00 · Sáb 9:00–13:00</span>
        </div>
      </div>
    </footer>
  )
}
