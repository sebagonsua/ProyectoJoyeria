import './Hero.css'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <p className="eyebrow">Tacuarembó, Uruguay · Desde el interior</p>
        <h1 className="hero__title">
          Plata que se hereda,
          <br />
          <em>oficio que no se apura.</em>
        </h1>
        <div className="rayado hero__rayado" />
        <p className="hero__lead">
          Joyería tradicional en plata 925 certificada, cuchillos artesanales
          forjados a mano y mates de alpaca y cuero. Cada pieza sale de
          Tacuarembó con el mismo cuidado con el que entra al taller.
        </p>
        <div className="hero__actions">
          <a href="#plata" className="hero__btn hero__btn--fill">
            Ver plata
          </a>
          <a href="#cuchillos" className="hero__btn">
            Ver cuchillos y mates
          </a>
        </div>
      </div>
    </section>
  )
}
