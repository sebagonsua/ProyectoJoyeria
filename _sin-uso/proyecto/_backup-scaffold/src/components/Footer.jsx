import './Footer.css'

export default function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="container footer__inner">
        <div>
          <span className="footer__brand">Vicar</span>
          <p className="footer__addr">
            Tacuarembó, Uruguay
            <br />
            Lun a sáb · 9:00–19:00
          </p>
        </div>
        <div className="footer__contact">
          <a href="https://wa.me/59800000000" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="mailto:contacto@vicar.uy">contacto@vicar.uy</a>
        </div>
      </div>
      <div className="container">
        <p className="footer__legal">© {new Date().getFullYear()} Vicar Joyería. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
