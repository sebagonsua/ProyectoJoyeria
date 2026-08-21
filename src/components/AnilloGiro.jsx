/**
 * Anillo ilustrado en línea dorada girando 360° en loop (CSS 3D, GPU-only).
 * Es una ilustración estilizada: para un giro fotorrealista, filmá el anillo
 * real girando y lo integramos como video optimizado (ver nota en Home.jsx).
 */
export default function AnilloGiro() {
  return (
    <div className="anillo3d" aria-hidden="true">
      <div className="anillo3d-escena">
        <div className="anillo3d-tilt">
          <svg className="anillo3d-svg" viewBox="0 0 220 280" fill="none">
            <defs>
              <linearGradient id="oroGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8C6E2F" />
                <stop offset="0.5" stopColor="#E9C87B" />
                <stop offset="1" stopColor="#C8A24E" />
              </linearGradient>
            </defs>

            {/* Banda */}
            <circle cx="110" cy="176" r="64" stroke="url(#oroGrad)" strokeWidth="11" />
            {/* Brillo especular de la banda */}
            <path
              d="M 58 150 A 64 64 0 0 1 96 116"
              stroke="rgba(255,241,205,0.85)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Garras */}
            <path d="M94 118l-5 9M126 118l5 9" stroke="url(#oroGrad)" strokeWidth="3" strokeLinecap="round" />

            {/* Diamante — talla brillante estilizada */}
            <g stroke="url(#oroGrad)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
              <path d="M92 52h36" />
              <path d="M92 52 72 84h76L128 52" />
              <path d="M72 84l38 40 38-40" />
              <path d="M92 52l-9 32M128 52l9 32M90 84l20 40M130 84l-20 40" strokeWidth="1.3" opacity="0.75" />
            </g>

            {/* Destellos */}
            <path
              className="destello destello--a"
              d="M162 42l2.2 5.6L170 50l-5.8 2.4L162 58l-2.2-5.6L154 50l5.8-2.4z"
              fill="#F3E6C2"
            />
            <path
              className="destello destello--b"
              d="M64 34l1.7 4.3 4.3 1.7-4.3 1.7L64 46l-1.7-4.3L58 40l4.3-1.7z"
              fill="#E9C87B"
            />
          </svg>
        </div>
      </div>
      <div className="anillo3d-sombra" />
    </div>
  )
}
