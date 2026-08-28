/* Iconografía propia de línea fina — un solo lenguaje visual, 0 dependencias. */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const Flecha = ({ s = 14 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" className="fl">
    <path d="M3.5 12h16M13.5 6 19.5 12 13.5 18" />
  </svg>
)

export const Wsp = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
)

export const Pin = ({ s = 22 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24">
    <path d="M12 21.5S5 14.9 5 9.8a7 7 0 1 1 14 0c0 5.1-7 11.7-7 11.7Z" />
    <circle cx="12" cy="9.8" r="2.6" />
  </svg>
)

/* Categorías — línea fina 40px */
export const IcoAnillo = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <circle cx="12" cy="14.2" r="6.2" />
    <path d="m9.6 5.6 2.4-3 2.4 3-2.4 2.4z" />
  </svg>
)

export const IcoCuchillo = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <path d="M13.8 4.2 20 2.5l-1.7 6.2-7.4 7.4-4.5-4.5z" />
    <path d="m6.4 15.6-3.9 3.9M8.6 17.8l-2 2" />
  </svg>
)

export const IcoMate = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <path d="M6.8 10.2c0 5.4 2.2 9.6 5.2 9.6s5.2-4.2 5.2-9.6c0-1.9-2.3-3.4-5.2-3.4s-5.2 1.5-5.2 3.4Z" />
    <path d="m13.4 7.4 5.2-5.2" />
    <circle cx="19.2" cy="1.8" r="0.4" />
  </svg>
)

export const IcoTermo = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <rect x="8" y="8.5" width="8" height="12.5" rx="2.2" />
    <path d="M9.6 8.5V6.2A2.4 2.4 0 0 1 12 3.8a2.4 2.4 0 0 1 2.4 2.4v2.3M8 12.4h8" />
  </svg>
)

export const IcoPluma = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <path d="M12 2.8c3.4 5.2 3.4 10.9 0 18.4-3.4-7.5-3.4-13.2 0-18.4Z" />
    <path d="M12 9v7" />
    <circle cx="12" cy="13.2" r="1.1" />
  </svg>
)

export const IcoReloj = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <circle cx="12" cy="12.6" r="6.2" />
    <path d="M12 9.4v3.2l2.2 1.6" />
    <path d="M9.2 6.6 9.6 2.6h4.8l.4 4M9.2 18.6l.4 4h4.8l.4-4" />
  </svg>
)

export const IcoMatriz = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <path d="M9.4 2.6h5.2v6.2l2.4 2.4v3.4H7v-3.4l2.4-2.4z" />
    <path d="M7 17.2h10M8.6 21h6.8" />
  </svg>
)

export const IcoBilletera = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <rect x="2.6" y="6.4" width="18.8" height="13" rx="2" />
    <path d="M2.6 10.4h18.8" />
    <rect x="14.6" y="12.4" width="5" height="3.4" rx="0.8" />
    <path d="M6.4 6.4V4.6a1.4 1.4 0 0 1 1.4-1.4h8.4a1.4 1.4 0 0 1 1.4 1.4v1.8" />
  </svg>
)

export const IcoBombilla = ({ s = 40 }) => (
  <svg {...base} width={s} height={s} viewBox="0 0 24 24" strokeWidth={1.1}>
    <path d="M18.6 2.6 8.4 12.8" />
    <path d="M9.6 11.6 5.2 16a3.1 3.1 0 0 0 0 4.4 3.1 3.1 0 0 0 4.4 0l4.4-4.4" />
    <path d="M17 1.8h3.4v3.4" />
  </svg>
)

export const ICONOS_CAT = {
  joyeria: IcoAnillo,
  relojes: IcoReloj,
  matrices: IcoMatriz,
  cuchillos: IcoCuchillo,
  mates: IcoMate,
  bombillas: IcoBombilla,
  termos: IcoTermo,
  lapiceras: IcoPluma,
  billeteras: IcoBilletera,
}
