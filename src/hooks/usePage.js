import { useEffect } from 'react'
import { initReveal } from '../lib/reveal'

/** Metadatos por página + scroll al inicio + activación del sistema de reveal. */
export default function usePage(titulo, descripcion) {
  useEffect(() => {
    document.title = titulo
    if (descripcion) {
      const m = document.querySelector('meta[name="description"]')
      if (m) m.setAttribute('content', descripcion)
    }
    window.scrollTo(0, 0)
    initReveal()
  }, [titulo, descripcion])
}
