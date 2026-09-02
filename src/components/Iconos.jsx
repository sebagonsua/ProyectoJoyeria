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

/* Redes sociales — marcas oficiales, en silueta llena */
export const Instagram = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.81 3.81 0 0 1-1.38-.9 3.81 3.81 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14c-.3.76-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.13-1.38a5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Z" />
    <path d="M12 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
    <circle cx="18.41" cy="5.59" r="1.44" />
  </svg>
)

export const TikTok = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1 0-5.18c.27 0 .52.04.76.12v-3.2a5.72 5.72 0 0 0-.76-.05A5.72 5.72 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.29 4.29 0 0 1-3.24-1.48Z" />
  </svg>
)

export const Facebook = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z" />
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
