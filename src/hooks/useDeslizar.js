import { useRef } from 'react'

/**
 * Deslizar con el dedo (o arrastrando con el mouse) para pasar de foto.
 *
 * Usa Pointer Events, así que sirve igual para dedo, mouse y lápiz.
 * Sólo reacciona si el movimiento es claramente horizontal: si no, deja pasar
 * el gesto para que la página siga scrolleando normal en el celular.
 *
 * Devuelve `hubo` para poder distinguir un deslizamiento de un toque y no
 * abrir el visor sin querer al terminar de arrastrar.
 */
export default function useDeslizar({ alIzquierda, alDerecha, umbral = 40 }) {
  const inicio = useRef(null)
  const hubo = useRef(false)

  const alBajar = (e) => {
    // Sólo botón principal del mouse; el dedo y el lápiz siempre.
    if (e.pointerType === 'mouse' && e.button !== 0) return
    inicio.current = { x: e.clientX, y: e.clientY }
    hubo.current = false
  }

  const alSubir = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return

    const dx = e.clientX - desde.x
    const dy = e.clientY - desde.y

    // Movimiento corto o más vertical que horizontal: no es un deslizamiento.
    if (Math.abs(dx) < umbral || Math.abs(dx) <= Math.abs(dy)) return

    hubo.current = true
    if (dx < 0) alIzquierda?.()
    else alDerecha?.()
  }

  const cancelar = () => {
    inicio.current = null
  }

  return {
    /* Se esparce sobre el elemento que se quiere poder deslizar. */
    props: {
      onPointerDown: alBajar,
      onPointerUp: alSubir,
      onPointerCancel: cancelar,
      onPointerLeave: cancelar,
    },
    /* true si el último gesto terminó siendo un deslizamiento. */
    huboDeslizamiento: () => hubo.current,
  }
}
