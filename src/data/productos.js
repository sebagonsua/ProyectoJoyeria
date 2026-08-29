/* Catálogo — las piezas con `img` usan fotografías reales del local (public/img). */

// Número de la joyería: 092 626 623 (formato internacional para wa.me y tel:)
export const WSP_NUMERO = '59892626623'
export const TEL_INTL = '+59892626623'
export const TEL_VISIBLE = '092 626 623'

export const wspLink = (mensaje) =>
  `https://wa.me/${WSP_NUMERO}?text=${encodeURIComponent(mensaje)}`

export const CATEGORIAS = [
  { key: 'todos', label: 'Todo' },
  { key: 'joyeria', label: 'Joyería' },
  { key: 'relojes', label: 'Relojes' },
  { key: 'mates', label: 'Mates' },
  { key: 'bombillas', label: 'Bombillas' },
  { key: 'termos', label: 'Termos' },
  { key: 'cuchillos', label: 'Cuchillería' },
  { key: 'lapiceras', label: 'Lapiceras' },
  { key: 'matrices', label: 'Matricería' },
  { key: 'billeteras', label: 'Billeteras' },
]

export const NOMBRE_CAT = {
  joyeria: 'Joyería fina',
  relojes: 'Relojes',
  mates: 'Mates',
  bombillas: 'Bombillas',
  termos: 'Termos Escotto',
  cuchillos: 'Cuchillería',
  lapiceras: 'Lapiceras Parker',
  matrices: 'Matricería y grabado',
  billeteras: 'Billeteras Escotto',
}

/* Subcategorías: segundo nivel de filtro dentro de una categoría.
   Sólo las categorías presentes en este objeto muestran la segunda fila de
   chips en /productos. Para sumar una, agregá la lista acá y el campo `sub`
   en los productos correspondientes. */
export const SUBCATEGORIAS = {
  joyeria: [
    { key: 'anillos',  label: 'Anillos' },
    { key: 'alianzas', label: 'Alianzas' },
    { key: 'cadenas',  label: 'Cadenas' },
    { key: 'dijes',    label: 'Dijes' },
    { key: 'esclavas', label: 'Esclavas' },
    { key: 'aros',     label: 'Aros' },
  ],
}

/* Opciones de orden para el listado de productos. */
export const ORDENES = [
  { key: 'relevancia', label: 'Relevancia' },
  { key: 'precio-asc', label: 'Precio: menor a mayor' },
  { key: 'precio-desc', label: 'Precio: mayor a menor' },
  { key: 'descuento', label: 'Mayor descuento' },
]

/* Cotización del dólar en pesos. Se usa SÓLO para poder ordenar juntos los
   precios en pesos y en dólares; no se muestra en ningún lado. Si el dólar se
   mueve mucho, actualizá este número y el orden vuelve a quedar bien. */
export const USD_EN_PESOS = 40

/* ¿El precio está en dólares? Reconoce "U$S", "US$" y "USD". */
export const esDolar = (precio) => /u\s*\$\s*s|us\s*\$|usd/i.test(precio || '')

/* Convierte un precio mostrado ("U$S 205", "$ 4.500") al número que dice,
   sin mirar la moneda. Devuelve null si no es numérico (p. ej. "Consultar"). */
export const precioNumero = (precio) => {
  if (!precio) return null
  const limpio = precio.replace(/[^\d.,]/g, '').trim()
  if (!limpio) return null
  const normalizado = limpio.replace(/\./g, '').replace(',', '.')
  const n = parseFloat(normalizado)
  return Number.isNaN(n) ? null : n
}

/* Precio llevado a pesos, que es lo que hay que comparar al ordenar:
   sin esto "U$S 205" quedaría por debajo de "$ 4.500" siendo mucho más caro. */
export const precioComparable = (producto) => {
  const n = precioNumero(producto.precio)
  if (n === null) return null
  const conDescuento = producto.descuentoPct ? n * (1 - producto.descuentoPct / 100) : n
  return esDolar(producto.precio) ? conDescuento * USD_EN_PESOS : conDescuento
}

/* Si el producto tiene `descuentoPct` (0-100), calcula el precio final y
   devuelve también el precio original para mostrarlo tachado. Un producto
   futuro con descuento sólo necesita sumar ese campo, por ejemplo:
   { ...producto, descuentoPct: 15 } */
export const precioFinal = (p) => {
  if (!p?.descuentoPct || !p.precio) return { actual: p.precio, original: null }
  const num = precioNumero(p.precio)
  if (num === null) return { actual: p.precio, original: null }
  const prefijo = p.precio.replace(/[\d.,\s]+$/, '').trim()
  const nuevo = Math.round(num * (1 - p.descuentoPct / 100))
  const formateado = nuevo.toLocaleString('es-UY')
  return { actual: `${prefijo} ${formateado}`.trim(), original: p.precio }
}

