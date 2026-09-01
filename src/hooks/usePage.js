import { useEffect } from 'react'
import { initReveal } from '../lib/reveal'

/* Dominio público del sitio. Si algún día cambia, se cambia sólo acá
   (y en index.html, sitemap.xml y robots.txt). */
const SITIO = 'https://www.joyeriavicar.com'

/** Crea la etiqueta si no existe, y le pone el valor. */
const meta = (selector, crear, valor) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = crear()
    document.head.appendChild(el)
  }
  el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', valor)
}

/**
 * Metadatos por página + scroll al inicio + activación del sistema de reveal.
 *
 * Al ser una SPA, el <head> del index.html se comparte entre todas las rutas.
 * Si no se actualiza acá, Google ve el mismo canonical (la home) en /productos,
 * /nosotros y /contacto, y puede terminar indexando una sola página. Por eso
 * cada ruta reescribe título, descripción, canonical y las etiquetas de
 * compartir en redes.
 */
export default function usePage(titulo, descripcion) {
  useEffect(() => {
    document.title = titulo

    const url = SITIO + window.location.pathname

    if (descripcion) {
      meta('meta[name="description"]', () => {
        const m = document.createElement('meta')
        m.setAttribute('name', 'description')
        return m
      }, descripcion)

      meta('meta[property="og:description"]', () => {
        const m = document.createElement('meta')
        m.setAttribute('property', 'og:description')
        return m
      }, descripcion)
    }

    meta('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.setAttribute('rel', 'canonical')
      return l
    }, url)

    meta('meta[property="og:url"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('property', 'og:url')
      return m
    }, url)

    meta('meta[property="og:title"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('property', 'og:title')
      return m
    }, titulo)

    window.scrollTo(0, 0)
    initReveal()
  }, [titulo, descripcion])
}
