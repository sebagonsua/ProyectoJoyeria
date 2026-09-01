import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import usePage from '../hooks/usePage'
import { initReveal } from '../lib/reveal'
import GaleriaProducto from '../components/GaleriaProducto'
import VisorFoto from '../components/VisorFoto'
import SelectorOrden from '../components/SelectorOrden'
import { Flecha, Wsp, ICONOS_CAT } from '../components/Iconos'
import { PRODUCTOS, CATEGORIAS, SUBCATEGORIAS, NOMBRE_CAT, ORDENES, ordenarProductos, precioFinal, precioNumero, esDolar, wspLink } from '../data/productos'

const KEYS = CATEGORIAS.map((c) => c.key)
const ORDEN_KEYS = ORDENES.map((o) => o.key)

export default function Productos() {
  const [params, setParams] = useSearchParams()
  const cat = KEYS.includes(params.get('cat')) ? params.get('cat') : 'todos'
  const orden = ORDEN_KEYS.includes(params.get('orden')) ? params.get('orden') : 'relevancia'

  // Segundo nivel: sólo aplica si la categoría elegida tiene subcategorías.
  const subs = SUBCATEGORIAS[cat] || null
  const subKeys = subs ? subs.map((x) => x.key) : []
  const sub = subKeys.includes(params.get('sub')) ? params.get('sub') : 'todas'

  const visibles = useMemo(() => {
    let base = cat === 'todos' ? PRODUCTOS : PRODUCTOS.filter((p) => p.cat === cat)
    if (sub !== 'todas') base = base.filter((p) => p.sub === sub)
    return ordenarProductos(base, orden)
  }, [cat, sub, orden])

  /* Título y descripción según el filtro activo. Cada categoría es una
     búsqueda distinta ("mates artesanales", "cuchillos criollos"), así que
     conviene que la pestaña y el resultado en Google digan eso y no siempre
     lo mismo. */
  const nombreCat = cat === 'todos' ? null : NOMBRE_CAT[cat]
  const nombreSub = sub === 'todas' ? null : subs?.find((x) => x.key === sub)?.label

  usePage(
    nombreSub
      ? `${nombreSub} en ${nombreCat} — Joyería Vicar | Tacuarembó, Uruguay`
      : nombreCat
        ? `${nombreCat} — Joyería Vicar | Tacuarembó, Uruguay`
        : 'Catálogo — Joyería Vicar | Tacuarembó, Uruguay',
    nombreCat
      ? `${nombreCat} en Joyería Vicar, Tacuarembó. Piezas trabajadas y grabadas en nuestro taller. Consultá por WhatsApp: hacemos envíos a todo el Uruguay.`
      : 'Joyas en oro y plata, relojes, cuchillos criollos, mates, bombillas y termos. Todo se elige, se trabaja o se graba en nuestro taller de Tacuarembó.'
  )

  /* Datos estructurados del listado. Es lo que permite que Google muestre el
     precio y la foto en el resultado de búsqueda, en vez de sólo un enlace.
     Se arma con lo que está a la vista, que es lo que Google espera. */
  useEffect(() => {
    const id = 'ld-productos'
    document.getElementById(id)?.remove()
    const conPrecio = visibles.filter((p) => precioNumero(p.precio) !== null)
    if (!conPrecio.length) return

    const datos = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: nombreCat ? `${nombreCat} — Joyería Vicar` : 'Catálogo — Joyería Vicar',
      numberOfItems: conPrecio.length,
      itemListElement: conPrecio.slice(0, 40).map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.nombre,
          description: p.desc,
          category: NOMBRE_CAT[p.cat],
          image: `https://www.joyeriavicar.com/img/${p.imgs?.[0] || p.img}-800.jpg`,
          brand: { '@type': 'Brand', name: 'Joyería Vicar' },
          offers: {
            '@type': 'Offer',
            price: precioNumero(precioFinal(p).actual),
            priceCurrency: esDolar(p.precio) ? 'USD' : 'UYU',
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'Joyería Vicar' },
          },
        },
      })),
    }

    const tag = document.createElement('script')
    tag.type = 'application/ld+json'
    tag.id = id
    tag.textContent = JSON.stringify(datos)
    document.head.appendChild(tag)

    return () => document.getElementById(id)?.remove()
  }, [visibles, nombreCat])

  // Foto ampliada: qué producto y qué ángulo se está mirando
  const [visor, setVisor] = useState(null)

  // Las cards nuevas entran con stagger al cambiar el filtro
  useEffect(() => {
    initReveal()
  }, [cat, sub, orden])

  const elegir = (key) => {
    const siguiente = new URLSearchParams(params)
    if (key === 'todos') siguiente.delete('cat')
    else siguiente.set('cat', key)
    siguiente.delete('sub') // cambiar de rubro descarta el filtro fino
    setParams(siguiente, { replace: true })
  }

  const elegirSub = (key) => {
    const siguiente = new URLSearchParams(params)
    if (key === 'todas') siguiente.delete('sub')
    else siguiente.set('sub', key)
    setParams(siguiente, { replace: true })
  }

  const elegirOrden = (key) => {
    const siguiente = new URLSearchParams(params)
    if (key === 'relevancia') siguiente.delete('orden')
    else siguiente.set('orden', key)
    setParams(siguiente, { replace: true })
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
          <div className="prod-toolbar-der">
            <SelectorOrden opciones={ORDENES} valor={orden} onCambio={elegirOrden} />
            <span className="prod-cuenta" aria-live="polite">
              {visibles.length} {visibles.length === 1 ? 'pieza' : 'piezas'}
            </span>
          </div>
        </div>

        {subs && (
          <div className="chips chips--sub" role="group" aria-label="Filtrar por tipo de pieza" data-reveal>
            <button
              className={`chip chip--sm${sub === 'todas' ? ' activo' : ''}`}
              aria-pressed={sub === 'todas'}
              onClick={() => elegirSub('todas')}
            >
              Todas
            </button>
            {subs.map(({ key, label }) => (
              <button
                key={key}
                className={`chip chip--sm${sub === key ? ' activo' : ''}`}
                aria-pressed={sub === key}
                onClick={() => elegirSub(key)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="prod-grid">
          {visibles.map((p, i) => {
            const Icono = ICONOS_CAT[p.cat]
            const { actual, original } = precioFinal(p)
            const fotos = p.imgs || (p.img ? [p.img] : [])
            return (
              <article className="prod-card" key={`${cat}-${sub}-${p.id}`} data-reveal style={{ '--i': i % 8 }}>
                <div className="prod-media">
                  {fotos.length ? (
                    <GaleriaProducto
                      fotos={fotos}
                      alt={p.nombre}
                      sizes="(max-width: 700px) 94vw, 320px"
                      onAmpliar={(ang) => setVisor({ producto: p, fotos, indice: ang, precio: actual })}
                    />
                  ) : (
                    <div className="prod-media-ph" aria-hidden="true">
                      <Icono s={44} />
                      <span>Consultá en el local</span>
                    </div>
                  )}
                  {p.descuentoPct ? (
                    <span className="prod-badge-desc">-{p.descuentoPct}%</span>
                  ) : null}
                </div>
                <div className="prod-cuerpo">
                  <h2 className="prod-nombre">{p.nombre}</h2>
                  <span className="prod-cat">{NOMBRE_CAT[p.cat]}</span>
                  <p className="prod-desc">{p.desc}</p>
                  <div className="prod-pie">
                    <span className="prod-precio-grupo">
                      <span className="prod-precio">{actual}</span>
                      {original ? <span className="prod-precio-antes">{original}</span> : null}
                    </span>
                    <a
                      className="enlace-flecha"
                      href={wspLink(`¡Hola! Me interesa: ${p.nombre} (${actual}). ¿Está disponible?`)}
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

      {visor && (
        <VisorFoto
          titulo={visor.producto.nombre}
          precio={visor.precio}
          fotos={visor.fotos}
          indice={visor.indice}
          onIndice={(i) => setVisor((v) => ({ ...v, indice: i }))}
          onCerrar={() => setVisor(null)}
        />
      )}
    </>
  )
}
