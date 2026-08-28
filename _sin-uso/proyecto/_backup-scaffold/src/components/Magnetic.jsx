import { useEffect, useRef } from 'react'

/** Efecto magnético sutil para CTAs. Solo con puntero fino y sin reduced-motion. */
export default function Magnetic({ children, fuerza = 12 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const mover = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const y = e.clientY - r.top - r.height / 2
      el.style.transform = `translate(${(x / r.width) * fuerza}px, ${(y / r.height) * fuerza}px)`
    }
    const salir = () => {
      el.style.transform = 'translate(0, 0)'
    }
    el.addEventListener('pointermove', mover)
    el.addEventListener('pointerleave', salir)
    return () => {
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerleave', salir)
    }
  }, [fuerza])

  return (
    <span className="magnetico" ref={ref}>
      {children}
    </span>
  )
}
