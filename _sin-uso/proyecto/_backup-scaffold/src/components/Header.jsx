import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="header__brand">
          <span className="header__brand-mark">Vicar</span>
          <span className="header__brand-sub">Joyería · Tacuarembó</span>
        </a>
        <nav className="header__nav">
          <a href="#plata">Plata</a>
          <a href="#cuchillos">Cuchillos</a>
          <a href="#mates">Mates</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto" className="header__cta">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  )
}
