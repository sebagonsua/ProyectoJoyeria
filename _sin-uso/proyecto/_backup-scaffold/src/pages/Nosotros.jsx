import usePage from '../hooks/usePage'
import Pic from '../components/Pic'
import { Pin } from '../components/Iconos'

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

const LOCALES = [
  {
    ciudad: 'Tacuarembó',
    nombre: 'Casa central',
    direccion: '25 de Mayo 381',
    telefono: '+598 4632 1234',
    horario: 'Lun–Vie 9:00–19:00 · Sáb 9:00–13:00',
    mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('25 de Mayo 381, Tacuarembó, Uruguay'),
    embed: 'https://www.google.com/maps?q=' + encodeURIComponent('25 de Mayo 381, Tacuarembó, Uruguay') + '&z=16&output=embed',
  },
  {
    ciudad: 'Montevideo',
    nombre: 'Showroom',
    direccion: 'Canelones 1216',
    telefono: '+598 2900 5678',
    horario: 'Lun–Vie 9:30–19:30 · Sáb 10:00–14:00',
    mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Canelones 1216, Montevideo, Uruguay'),
    embed: 'https://www.google.com/maps?q=' + encodeURIComponent('Canelones 1216, Montevideo, Uruguay') + '&z=16&output=embed',
  },
]


export default function Nosotros() {
  usePage(
    'Nosotros — Joyería Vicar | Desde 2006, tradición familiar en Tacuarembó',
    'La historia de Joyería Vicar: una familia que llegó a Tacuarembó en 2006 y hoy es referente de joyería y artesanía criolla en el Uruguay.'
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
            En 2017 me sumé yo al oficio, y desde entonces no paramos de incorporar
            cosas nuevas: herramientas para una mejor terminación, máquinas láser,
            microfusión, cada vez más tecnología y nuevos cursos para seguir
            aprendiendo.
          </p>
          <p data-reveal style={{ '--i': 4 }}>
            Hoy, con locales en Tacuarembó y Montevideo, llevamos la esencia del
            interior y la tradición gaucha a todo el país, sin perder jamás la raíz.
          </p>
        </div>
        <div className="nos-historia-img" data-reveal="mascara">
          <div className="marco-foto">
            <Pic
              nombre="anillo-duo"
              alt="Alianzas artesanales del taller de Joyería Vicar"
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

      {/* Ubicaciones */}
      <section className="ubis" aria-labelledby="t-ubis">
        <div className="contenedor">
          <p className="ceja" data-reveal>Dónde estamos</p>
          <h2 className="titulo-sec" id="t-ubis" data-reveal style={{ '--i': 1 }}>
            Dos locales, <em>una casa.</em>
          </h2>
          <div className="ubis-grid">
            {LOCALES.map((l, i) => (
              <article className="ubi-card" key={l.ciudad} data-reveal style={{ '--i': i }}>
                <div className="ubi-mapa">
                  <iframe
                    src={l.embed}
                    title={`Mapa — Joyería Vicar ${l.nombre}, ${l.ciudad}`}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="ubi-info">
                  <span className="ubi-ciudad">{l.ciudad}</span>
                  <h3 className="ubi-nombre">Joyería Vicar — {l.nombre}</h3>
                  <p className="ubi-dato">
                    <strong>Dirección:</strong>{' '}
                    <a
                      href={l.mapa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ubi-dir"
                    >
                      <Pin s={14} /> {l.direccion}
                    </a>
                    <br />
                    <strong>Teléfono:</strong> {l.telefono}
                    <br />
                    <strong>Horario:</strong> {l.horario}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
