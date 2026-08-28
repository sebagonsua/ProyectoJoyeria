import { useEffect, useRef } from 'react'

/**
 * Video real del anillo girando en loop (videoAnillo-scrub.mp4, optimizado
 * para scrubbing). Arrastrando con el mouse/dedo se controla el giro a gusto;
 * al soltar conserva la inercia del arrastre y retoma el loop solo.
 */

// Un ancho completo de arrastre ≈ una vuelta entera del anillo
const VUELTAS_POR_ANCHO = 1.2
// Fricción de la inercia al soltar (por frame)
const FRICCION = 0.94

const wrap = (t, d) => ((t % d) + d) % d

export default function VideoAnillo() {
  const videoRef = useRef(null)
  const estado = useRef({
    arrastrando: false,
    x0: 0,
    t0: 0,
    velocidad: 0, // segundos de video por ms
    ultX: 0,
    ultT: 0,
    raf: 0,
  })

  useEffect(() => {
    const video = videoRef.current
    const e = estado.current
    if (!video) return

    const segPorPx = () =>
      ((video.duration || 5) * VUELTAS_POR_ANCHO) / Math.max(video.clientWidth, 1)

    const onDown = (ev) => {
      if (!video.duration) return
      ev.preventDefault()
      cancelAnimationFrame(e.raf)
      video.pause()
      e.arrastrando = true
      e.x0 = e.ultX = ev.clientX
      e.t0 = video.currentTime
      e.ultT = performance.now()
      e.velocidad = 0
      video.setPointerCapture?.(ev.pointerId)
      video.classList.add('anillo-video--agarrado')
    }

    const onMove = (ev) => {
      if (!e.arrastrando) return
      const ahora = performance.now()
      const dt = ahora - e.ultT
      if (dt > 0) e.velocidad = ((ev.clientX - e.ultX) * segPorPx()) / dt
      e.ultX = ev.clientX
      e.ultT = ahora
      video.currentTime = wrap(e.t0 + (ev.clientX - e.x0) * segPorPx(), video.duration)
    }

    const onUp = (ev) => {
      if (!e.arrastrando) return
      e.arrastrando = false
      video.releasePointerCapture?.(ev.pointerId)
      video.classList.remove('anillo-video--agarrado')

      // Inercia: sigue girando con la velocidad del arrastre y decae
      let ult = performance.now()
      const paso = (ahora) => {
        const dt = ahora - ult
        ult = ahora
        video.currentTime = wrap(video.currentTime + e.velocidad * dt, video.duration)
        e.velocidad *= FRICCION
        // Cuando la inercia baja al ritmo natural del video, retoma el loop
        if (Math.abs(e.velocidad) > 0.0012) {
          e.raf = requestAnimationFrame(paso)
        } else {
          video.play().catch(() => {})
        }
      }
      if (Math.abs(e.velocidad) > 0.0012) e.raf = requestAnimationFrame(paso)
      else video.play().catch(() => {})
    }

    video.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(e.raf)
      video.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className="anillo-video"
      src="/videoAnillo-scrub.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      draggable={false}
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      controlsList="nodownload noplaybackrate nofullscreen"
      onContextMenu={(e) => e.preventDefault()}
      aria-label="Anillo artesanal de Joyería Vicar girando — arrastrá para rotarlo"
    />
  )
}
