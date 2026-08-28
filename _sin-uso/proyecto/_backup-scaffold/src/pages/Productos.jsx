import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import usePage from '../hooks/usePage'
import { initReveal } from '../lib/reveal'
import Pic from '../components/Pic'
import { Flecha, Wsp, ICONOS_CAT } from '../components/Iconos'
import { PRODUCTOS, CATEGORIAS, NOMBRE_CAT, wspLink } from '../data/productos'

const KEYS = CATEGORIAS.map((c) => c.key)

export default function Productos() {
  usePage(
    'Colección — Joyería Vicar | Joyas, relojes, cuchillos, mates y termos',
    'Catálogo de Joyería Vicar: joyas en oro y plata, relojes, matricería y grabado, cuchillería criolla, mates, bombillas, termos Escotto y lapiceras Parker. Tacuarembó, Uruguay.'
  )

  const [params, setParams] = useSearchParams()
  const cat = KEYS.includes(params.get('cat')) ? params.get('cat') : 'todos'

  const visibles = useMemo(
    () => (cat === 'todos' ? PRODUCTOS : PRODUCTOS.filter((p) => p.cat === cat)),
    [cat]
  )

  // Las cards nuevas entran con stagger al cambiar el filtro
  useEffect(() => {
    initReveal()
  }, [cat])

  const elegir = (key) => {
    setParams(key === 'todos' ? {} : { cat: key }, { replace: true })
  }

  return (
    <>
      <header className="prod-cab contenedor">
        <p className="ceja" data-reveal>La colección</p>
        <h1 className="titulo-sec" data-reveal style={{ '--i': 1 }}>
          Piezas con <em>historia.</em>
        </h1>
        <p className="sub-sec" data-reveal style={{ '--i': 2 }}>
          Todo lo que ves se elige, se trabaja o se graba en nuestra casa.
          ¿Buscás algo especial? Escribinos y lo hacemos a medida.
        </p>
      </header>

      <div className="contenedor">
        <div className="prod-toolbar" data-reveal>
          <div className="chips" role="group" aria-label="Filtrar por categoría">
            {CATEGORIAS.map(({ key, label }) => (
              <button
                key={key}
                className={`chip${cat === key ? ' activo' : ''}`}
                aria-pressed={cat === key}
                onClick={() => elegir(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="prod-cuenta" aria-live="polite">
            {visibles.length} {visibles.length === 1 ? 'pieza' : 'piezas'}
          </span>
        </div>

        <div className="prod-grid">
          {visibles.map((p, i) => {
            const Icono = ICONOS_CAT[p.cat]
            return (
              <article className="prod-card" key={`${cat}-${p.id}`} data-reveal style={{ '--i': i % 8 }}>
                <div className="prod-media">
                  {p.img ? (
                    <Pic nombre={p.img} alt={p.nombre} sizes="(max-width: 700px) 94vw, 320px" />
                  ) : (
                    <div className="prod-media-ph" aria-hidden="true">
                      <Icono s={44} />
                      <span>Consultá en el local</span>
                    </div>
                  )}
                </div>
                <div className="prod-cuerpo">
                  <span className="prod-cat">{NOMBRE_CAT[p.cat]}</span>
                  <h2 className="prod-nombre">{p.nombre}</h2>
                  <p className="prod-desc">{p.desc}</p>
                  <div className="prod-pie">
                    <span className="prod-precio">{p.precio}</span>
                    <a
                      className="enlace-flecha"
                      href={wspLink(`¡Hola! Me interesa: ${p.nombre} (${p.precio}). ¿Está disponible?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Consultar <Flecha s={12} />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <section className="cta-final" style={{ borderTop: '1px solid var(--linea)' }}>
        <div className="contenedor">
          <p className="ceja ceja--centro" data-reveal>A tu medida</p>
          <h2 className="cta-titulo" data-reveal style={{ '--i': 1 }}>
            ¿Buscás algo <em>único?</em>
          </h2>
          <p className="cta-sub" data-reveal style={{ '--i': 2 }}>
            Hacemos trabajos a pedido: alianzas, grabados, restauraciones y regalos
            especiales. Contanos tu idea.
          </p>
          <div className="cta-botones" data-reveal style={{ '--i': 3 }}>
            <a
              className="btn btn--oro"
              href={wspLink('¡Hola! Quiero encargar una pieza a medida.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Wsp /> <span>Pedir a medida</span>
            </a>
            <Link to="/contacto" className="btn btn--linea">
              <span>Más formas de contacto</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
