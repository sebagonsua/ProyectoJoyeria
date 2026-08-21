// Micro-interacciones globales: un solo listener delegado para todo el sitio.
// El fill de los .btn nace en el punto exacto donde entra el puntero (--bx/--by).
// Con puntero grueso o sin hover el CSS usa el fallback centro-abajo.

export function initInteracciones() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  document.addEventListener(
    'pointerover',
    (e) => {
      const btn = e.target.closest?.('.btn, .nav-wsp')
      if (!btn || btn.contains(e.relatedTarget)) return
      const r = btn.getBoundingClientRect()
      btn.style.setProperty('--bx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`)
      btn.style.setProperty('--by', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
    },
    { passive: true }
  )
}
