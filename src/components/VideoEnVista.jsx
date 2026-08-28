import { useEffect, useRef, useState } from 'react'

/**
 * Video decorativo de fondo que recién se descarga cuando está por entrar en
 * pantalla.
 *
 * Un <video autoPlay> normal se baja apenas carga la página, aunque esté al
 * final del todo. En el celular eso son megas gastados antes de que la persona
 * llegue a verlo, y retrasa lo que sí se está mirando. Acá el `src` se asigna
 * cuando el bloque se acerca al viewport, así el video pesa cero hasta que hace
 * falta.
 *
 * Si el navegador no soporta IntersectionObserver, carga de una — sin observer
 * el video nunca aparecería.
 */
export default function VideoEnVista({ src, className, margen = '300px' }) {
  const ref = useRef(null)
  const [cargar, setCargar] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setCargar(true)
      return
    }
    const nodo = ref.current
    if (!nodo) return

    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setCargar(true)
          obs.disconnect()
        }
      },
      { rootMargin: margen }
    )
    obs.observe(nodo)
    return () => obs.disconnect()
  }, [margen])

  return (
    <video
      ref={ref}
      className={className}
      src={cargar ? src : undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  )
}
