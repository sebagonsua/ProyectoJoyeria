import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Wsp } from './Iconos'
import { wspLink } from '../data/productos'

const ENLACES = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Colección' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

const WSP_HOLA = wspLink('¡Hola! Los encontré en la web de Joyería Vicar.')

export default function Navbar() {
  const [solida, setSolida] = useState(false)
  const [oculta, setOculta] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const lastY = useRef(0)
  const { pathname } = useLocation()

  // Ocultar al bajar, mostrar al subir
  useEffect(() => {
    lastY.current = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolida(y > 24)
      setOculta(y > lastY.current && y > 140)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar menú al navegar + bloquear scroll de fondo + Esc
  useEffect(() => setAbierto(false), [pathname])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', abierto)
    if (!abierto) return
    const esc = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [abierto])

  return (
    <>
      <header className={`nav ${solida ? 'nav--solida' : ''} ${oculta && !abierto ? 'nav--oculta' : ''}`}>
        <div className="anuncio" aria-hidden="true">
          <span>El joyero del pueblo</span>
        </div>
        <div className="nav-int">
          <Link to="/" className="nav-logo" aria-label="Joyería Vicar — Inicio">
            <img
              className="nav-logo-img"
              src="/img/vicar-marca-240.webp"
              alt="Joyería Vicar"
              width="222"
              height="240"
              decoding="async"
            />
          </Link>

          <nav className="nav-enlaces" aria-label="Navegación principal">
            {ENLACES.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `nav-enlace${isActive ? ' activo' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <a className="nav-wsp" href={WSP_HOLA} target="_blank" rel="noopener noreferrer">
            <Wsp /> WhatsApp
          </a>

          <button
            className={`burger${abierto ? ' abierto' : ''}`}
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span className="burger-caja">
              <span className="burger-linea" />
              <span className="burger-linea" />
            </span>
          </button>
        </div>
      </header>

      <div id="menu-movil" className={`menu-movil${abierto ? ' abierto' : ''}`} aria-hidden={!abierto}>
        <nav aria-label="Navegación móvil">
          {ENLACES.map(({ to, label }, i) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              tabIndex={abierto ? 0 : -1}
              className={({ isActive }) => `menu-movil-enlace${isActive ? ' activo' : ''}`}
            >
              <span style={{ '--i': i }}>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="menu-movil-pie">
          <span>25 de Mayo 381 · Tacuarembó</span>
          <a href={WSP_HOLA} target="_blank" rel="noopener noreferrer" tabIndex={abierto ? 0 : -1}>
            Escribinos por WhatsApp →
          </a>
        </div>
      </div>
    </>
  )
}
