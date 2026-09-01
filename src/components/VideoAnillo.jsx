import { useEffect, useRef } from 'react'

/**
 * Video del anillo girando en loop, manipulable con el mouse y con el dedo.
 *
 * Arrastrando de izquierda a derecha (o al revés) se controla el giro cuadro a
 * cuadro, como si el anillo estuviera en la mano. Al soltar conserva la inercia
 * del arrastre y retoma el loop solo.
 *
 * En el celular sólo toma el gesto cuando es claramente horizontal, así el
 * scroll vertical de la página sigue funcionando normal.
 */

// Un ancho completo de arrastre ≈ una vuelta entera del anillo
const VUELTAS_POR_ANCHO = 1.2
// Fricción de la inercia al soltar (por frame)
const FRICCION = 0.94
// Píxeles de movimiento antes de decidir si el gesto es un giro o un scroll
const UMBRAL = 8

const wrap = (t, d) => ((t % d) + d) % d

/* Una copia por tamaño de pantalla. El navegador se queda con la primera cuyo
   'media' coincide, así el celular no descarga el 1080p. Ojo: el <source> se
   evalúa una sola vez, al cargar; no cambia si después girás el teléfono. */
const FUENTES = [
  { src: '/hero-720.mp4', media: '(max-width: 900px)' },
  { src: '/hero-1080.mp4' },
]

export default function VideoAnillo({
  fuentes = FUENTES,
  className = 'anillo-video',
  etiqueta = 'Anillo artesanal de Joyería Vicar girando — arrastrá para rotarlo',
}) {
  const videoRef = useRef(null)
  const estado = useRef({
    tanteando: false, // pointer apoyado, todavía sin decidir si gira o scrollea
    arrastrando: false,
    x0: 0,
    y0: 0,
    t0: 0,
    velocidad: 0, // segundos de video por ms
    ultX: 0,
    ultT: 0,
    raf: 0,
    puntero: null,
  })

  useEffect(() => {
    const video = videoRef.current
    const e = estado.current
    if (!video) return

    const segPorPx = () =>
      ((video.duration || 5) * VUELTAS_POR_ANCHO) / Math.max(video.clientWidth, 1)

    const empezar = (ev) => {
      cancelAnimationFrame(e.raf)
      video.pause()
      e.arrastrando = true
      e.t0 = video.currentTime
      e.ultX = ev.clientX
      e.ultT = performance.now()
      e.velocidad = 0
      try {
        video.setPointerCapture(ev.pointerId)
      } catch {}
      video.classList.add('video-giro--agarrado')
    }

    const onDown = (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return
      if (!video.duration) return
      e.puntero = ev.pointerId
      e.x0 = e.ultX = ev.clientX
      e.y0 = ev.clientY
      e.velocidad = 0
      if (ev.pointerType === 'mouse') {
        // Con el mouse no hay scroll que respetar: agarra de una.
        ev.preventDefault()
        empezar(ev)
      } else {
        // Con el dedo esperamos a ver si el gesto es horizontal.
        e.tanteando = true
      }
    }

    const onMove = (ev) => {
      if (ev.pointerId !== e.puntero) return

      if (e.tanteando) {
        const dx = ev.clientX - e.x0
        const dy = ev.clientY - e.y0
        if (Math.abs(dy) > UMBRAL && Math.abs(dy) > Math.abs(dx)) {
          // Gesto vertical: es scroll, lo dejamos pasar.
          e.tanteando = false
          e.puntero = null
          return
        }
        if (Math.abs(dx) < UMBRAL) return
        e.tanteando = false
        empezar(ev)
      }

      if (!e.arrastrando) return
      if (ev.cancelable) ev.preventDefault()

      const ahora = performance.now()
      const dt = ahora - e.ultT
      if (dt > 0) e.velocidad = ((ev.clientX - e.ultX) * segPorPx()) / dt
      e.ultX = ev.clientX
      e.ultT = ahora
      video.currentTime = wrap(e.t0 + (ev.clientX - e.x0) * segPorPx(), video.duration)
    }

    const onUp = (ev) => {
      if (ev.pointerId !== e.puntero && e.puntero !== null) return
      e.tanteando = false
      e.puntero = null
      if (!e.arrastrando) return
      e.arrastrando = false
      try {
        video.releasePointerCapture(ev.pointerId)
      } catch {}
      video.classList.remove('video-giro--agarrado')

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
    video.addEventListener('pointermove', onMove)
    video.addEventListener('pointerup', onUp)
    video.addEventListener('pointercancel', onUp)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(e.raf)
      video.removeEventListener('pointerdown', onDown)
      video.removeEventListener('pointermove', onMove)
      video.removeEventListener('pointerup', onUp)
      video.removeEventListener('pointercancel', onUp)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className={`${className} video-giro`}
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
      onContextMenu={(ev) => ev.preventDefault()}
      aria-label={etiqueta}
    >
      {fuentes.map((f) => (
        <source key={f.src} src={f.src} type="video/mp4" media={f.media} />
      ))}
    </video>
  )
}
