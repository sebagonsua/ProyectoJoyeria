import { useRef } from 'react'
import { Link } from 'react-router-dom'
import usePage from '../hooks/usePage'
import useCountUp from '../hooks/useCountUp'
import Pic from '../components/Pic'
import Magnetic from '../components/Magnetic'
import { Flecha, Wsp, ICONOS_CAT } from '../components/Iconos'
import { DESTACADOS, NOMBRE_CAT, wspLink } from '../data/productos'

const MARQUEE = [
  'Joyería fina',
  'Relojes',
  'Mates',
  'Bombillas',
  'Termos Escotto',
  'Cuchillos criollos',
  'Lapiceras Parker',
  'Matricería',
]

const CHICA = '(max-width: 540px) 94vw, (max-width: 980px) 47vw, 25vw'

const BENTO = [
  { area: 'joy',  num: '01', titulo: 'Joyería fina',     img: 'anillo-sello', cat: 'joyeria',   sizes: '(max-width: 980px) 94vw, 50vw' },
  { area: 'relo', num: '02', titulo: 'Relojes',          img: null,           cat: 'relojes',   sizes: CHICA },
  { area: 'mate', num: '03', titulo: 'Mates',            img: null,           cat: 'mates',     sizes: CHICA },
  { area: 'bomb', num: '04', titulo: 'Bombillas',        img: 'bombillas',    cat: 'bombillas', sizes: '(max-width: 540px) 94vw, (max-width: 980px) 94vw, 50vw' },
  { area: 'term', num: '05', titulo: 'Termos Escotto',   img: 'termo-trio',   cat: 'termos',    sizes: CHICA },
  { area: 'cuch', num: '06', titulo: 'Cuchillería',      img: null,           cat: 'cuchillos', sizes: CHICA },
  { area: 'lapi', num: '07', titulo: 'Lapiceras Parker', img: 'parker-duo',   cat: 'lapiceras', sizes: CHICA },
  { area: 'matr', num: '08', titulo: 'Matricería',       img: 'escotto',      cat: 'matrices',  sizes: CHICA },
]

const SERVICIOS = [
  { num: '01', tit: 'Piezas a medida',          desc: 'Diseñamos y fabricamos la joya que imaginás: alianzas, sellos, regalos únicos.' },
  { num: '02', tit: 'Grabados personalizados',  desc: 'Nombres, fechas y dedicatorias sobre joyas, cuchillos, mates y lapiceras.' },
  { num: '03', tit: 'Restauración y arreglos',  desc: 'Devolvemos la vida a las piezas de siempre: soldaduras, pulidos, engarces.' },
  { num: '04', tit: 'Regalos empresariales',    desc: 'Termos, lapiceras y sets grabados para tu empresa o evento, con atención directa.' },
]

function Stat({ fin, prefijo = '', sufijo = '', etiqueta }) {
  const [ref, val] = useCountUp(fin)
  return (
    <div className="stat" ref={ref}>
      <span className="stat-num">
        {prefijo && <sup>{prefijo}</sup>}
        {val.toLocaleString('es-UY')}
        {sufijo}
      </span>
      <span className="stat-etq">{etiqueta}</span>
    </div>
  )
}

