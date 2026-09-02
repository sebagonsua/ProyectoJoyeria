import { useState } from 'react'
import usePage from '../hooks/usePage'
import { Wsp, Pin, Instagram, TikTok, Facebook } from '../components/Iconos'
import { wspLink } from '../data/productos'

const ASUNTOS = [
  ['joyeria', 'Consulta sobre joyería'],
  ['relojes', 'Relojes'],
  ['matrices', 'Matricería y grabado'],
  ['cuchillos', 'Cuchillería artesanal'],
  ['mates', 'Mates y bombillas'],
  ['termos', 'Termos y lapiceras'],
  ['billeteras', 'Billeteras'],
  ['medida', 'Pedido a medida'],
  ['arreglo', 'Arreglo o restauración'],
  ['otro', 'Otro'],
]

const LOCALES = [
  {
    ciudad: 'Tacuarembó',
    nombre: 'Casa central',
    direccion: '25 de Mayo 381',
    telefono: '092 626 623',
    horario: 'Lun–Vie 9:00–19:00 · Sáb 9:00–13:00',
    mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('25 de Mayo 381, Tacuarembó, Uruguay'),
    embed: 'https://www.google.com/maps?q=' + encodeURIComponent('25 de Mayo 381, Tacuarembó, Uruguay') + '&z=16&output=embed',
  },
  {
    ciudad: 'Montevideo',
    nombre: 'Showroom',
    direccion: 'Canelones 1216',
    telefono: '+598 2900 5678',
    horario: 'Lun–Vie 9:30–19:30 · Sáb 10:00–14:00',
    mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Canelones 1216, Montevideo, Uruguay'),
    embed: 'https://www.google.com/maps?q=' + encodeURIComponent('Canelones 1216, Montevideo, Uruguay') + '&z=16&output=embed',
  },
]

const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/joyeriavicar/', Ico: Instagram },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@joyeriavicar', Ico: TikTok },
  { nombre: 'Facebook', url: 'https://www.facebook.com/people/JOYER%C3%8DA-VICAR/100069444469528/', Ico: Facebook },
]

