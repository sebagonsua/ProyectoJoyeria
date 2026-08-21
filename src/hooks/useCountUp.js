import { useEffect, useRef, useState } from 'react'

/** Contador animado que arranca al entrar al viewport. Respeta prefers-reduced-motion. */
export default function useCountUp(fin, duracion = 2400) {
  const ref = useRef(null)
  const hecho = useRef(false)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(fin)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || hecho.current) return
        hecho.current = true
        io.disconnect()
        let inicio = null
        const paso = (ts) => {
          if (!inicio) inicio = ts
          const p = Math.min((ts - inicio) / duracion, 1)
          setVal(Math.round((1 - Math.pow(1 - p, 4)) * fin))
          if (p < 1) requestAnimationFrame(paso)
        }
        requestAnimationFrame(paso)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [fin, duracion])

  return [ref, val]
}