export default function Home() {
  const destaRef = useRef(null)
  const desplazarDesta = (dir) => {
    const pista = destaRef.current
    if (!pista) return
    const tarjeta = pista.querySelector('.desta-card')
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 24 : pista.clientWidth * 0.8
    pista.scrollBy({ left: dir * paso, behavior: 'smooth' })
  }

  usePage(
    'Joyería Vicar — Joyas, relojes, cuchillos criollos y mates | Tacuarembó, Uruguay',
    'El joyero del pueblo desde 2006. Joyas en oro y plata, relojes, matricería y grabado, cuchillos criollos, mates, bombillas, termos Escotto y lapiceras Parker en Tacuarembó, Uruguay.'
  )

  return (
    <>
      {/* ══ HERO — video a pantalla completa ══ */}
      <section className="hero hero--video" aria-label="Joyería Vicar">
        <video
          className="hero-video"
          src="/video_anillo.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <button
          className="hero-bajar"
          onClick={() => {
            const destino = document.querySelector('.colecciones-cab') || document.body
            destino.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
          aria-label="Bajar para ver el contenido"
        >
          <span className="hero-bajar-txt">Conocé más</span>
          <span className="hero-bajar-flecha" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 4v14m0 0l-6-6m6 6l6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </section>

      {/* ══ COLECCIONES (bento) ══ */}
      <section className="colecciones contenedor" aria-labelledby="t-colecciones">
        <div className="colecciones-cab">
          <div>
            <p className="ceja" data-reveal>Nuestro mundo</p>
            <h2 className="titulo-sec" id="t-colecciones" data-reveal style={{ '--i': 1 }}>
              Ocho oficios, <em>una casa.</em>
            </h2>
          </div>
          <Link to="/productos" className="enlace-flecha" data-reveal style={{ '--i': 2 }}>
            Ver todo <Flecha />
          </Link>
        </div>

        <div className="bento">
          {BENTO.map((b, i) => (
            <Link
              key={b.area}
              to={`/productos?cat=${b.cat}`}
              className={`bento-panel bento-panel--${b.area}`}
              data-reveal="zoom"
              style={{ '--i': i }}
            >
              <div className={`bento-fondo${b.img ? '' : ' bento-fondo--ph'}`}>
                {b.img ? (
                  <Pic nombre={b.img} alt="" sizes={b.sizes} />
                ) : (
                  <span className="bento-ph-ico" aria-hidden="true">
                    {(() => {
                      const Ico = ICONOS_CAT[b.cat]
                      return <Ico s={72} />
                    })()}
                  </span>
                )}
              </div>
              <div className="bento-velo" aria-hidden="true" />
              <div className="bento-marco" aria-hidden="true" />
              <div className="bento-cuerpo">
                <span className="bento-num">{b.num}</span>
                <h3 className="bento-titulo">{b.titulo}</h3>
                <span className="bento-enlace">
                  Explorar <Flecha s={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══ BANDA HISTORIA (parallax) ══ */}
      <section className="banda" aria-labelledby="t-historia">
        <div className="banda-fondo">
          <Pic
            nombre="tacuarembo"
            alt=""
            anchos={[960, 1600]}
            sizes="100vw"
            className="banda-pic"
          />
        </div>
        <div className="banda-velo" aria-hidden="true" />
        <div className="contenedor" style={{ width: '100%' }}>
          <div className="banda-cuerpo">
            <p className="ceja" data-reveal>Nuestra historia</p>
            <h2 className="titulo-sec" id="t-historia" data-reveal style={{ '--i': 1 }}>
              Del norte, <em>con orgullo.</em>
            </h2>
            <p className="banda-txt" data-reveal style={{ '--i': 2 }}>
              En 2006 llegó mi padre a Tacuarembó con toda la familia y abrió las
              puertas de lo que hoy es Joyería Vicar. Hoy somos parte de las bodas,
              los cumpleaños y los mates compartidos de miles de familias del
              Uruguay profundo.
            </p>
            <div data-reveal style={{ '--i': 3 }}>
              <Link to="/nosotros" className="btn btn--linea">
                <span>Conocer la historia</span>
              </Link>
            </div>
          </div>
        </div>
        <span className="banda-pie-foto">Cerro Batoví · Tacuarembó</span>
      </section>

      {/* ══ STATS ══ */}
      <section className="stats" aria-label="Nuestra trayectoria en números">
        <div className="stats-int contenedor">
          <Stat fin={20} etiqueta="Años de oficio" />
          <Stat fin={50000} prefijo="+" etiqueta="Piezas entregadas" />
          <Stat fin={100} sufijo="%" etiqueta="Trabajo artesanal" />
        </div>
      </section>

      {/* ══ MARQUEE ══ */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-pista">
          {[0, 1].map((copia) => (
            <span className="marquee-item" key={copia}>
              {MARQUEE.map((t) => (
                <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '3.2rem' }}>
                  {t} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ══ DESTACADOS ══ */}
      <section className="destacados" aria-labelledby="t-destacados">
        <div className="colecciones-cab contenedor">
          <div>
            <p className="ceja" data-reveal>Selección del taller</p>
            <h2 className="titulo-sec" id="t-destacados" data-reveal style={{ '--i': 1 }}>
              Piezas <em>destacadas.</em>
            </h2>
          </div>
          <Link to="/productos" className="enlace-flecha" data-reveal style={{ '--i': 2 }}>
            Colección completa <Flecha />
          </Link>
        </div>

        <div className="desta-wrap">
          <button
            type="button"
            className="desta-flecha desta-flecha--izq"
            onClick={() => desplazarDesta(-1)}
            aria-label="Ver piezas anteriores"
          >
            <Flecha s={16} />
          </button>

          <div className="desta-pista" data-reveal ref={destaRef}>
            {DESTACADOS.map((p) => (
              <Link to={`/productos?cat=${p.cat}`} className="desta-card" key={p.id}>
                <div className="desta-media">
                  <Pic nombre={p.img} alt={p.nombre} sizes="(max-width: 700px) 70vw, 330px" />
                </div>
                <div className="desta-cuerpo">
                  <div>
                    <span className="desta-nombre">{p.nombre}</span>
                    <span className="desta-cat">{NOMBRE_CAT[p.cat]}</span>
                  </div>
                  <span className="desta-precio">{p.precio}</span>
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="desta-flecha desta-flecha--der"
            onClick={() => desplazarDesta(1)}
            aria-label="Ver más piezas"
          >
            <Flecha s={16} />
          </button>
        </div>
        <p className="desta-hint" aria-hidden="true">— Deslizá para ver más —</p>
      </section>

      {/* ══ CITA ══ */}
      <section className="cita">
        <video
          className="cita-video"
          src="/pulliendo-bn.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="cita-velo" aria-hidden="true" />
        <span className="cita-marca" aria-hidden="true">”</span>
        <div className="contenedor">
          <blockquote className="cita-txt" data-reveal>
            Cada pieza cuenta una historia. Cada detalle es una promesa que pasa
            de generación en generación.
          </blockquote>
          <p className="cita-autor" data-reveal style={{ '--i': 1 }}>
            — Joyería Vicar · El joyero del pueblo
          </p>
        </div>
      </section>

      {/* ══ SERVICIOS ══ */}
      <section className="servicios contenedor" aria-labelledby="t-servicios">
        <p className="ceja" data-reveal>Hecho para vos</p>
        <h2 className="titulo-sec" id="t-servicios" data-reveal style={{ '--i': 1 }}>
          El taller <em>trabaja.</em>
        </h2>
        <div className="servicios-lista">
          {SERVICIOS.map((s, i) => (
            <Link to="/contacto" className="servicio" key={s.num} data-reveal style={{ '--i': i }}>
              <span className="servicio-num">{s.num}</span>
              <span className="servicio-cuerpo">
                <span className="servicio-tit">{s.tit}</span>
                <span className="servicio-desc">{s.desc}</span>
              </span>
              <span className="servicio-flecha" aria-hidden="true">
                <Flecha s={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ══ CTA FINAL ══ */}
      <section className="cta-final" aria-labelledby="t-cta">
        <div className="cta-fondo" aria-hidden="true">
          <img src="/joyeria.png" alt="" loading="lazy" />
        </div>
        <div className="cta-velo" aria-hidden="true" />
        <div className="contenedor">
          <p className="ceja ceja--centro" data-reveal>Visitanos</p>
          <h2 className="cta-titulo" id="t-cta" data-reveal style={{ '--i': 1 }}>
            Tu próxima pieza <em>te está esperando.</em>
          </h2>
          <p className="cta-sub" data-reveal style={{ '--i': 2 }}>
            25 de Mayo 381, centro de Tacuarembó — o escribinos y te asesoramos
            sin compromiso.
          </p>
          <div className="cta-botones" data-reveal style={{ '--i': 3 }}>
            <Magnetic>
              <a
                className="btn btn--oro"
                href={wspLink('¡Hola! Quiero hacer una consulta sobre una pieza.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Wsp /> <span>Escribinos</span>
              </a>
            </Magnetic>
            <Link to="/contacto" className="btn btn--linea">
              <span>Cómo llegar</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
