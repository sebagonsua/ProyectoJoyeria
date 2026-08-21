import { useState } from 'react'
import Pic from './Pic'
import useDeslizar from '../hooks/useDeslizar'

/**
 * Foto de producto con sus ángulos. El primer ángulo es siempre la toma de
 * frente. Se puede deslizar el dedo para pasar de foto, tocar las marcas de
 * abajo, o tocar la foto para verla en grande.
 */
export default function GaleriaProducto({ fotos, alt, sizes, onAmpliar }) {
  const [activa, setActiva] = useState(0)
  const varias = fotos.length > 1

  const mover = (paso) =>
    setActiva((i) => (i + paso + fotos.length) % fotos.length)

  const deslizar = useDeslizar({
    alIzquierda: () => varias && mover(1),
    alDerecha: () => varias && mover(-1),
  })

  return (
    <div className="galeria">
      <button
        type="button"
        className="galeria-lente"
        // Si el gesto terminó siendo un deslizamiento, no abrimos el visor.
        onClick={() => {
          if (!deslizar.huboDeslizamiento()) onAmpliar(activa)
        }}
        aria-label={`Ver ${alt} en grande`}
        {...deslizar.props}
      >
        {fotos.map((nombre, i) => (
          <span
            key={nombre}
            className={`galeria-capa${i === activa ? ' es-activa' : ''}`}
            aria-hidden={i === activa ? undefined : 'true'}
          >
            <Pic nombre={nombre} alt={i === 0 ? alt : ''} sizes={sizes} />
          </span>
        ))}

        <span className="galeria-lupa" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.4 15.4 21 21M8 10.5h5M10.5 8v5" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {varias && (
        <>
          <span className="galeria-aviso" aria-hidden="true">
            {activa + 1}/{fotos.length}
          </span>

          <div className="galeria-angulos" role="group" aria-label="Ángulo de la foto">
            {fotos.map((nombre, i) => (
              <button
                key={nombre}
                type="button"
                className={`galeria-angulo${i === activa ? ' es-activa' : ''}`}
                onClick={() => setActiva(i)}
                aria-pressed={i === activa}
                aria-label={i === 0 ? 'Ver de frente' : `Ver ángulo ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
