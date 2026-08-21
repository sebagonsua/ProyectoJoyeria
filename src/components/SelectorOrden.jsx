import { useEffect, useRef, useState } from 'react'

/**
 * Menú de orden propio: el <select> nativo no se puede estilar por dentro,
 * así que abrimos un panel con la misma tipografía y hairlines doradas del sitio.
 * La opción elegida se marca con una raya de oro, el mismo recurso que usan
 * las cejas de sección.
 */
export default function SelectorOrden({ opciones, valor, onCambio }) {
  const [abierto, setAbierto] = useState(false)
  const [marcada, setMarcada] = useState(0)
  const raizRef = useRef(null)
  const botonRef = useRef(null)

  const actual = opciones.find((o) => o.key === valor) || opciones[0]

  useEffect(() => {
    if (!abierto) return
    setMarcada(Math.max(0, opciones.findIndex((o) => o.key === valor)))

    const alClicFuera = (e) => {
      if (!raizRef.current?.contains(e.target)) setAbierto(false)
    }
    document.addEventListener('mousedown', alClicFuera)
    return () => document.removeEventListener('mousedown', alClicFuera)
  }, [abierto, valor, opciones])

  const elegir = (key) => {
    onCambio(key)
    setAbierto(false)
    botonRef.current?.focus()
  }

  const alTeclear = (e) => {
    if (!abierto) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setAbierto(true)
      }
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      setAbierto(false)
      botonRef.current?.focus()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setMarcada((i) => (i + 1) % opciones.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setMarcada((i) => (i - 1 + opciones.length) % opciones.length)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      elegir(opciones[marcada].key)
    }
  }

  return (
    <div className="orden" ref={raizRef} onKeyDown={alTeclear}>
      <span className="orden-etiq" id="orden-etiq">Ordenar</span>

      <button
        type="button"
        ref={botonRef}
        className={`orden-boton${abierto ? ' es-abierto' : ''}`}
        onClick={() => setAbierto((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-labelledby="orden-etiq"
      >
        <span>{actual.label}</span>
        <svg className="orden-flecha" viewBox="0 0 12 8" width="10" height="7" aria-hidden="true">
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {abierto && (
        <ul className="orden-panel" role="listbox" aria-labelledby="orden-etiq" tabIndex={-1}>
          {opciones.map((o, i) => (
            <li key={o.key} role="none">
              <button
                type="button"
                role="option"
                aria-selected={o.key === valor}
                className={`orden-item${o.key === valor ? ' es-elegida' : ''}${i === marcada ? ' es-marcada' : ''}`}
                onMouseEnter={() => setMarcada(i)}
                onClick={() => elegir(o.key)}
              >
                <span className="orden-raya" aria-hidden="true" />
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
