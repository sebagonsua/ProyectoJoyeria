import { useEffect, useRef } from 'react'
import Pic from './Pic'
import useDeslizar from '../hooks/useDeslizar'

/** Visor a pantalla completa: amplía la foto del producto y recorre sus ángulos. */
export default function VisorFoto({ titulo, precio, fotos, indice, onIndice, onCerrar }) {
  const cajaRef = useRef(null)
  const varias = fotos.length > 1

  const mover = (paso) => onIndice((indice + paso + fotos.length) % fotos.length)

  const deslizar = useDeslizar({
    alIzquierda: () => varias && mover(1),
    alDerecha: () => varias && mover(-1),
  })

  useEffect(() => {
    const alTeclear = (e) => {
      if (e.key === 'Escape') onCerrar()
      if (!varias) return
      if (e.key === 'ArrowRight') onIndice((indice + 1) % fotos.length)
      if (e.key === 'ArrowLeft') onIndice((indice - 1 + fotos.length) % fotos.length)
    }
    document.addEventListener('keydown', alTeclear)
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    cajaRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', alTeclear)
      document.body.style.overflow = previo
    }
  }, [indice, fotos.length, varias, onIndice, onCerrar])

  return (
    <div
      className="visor"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
      onClick={onCerrar}
    >
      <button type="button" className="visor-cerrar" onClick={onCerrar} aria-label="Cerrar">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>

      <figure className="visor-caja" ref={cajaRef} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className="visor-foto" {...deslizar.props}>
          <Pic
            nombre={fotos[indice]}
            alt={titulo}
            anchos={[480, 800, 1200]}
            sizes="(max-width: 900px) 92vw, 680px"
            eager
          />

          {varias && (
            <>
              <button
                type="button"
                className="visor-paso visor-paso--antes"
                onClick={() => mover(-1)}
                aria-label="Foto anterior"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className="visor-paso visor-paso--luego"
                onClick={() => mover(1)}
                aria-label="Foto siguiente"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>

        <figcaption className="visor-pie">
          <span className="visor-titulo">{titulo}</span>
          <span className="visor-precio">{precio}</span>
        </figcaption>

        {varias && (
          <div className="visor-angulos" role="group" aria-label="Ángulo de la foto">
            {fotos.map((nombre, i) => (
              <button
                key={nombre}
                type="button"
                className={`galeria-angulo${i === indice ? ' es-activa' : ''}`}
                onClick={() => onIndice(i)}
                aria-pressed={i === indice}
                aria-label={i === 0 ? 'Ver de frente' : `Ver ángulo ${i + 1}`}
              />
            ))}
            <span className="visor-cuenta" aria-hidden="true">
              {indice + 1} / {fotos.length}
            </span>
          </div>
        )}
      </figure>
    </div>
  )
}