export default function Contacto() {
  usePage(
    'Contacto — Joyería Vicar | Tacuarembó y Montevideo, Uruguay',
    'Visitanos en 25 de Mayo 381, Tacuarembó, o en nuestro showroom de Canelones 1216, Montevideo. Escribinos por WhatsApp para consultas, pedidos a medida, grabados y arreglos.'
  )

  const [form, setForm] = useState({ nombre: '', asunto: '', mensaje: '' })
  const [enviado, setEnviado] = useState(false)

  const cambiar = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const enviar = (e) => {
    e.preventDefault()
    const asunto = ASUNTOS.find(([k]) => k === form.asunto)?.[1] ?? 'Consulta'
    const texto = `¡Hola! Soy ${form.nombre}.\nTema: ${asunto}.\n${form.mensaje}`
    window.open(wspLink(texto), '_blank', 'noopener')
    setEnviado(true)
  }

  return (
    <>
      <header className="con-hero contenedor">
        <p className="ceja" data-reveal>Contacto</p>
        <h1 className="titulo-sec" data-reveal style={{ '--i': 1 }}>
          <em>Hablemos.</em>
        </h1>
        <p className="sub-sec" data-reveal style={{ '--i': 2 }}>
          Sin turnos ni vueltas, escribinos o pasá por el local, que el mate está
          pronto.
        </p>
      </header>

      <div className="con-grid contenedor">
        {/* Información */}
        <div>
          <div className="con-bloque" data-reveal>
            <h2 className="con-etq">Visitanos</h2>
            <p className="con-dato">
              <strong>Tacuarembó</strong> — 25 de Mayo 381
              <br />
              <strong>Montevideo</strong> (showroom) — Canelones 1216
            </p>
          </div>

          <div className="con-bloque" data-reveal style={{ '--i': 1 }}>
            <h2 className="con-etq">Horarios</h2>
            <dl className="horarios">
              <dt>Lunes a viernes</dt>
              <dd>9:00 – 19:00</dd>
              <dt>Sábados</dt>
              <dd>9:00 – 13:00</dd>
              <dt>Domingos</dt>
              <dd>Cerrado</dd>
            </dl>
          </div>

          <div className="con-bloque" data-reveal style={{ '--i': 2 }}>
            <h2 className="con-etq">Directo</h2>
            <p className="con-dato">
              <a href="tel:+59892626623">092 626 623</a>
            </p>
          </div>

          <div className="con-bloque" data-reveal style={{ '--i': 3 }}>
            <h2 className="con-etq">Seguinos</h2>
            <ul className="redes">
              {REDES.map(({ nombre, url, Ico }) => (
                <li key={nombre}>
                  <a
                    className="red"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={nombre}
                    title={nombre}
                  >
                    <Ico s={19} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Formulario */}
        <div className="form-card" data-reveal="zoom">
          {enviado ? (
            <div className="exito" role="status">
              <svg className="exito-circulo" viewBox="0 0 84 84" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="42" cy="42" r="40" />
                <path d="M27 43.5 38 54l19-23" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3>Mensaje en camino</h3>
              <p>
                Abrimos WhatsApp con tu consulta. Si preferís, también podés
                llamarnos al 092 626 623.
              </p>
              <button className="btn btn--linea" onClick={() => setEnviado(false)}>
                <span>Enviar otra consulta</span>
              </button>
            </div>
          ) : (
            <form onSubmit={enviar}>
              <h2 className="form-titulo">Contanos qué buscás</h2>

              <div className="campo">
                <input
                  id="c-nombre"
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={cambiar}
                  placeholder=" "
                  autoComplete="name"
                  required
                />
                <label htmlFor="c-nombre">Tu nombre</label>
              </div>

              <div className="campo">
                <select
                  id="c-asunto"
                  name="asunto"
                  value={form.asunto}
                  onChange={cambiar}
                  className={form.asunto ? 'lleno' : ''}
                  required
                >
                  <option value="" disabled hidden></option>
                  {ASUNTOS.map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
                <label htmlFor="c-asunto">Tema de la consulta</label>
                <svg className="campo-flecha" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m5 9 7 7 7-7" />
                </svg>
              </div>

              <div className="campo">
                <textarea
                  id="c-mensaje"
                  name="mensaje"
                  value={form.mensaje}
                  onChange={cambiar}
                  placeholder=" "
                  rows={4}
                  required
                />
                <label htmlFor="c-mensaje">Tu mensaje</label>
              </div>

              <button type="submit" className="btn btn--oro btn-enviar">
                <Wsp /> <span>Enviar por WhatsApp</span>
              </button>
              <p className="form-nota">
                Se abre WhatsApp con tu mensaje listo para enviar — sin registros ni
                esperas. También podés llamarnos al{' '}
                <a href="tel:+59892626623">092 626 623</a>.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Ubicaciones */}
      <section className="ubis" aria-labelledby="t-ubis">
        <div className="contenedor">
          <p className="ceja" data-reveal>Dónde estamos</p>
          <h2 className="titulo-sec" id="t-ubis" data-reveal style={{ '--i': 1 }}>
            Dos locales, <em>una casa.</em>
          </h2>
          <div className="ubis-grid">
            {LOCALES.map((l, i) => (
              <article className="ubi-card" key={l.ciudad} data-reveal style={{ '--i': i }}>
                <div className="ubi-mapa">
                  <iframe
                    src={l.embed}
                    title={`Mapa — Joyería Vicar ${l.nombre}, ${l.ciudad}`}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="ubi-info">
                  <span className="ubi-ciudad">{l.ciudad}</span>
                  <h3 className="ubi-nombre">Joyería Vicar — {l.nombre}</h3>
                  <p className="ubi-dato">
                    <strong>Dirección:</strong>{' '}
                    <a
                      href={l.mapa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ubi-dir"
                    >
                      <Pin s={14} /> {l.direccion}
                    </a>
                    <br />
                    <strong>Teléfono:</strong>{' '}
                    <a href={`tel:+598${l.telefono.replace(/\D/g, '').replace(/^0/, '')}`}>
                      {l.telefono}
                    </a>
                    <br />
                    <strong>Horario:</strong> {l.horario}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
