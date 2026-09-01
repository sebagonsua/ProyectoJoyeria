import usePage from '../hooks/usePage'
import Pic from '../components/Pic'

const HITOS = [
  { fecha: '2006', txt: 'Llega mi padre a Tacuarembó con toda la familia y arranca el oficio.' },
  { fecha: '2010', txt: 'La joyería se hace conocida en la ciudad, referente de confianza y buen trabajo.' },
  { fecha: '2017', txt: 'Me sumo yo al taller y empezamos a sumar herramientas para mejor terminación, máquinas láser, microfusión y nuevos cursos.' },
  { fecha: 'Hoy', txt: 'Dos locales —Tacuarembó y Montevideo— y el mismo oficio de siempre, con más tecnología.' },
]

const VALORES = [
  { num: '01', tit: 'Tradición', desc: 'Un oficio artesanal transmitido de padres a hijos desde 2006.' },
  { num: '02', tit: 'Calidad', desc: 'Oro y plata certificados, marcas elegidas y materiales seleccionados sin apuro.' },
  { num: '03', tit: 'Autenticidad', desc: 'Cada pieza lleva la identidad del Uruguay profundo: se nota en el detalle.' },
  { num: '04', tit: 'Palabra', desc: 'Acá el trato es directo y la palabra vale: te asesoramos como a un vecino.' },
]

export default function Nosotros() {
  usePage(
    'Nosotros — Joyería Vicar | Tacuarembó desde 2006',
    'La historia de Joyería Vicar: una familia que llegó a Tacuarembó en 2006 y hoy trabaja el oro, la plata y la artesanía criolla con taller propio.'
  )

  return (
    <>
      <header className="nos-hero contenedor">
        <p className="ceja ceja--centro" data-reveal>Desde 2006</p>
        <h1 className="titulo-sec" data-reveal style={{ '--i': 1 }}>
          Veinte años de <em>oficio.</em>
        </h1>
        <p className="sub-sec" data-reveal style={{ '--i': 2 }}>
          Joyería Vicar es parte del tejido de Tacuarembó: una historia de familia,
          dedicación y amor por el arte bien hecho.
        </p>
      </header>

      {/* Historia */}
      <section className="nos-historia contenedor" aria-labelledby="t-nacida">
        <div className="nos-historia-txt">
          <p className="ceja" data-reveal>La casa</p>
          <h2 className="titulo-sec" id="t-nacida" data-reveal style={{ '--i': 1 }}>
            Nacida en el corazón de <em>Tacuarembó.</em>
          </h2>
          <p data-reveal style={{ '--i': 2 }}>
            En 2006 llegó mi padre a Tacuarembó junto a toda la familia, y ahí nació
            lo que hoy es Joyería Vicar. Para 2010 el taller ya se había hecho
            conocido en la ciudad, ganado a fuerza de buen trabajo y trato cercano.
          </p>
          <p data-reveal style={{ '--i': 3 }}>
            En 2017 me sumo al oficio, y desde entonces no paramos de incorporar
            cosas nuevas: herramientas para una mejor terminación, máquinas láser,
            microfusión, cada vez más tecnología y nuevos cursos para seguir
            aprendiendo.
          </p>
          <p data-reveal style={{ '--i': 4 }}>
            Hoy, con locales en Tacuarembó y Montevideo, llevamos la esencia del
            interior y la tradición gaucha a todo el país, sin perder jamás la raíz.
          </p>
          <p className="firma" data-reveal style={{ '--i': 5 }}>
            José Escotto
          </p>
        </div>
        <div className="nos-historia-img" data-reveal="mascara">
          <div className="marco-foto">
            <Pic
              nombre="mapa-tacuarembo"
              alt="Mapa ilustrado del Uruguay con Tacuarembó destacado, donde está el taller de Joyería Vicar"
              sizes="(max-width: 900px) 94vw, 40vw"
            />
          </div>
          <div className="nos-badge">
            <strong>2006</strong>
            <span>Fundación</span>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="tline-sec" aria-labelledby="t-camino">
        <div className="contenedor">
          <p className="ceja ceja--centro" data-reveal>El camino</p>
          <h2 className="titulo-sec" id="t-camino" style={{ textAlign: 'center' }} data-reveal>
            Una historia que <em>sigue.</em>
          </h2>
          <div className="tline">
            <div className="tline-eje" aria-hidden="true" />
            {HITOS.map((h, i) => (
              <div className="tline-item" key={h.fecha}>
                <span className="tline-punto" aria-hidden="true" data-reveal="zoom" />
                <div className="tline-cuerpo" data-reveal={i % 2 ? 'der' : 'izq'}>
                  <span className="tline-fecha">{h.fecha}</span>
                  <p className="tline-txt">{h.txt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="valores contenedor" aria-labelledby="t-valores">
        <p className="ceja" data-reveal>Lo que nos guía</p>
        <h2 className="titulo-sec" id="t-valores" data-reveal style={{ '--i': 1 }}>
          Nuestros <em>valores.</em>
        </h2>
        <div className="valores-grid">
          {VALORES.map((v, i) => (
            <div className="valor" key={v.num} data-reveal style={{ '--i': i }}>
              <span className="valor-num">{v.num}</span>
              <h3 className="valor-tit">{v.tit}</h3>
              <p className="valor-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </>
  )
}
