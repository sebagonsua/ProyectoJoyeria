// Sistema de reveal compartido: un solo IntersectionObserver para todo el sitio.
// Los nodos con [data-reveal] entran ocultos (CSS) y reciben .in al entrar al viewport.

let io = null

function observador() {
  if (io) return io
  io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  )
  return io
}

/** Registra todos los [data-reveal] aún no observados. Llamar al montar cada página o tras mutar el DOM. */
export function initReveal(root = document) {
  const nodos = root.querySelectorAll('[data-reveal]:not(.in):not([data-obs])')
  if (!nodos.length) return
  const o = observador()
  for (const n of nodos) {
    n.setAttribute('data-obs', '')
    o.observe(n)
  }
}
