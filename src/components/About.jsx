import './About.css'

export default function About() {
  return (
    <section id="nosotros" className="about">
      <div className="container about__inner">
        <div>
          <p className="eyebrow">Nuestro taller</p>
          <h2 className="section-title">Tres generaciones en un mismo mostrador.</h2>
        </div>
        <p className="about__text">
          Vicar nació en Tacuarembó como una joyería de barrio y hoy sigue
          siéndolo: atendemos nosotros mismos, conocemos a cada cliente y
          elegimos cada pieza que entra al local. Trabajamos plata 925
          certificada, cuchillería artesanal y mates de alpaca y cuero,
          siempre con el mismo criterio: que la pieza dure más que la moda.
        </p>
      </div>
    </section>
  )
}