/* Ordena una lista de productos según la clave de ORDENES.
   Los productos sin precio numérico (o sin descuento) quedan al final. */
export const ordenarProductos = (lista, criterio) => {
  if (criterio === 'precio-asc' || criterio === 'precio-desc') {
    return [...lista].sort((a, b) => {
      // Se comparan en pesos: si no, un precio en dólares parecería más barato.
      const pa = precioComparable(a)
      const pb = precioComparable(b)
      if (pa === null && pb === null) return 0
      if (pa === null) return 1
      if (pb === null) return -1
      return criterio === 'precio-asc' ? pa - pb : pb - pa
    })
  }
  if (criterio === 'descuento') {
    return [...lista].sort((a, b) => (b.descuentoPct || 0) - (a.descuentoPct || 0))
  }
  return lista
}

const LISTA = [
  // ── Joyería ──────────────────────────────────────────────
  { id: 54, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-1', 'joya-1-b', 'joya-1-c'], nombre: 'Anillo de compromiso · Plata 925', desc: 'Anillo de compromiso en plata 925 con circonia.', precio: '$ 1.590' },
  { id: 55, cat: 'joyeria', sub: 'cadenas',   img: 'joya-2',        nombre: 'Gargantilla con corazones · Oro 10k', desc: 'Gargantilla en oro 10k con dijes de corazones.', precio: '$ 17.900' },
  { id: 57, cat: 'joyeria', sub: 'cadenas',   imgs: ['joya-3', 'joya-3-b'], nombre: 'Cadena con milagrosa · Oro 10k', desc: 'Cadena en oro 10k con dije milagrosa en oro 10k. Largo 50 cm.', precio: '$ 18.900' },
  { id: 58, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-4', 'joya-4-b'], nombre: 'Anillo doble con nombre · Plata 925', desc: 'Anillo doble con nombre personalizado y costados en oro.', precio: '$ 17.900' },
  { id: 59, cat: 'joyeria', sub: 'anillos',   img: 'joya-5',        nombre: 'Anillo búho · Plata 925', desc: 'Anillo de plata 925 con búho en oro y detalles en los costados.', precio: '$ 6.500' },
  { id: 60, cat: 'joyeria', sub: 'dijes',   imgs: ['joya-6', 'joya-6-b'], nombre: 'Dije rectangular · Plata 925', desc: 'Dije rectangular en plata 925 con contra aro de diamante.', precio: '$ 2.900' },
  { id: 61, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-7', 'joya-7-b', 'joya-7-c'], nombre: 'Anillo cinta policía · Plata 925', desc: 'Anillo cinta en plata 925 de policía, con detalles en oro.', precio: '$ 6.500' },
  { id: 62, cat: 'joyeria', sub: 'dijes',   img: 'joya-8',        nombre: 'Dije rectangular con iniciales · Oro 10k', desc: 'Dije en oro 10k rectangular, con iniciales personalizadas.', precio: '$ 26.000' },
  { id: 63, cat: 'joyeria', sub: 'dijes',   img: 'joya-9',        nombre: 'Dije de cruz · Plata', desc: 'Dije de cruz en plata, 18 mm.', precio: '$ 1.890' },
  { id: 64, cat: 'joyeria', sub: 'dijes',   img: 'joya-10',       nombre: 'Dije San Jorge · Plata', desc: 'Dije San Jorge en plata, 15 mm.', precio: '$ 1.990' },
  { id: 86, cat: 'joyeria', sub: 'dijes',   imgs: ['joya-23', 'joya-23-b'], nombre: 'Dije Padre Pío · Plata 925', desc: 'Dije Padre Pío en plata 925, 19 mm.', precio: '$ 1.999' },
  { id: 65, cat: 'joyeria', sub: 'aros',   img: 'joya-11',       nombre: 'Aros de bebé línea Ch · Oro 18k', desc: 'Aros de bebé línea Ch, perno de oro 18k con garantía. Varios modelos: circonias, perla mallorca y toda perla.', precio: '$ 3.900' },
  { id: 68, cat: 'joyeria', sub: 'alianzas',   imgs: ['joya-13', 'joya-13-b'], nombre: 'Alianzas 4 mm · Oro 10k', desc: 'Alianzas en oro 10k de 4 mm, con grabado incluido.', precio: 'Consultar' },
  { id: 69, cat: 'joyeria', sub: 'anillos',   img: 'joya-14',       nombre: 'Anillo maestra · Plata 925', desc: 'Anillo maestra en plata 925 con bordes en oro.', precio: '$ 7.500' },
  { id: 70, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-15', 'joya-15-b', 'joya-15-c'], nombre: 'Anillo de mesa · Plata 925', desc: 'Anillo de mesa en plata 925 y oro 10k.', precio: '$ 5.500' },
  { id: 71, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-16', 'joya-16-b', 'joya-16-c'], nombre: 'Anillo policía macizo · Plata 925', desc: 'Anillo de policía macizo con antorcha, en plata 925 y oro 10k.', precio: '$ 6.900' },
  { id: 72, cat: 'joyeria', sub: 'alianzas',   imgs: ['joya-17', 'joya-17-b'], nombre: 'Alianzas bicolor · Plata 925', desc: 'Alianzas bicolor en plata 925 y oro 10k.', precio: '$ 6.900' },
  { id: 75, cat: 'joyeria', sub: 'esclavas',   img: 'joya-18',       nombre: 'Esclava martillada · Plata 925', desc: 'Esclava martillada en plata 925 con inicial en oro 10k.', precio: '$ 5.500' },
  { id: 78, cat: 'joyeria', sub: 'cadenas',   imgs: ['joya-19', 'joya-19-b'], nombre: 'Juego cadena y punto de luz · Plata 925', desc: 'Cadena con punto de luz en plata 925 y circonia. Precio del juego.', precio: '$ 2.990' },
  { id: 79, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-20', 'joya-20-b', 'joya-20-c', 'joya-20-d'], nombre: 'Anillo de compromiso · Oro 10k', desc: 'Anillo de compromiso, engarce inglés con detalle gótico, en oro 10k.', precio: '$ 19.900' },
  { id: 80, cat: 'joyeria', sub: 'esclavas',   img: 'joya-21',       nombre: 'Esclava media caña · Plata 925', desc: 'Esclava media caña de 6 mm en plata 925, con dije.', precio: '$ 4.900' },
  { id: 83, cat: 'joyeria', sub: 'anillos',   imgs: ['joya-12', 'joya-12-b'], nombre: 'Anillo profesor · Plata 925', desc: 'Anillo profesor estilo alianza, en plata 925 y oro 10k.', precio: '$ 6.500' },
  { id: 85, cat: 'joyeria', sub: 'anillos',   img: 'joya-22', nombre: 'Anillo redondo con iniciales · Plata 925', desc: 'Anillo redondo en plata 925 con iniciales laterales en oro y detalle de flor.', precio: '$ 6.500' },
  // ── Relojes ──────────────────────────────────────────────
  { id: 40, cat: 'relojes',   imgs: ['reloj-1', 'reloj-1-b'], nombre: 'Reloj Orient · Nº 1',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 205' },
  { id: 41, cat: 'relojes',   imgs: ['reloj-2', 'reloj-2-b'], nombre: 'Reloj Orient · Nº 2',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 216' },
  { id: 42, cat: 'relojes',   imgs: ['reloj-3', 'reloj-3-b'], nombre: 'Reloj Orient · Nº 3',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 265' },
  { id: 43, cat: 'relojes',   imgs: ['reloj-4', 'reloj-4-b'], nombre: 'Reloj Orient · Nº 4',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 269' },
  { id: 44, cat: 'relojes',   imgs: ['reloj-5', 'reloj-5-b'], nombre: 'Reloj Orient · Nº 5',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 220' },
  { id: 45, cat: 'relojes',   imgs: ['reloj-6', 'reloj-6-b'], nombre: 'Reloj Orient · Nº 6',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 199' },
  { id: 46, cat: 'relojes',   imgs: ['reloj-7', 'reloj-7-b'], nombre: 'Reloj Orient · Nº 7',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 218' },
  { id: 47, cat: 'relojes',   imgs: ['reloj-8', 'reloj-8-b'], nombre: 'Reloj Orient · Nº 8',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 190' },
  { id: 48, cat: 'relojes',   imgs: ['reloj-9', 'reloj-9-b'], nombre: 'Reloj Orient · Nº 9',  desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 249' },
  { id: 49, cat: 'relojes',   imgs: ['reloj-10', 'reloj-10-b'], nombre: 'Reloj Orient · Nº 10', desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 210' },
  { id: 50, cat: 'relojes',   imgs: ['reloj-11', 'reloj-11-b'], nombre: 'Reloj Orient · Nº 11', desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 195' },
  { id: 51, cat: 'relojes',   imgs: ['reloj-12', 'reloj-12-b'], nombre: 'Reloj Orient · Nº 12', desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 210' },
  { id: 52, cat: 'relojes',   imgs: ['reloj-13', 'reloj-13-b'], nombre: 'Reloj Orient · Nº 13', desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 195' },
  { id: 53, cat: 'relojes',   imgs: ['reloj-14', 'reloj-14-b'], nombre: 'Reloj Orient · Nº 14', desc: 'Reloj de pulsera Orient, malla de acero. Dos ángulos de la pieza; consultá stock en el local.', precio: 'U$S 205' },
  { id: 31, cat: 'relojes',   img: null,            nombre: 'Cambio de pila y malla',        desc: 'Servicio en el momento, con herramientas de relojería propias.', precio: 'Consultar' },
  { id: 32, cat: 'relojes',   img: null,            nombre: 'Reparación de relojes',         desc: 'Diagnóstico, limpieza de máquina y ajuste. Trabajo de taller.', precio: 'Consultar' },
  // ── Matricería y grabado ─────────────────────────────────
  { id: 33, cat: 'matrices',  img: 'escotto',       nombre: 'Matriz para sello personalizado', desc: 'Tallado de matriz a medida para sellos, monogramas y escudos.', precio: 'Consultar' },
  // ── Cuchillería ──────────────────────────────────────────
  { id: 81, cat: 'cuchillos', img: 'cuchillo-2',    nombre: 'Juego cuchillo y chaira · Alpaca y oro', desc: 'Juego de cuchillo y chaira en alpaca y oro. Hoja cazador al filo, chaira Fran Wenk.', precio: '$ 14.000' },
  { id: 82, cat: 'cuchillos', img: 'cuchillo-1',    nombre: 'Cuchillo completo · Plata 900', desc: 'Cuchillo completo en plata 900 con apliques en oro 18k. Hoja forjada a mano con marca en plata 1000, botón a mano y pulido. Con garantía.', precio: '$ 40.000' },
  // ── Mates ────────────────────────────────────────────────
  { id: 73, cat: 'mates',     img: 'mate-1',        nombre: 'Mate imperial con aplique',     desc: 'Mate imperial con aplique grande y dos iniciales personalizadas.', precio: '$ 2.799' },
  { id: 84, cat: 'mates',     imgs: ['mate-2', 'mate-2-b'], nombre: 'Mate galleta · Plata 925', desc: 'Mate galleta con el escudo nacional en plata 925.', precio: '$ 3.500' },
  // ── Bombillas ────────────────────────────────────────────
  { id: 74, cat: 'bombillas', img: 'bombilla-1',    nombre: 'Bombilla de alpaca y bronce',   desc: 'Bombilla artesanal en alpaca y bronce.', precio: '$ 1.490' },
  { id: 76, cat: 'bombillas', img: 'bombilla-2',    nombre: 'Bombilla girasol · Alpaca',     desc: 'Bombilla de alpaca con cuatro iniciales en bronce y detalle girasol en el pico.', precio: '$ 1.999' },
  { id: 77, cat: 'bombillas', img: 'bombilla-3',    nombre: 'Bombilla estilo Melo · Plata 800', desc: 'Bombilla en plata 800, estilo Melo, con garantía.', precio: '$ 7.900' },
  // ── Termos ───────────────────────────────────────────────
  { id: 19, cat: 'termos',    img: 'termo-trio',    nombre: 'Termo Escotto 1 L · Rojo, negro o blanco', desc: 'Acero inoxidable de doble pared con pico cebador y manija plegable. A elección en rojo, negro o blanco. Garantía oficial Escotto.', precio: '$ 1.590' },
  // ── Lapiceras ────────────────────────────────────────────
  { id: 56, cat: 'lapiceras', img: 'lapicera-1',    nombre: 'Lapicera Parker con grabado',   desc: 'Lapicera Parker con grabado personalizado incluido.', precio: '$ 1.600' },
  // ── Billeteras ──────────────────────────────────────────
  { id: 66, cat: 'billeteras', img: 'billetera-1',  nombre: 'Billetera de cuero · Escotto', desc: 'Billetera de cuero genuino, marca Escotto.', precio: '$ 1.490' },
  { id: 67, cat: 'billeteras', img: 'billetera-2',  nombre: 'Billetera de cuero · Escotto', desc: 'Billetera de cuero genuino, marca Escotto.', precio: '$ 1.490' },
]

/* El orden de la vista "Todo" sigue siempre el orden de CATEGORIAS. */
const ORDEN_CAT = CATEGORIAS.map((c) => c.key)

export const PRODUCTOS = [...LISTA].sort(
  (a, b) => ORDEN_CAT.indexOf(a.cat) - ORDEN_CAT.indexOf(b.cat)
)

export const DESTACADOS = [79, 57, 40, 73, 81, 77].map((id) =>
  PRODUCTOS.find((p) => p.id === id)
)
