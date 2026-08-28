/* Catálogo — las piezas con `img` usan fotografías reales del local (public/img). */

export const WSP_NUMERO = '59899123456'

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
}

const LISTA = [
  // ── Joyería ──────────────────────────────────────────────
  { id: 1,  cat: 'joyeria',   img: 'anillo-oro',    nombre: 'Anillo solitario · Oro 18k',    desc: 'Elegancia atemporal en oro amarillo. Talla adaptable en nuestro taller.', precio: '$ 4.500' },
  { id: 2,  cat: 'joyeria',   img: 'anillo-sello',  nombre: 'Anillo sello · Plata 925',      desc: 'Plata maciza trabajada a mano, con grabado personalizado incluido.', precio: '$ 2.400' },
  { id: 3,  cat: 'joyeria',   img: 'anillo-piedra', nombre: 'Anillo con piedra · Plata',     desc: 'Montura clásica de plata rodinada con piedra facetada.', precio: '$ 2.100' },
  { id: 4,  cat: 'joyeria',   img: 'anillo-velvet', nombre: 'Anillo compromiso · Zircón',    desc: 'Cristal brillante en montura fina. En su estuche de terciopelo.', precio: '$ 2.800' },
  { id: 5,  cat: 'joyeria',   img: 'anillo-rosa',   nombre: 'Anillo rosa labrada · Plata',   desc: 'Flor cincelada artesanalmente, una pieza con alma romántica.', precio: '$ 1.900' },
  { id: 6,  cat: 'joyeria',   img: 'anillo-duo',    nombre: 'Alianzas grabadas · Par',       desc: 'Par de alianzas con grabado interior sin costo. Oro o plata.', precio: '$ 6.800' },
  { id: 7,  cat: 'joyeria',   img: 'anillo-navy',   nombre: 'Anillo piedra negra · Plata',   desc: 'Ónix profundo sobre plata 925. Sobriedad y carácter.', precio: '$ 2.300' },
  { id: 8,  cat: 'joyeria',   img: null,            nombre: 'Cadena pantera · Oro 18k',      desc: 'Cadena de 50 cm en oro amarillo con cierre reforzado.', precio: '$ 8.900' },
  // ── Relojes ──────────────────────────────────────────────
  // TODO: cargar el detalle real de cada modelo y su precio.
  { id: 30, cat: 'relojes',   img: null,            nombre: 'Reloj clásico de pulsera',      desc: 'Modelos de dama y caballero, malla de acero o cuero. Consultá stock.', precio: 'Consultar' },
  { id: 31, cat: 'relojes',   img: null,            nombre: 'Cambio de pila y malla',        desc: 'Servicio en el momento, con herramientas de relojería propias.', precio: 'Consultar' },
  { id: 32, cat: 'relojes',   img: null,            nombre: 'Reparación de relojes',         desc: 'Diagnóstico, limpieza de máquina y ajuste. Trabajo de taller.', precio: 'Consultar' },
  // ── Matricería y grabado ─────────────────────────────────
  { id: 33, cat: 'matrices',  img: 'escotto',       nombre: 'Matriz para sello personalizado', desc: 'Tallado de matriz a medida para sellos, monogramas y escudos.', precio: 'Consultar' },
  { id: 34, cat: 'matrices',  img: null,            nombre: 'Grabado sobre metal',           desc: 'Nombres, fechas y dedicatorias sobre joyas, cuchillos, mates y termos.', precio: 'Consultar' },
  { id: 35, cat: 'matrices',  img: null,            nombre: 'Troquel para medallas',         desc: 'Matriz y acuñado de medallas y distintivos para clubes y empresas.', precio: 'Consultar' },
  // ── Cuchillería ──────────────────────────────────────────
  { id: 9,  cat: 'cuchillos', img: null,            nombre: 'Cuchillo criollo clásico',      desc: 'Forjado a mano, mango de madera de quebracho blanco.', precio: '$ 1.200' },
  { id: 10, cat: 'cuchillos', img: null,            nombre: 'Cuchillo gaucho premium',       desc: 'Acero inoxidable, mango de cuero trenzado a mano.', precio: '$ 1.800' },
  { id: 11, cat: 'cuchillos', img: null,            nombre: 'Facón artesanal',               desc: 'Hoja de 25 cm, vaina de cuero vacuno repujado.', precio: '$ 2.500' },
  { id: 12, cat: 'cuchillos', img: 'escotto',       nombre: 'Pieza de colección · Escotto',  desc: 'Cuchillería artesanal de Matrices Escotto, grabada y numerada.', precio: '$ 3.500' },
  // ── Mates ────────────────────────────────────────────────
  { id: 13, cat: 'mates',     img: null,            nombre: 'Mate calabaza curado',          desc: 'Calabaza tradicional con virola de alpaca pulida.', precio: '$ 450' },
  { id: 14, cat: 'mates',     img: null,            nombre: 'Mate de lapacho torneado',      desc: 'Tallado artesanal en madera dura, interior curado.', precio: '$ 680' },
  { id: 15, cat: 'mates',     img: null,            nombre: 'Mate alpaca labrado',           desc: 'Metal trabajado con motivos criollos y florales.', precio: '$ 920' },
  // ── Bombillas ────────────────────────────────────────────
  { id: 16, cat: 'bombillas', img: 'bombillas',     nombre: 'Bombillas de alpaca · Escotto', desc: 'Bombillas artesanales seleccionadas, filtro desmontable.', precio: '$ 750' },
  { id: 36, cat: 'bombillas', img: null,            nombre: 'Bombilla pico de loro',         desc: 'La clásica de acero inoxidable, resorte reforzado y fácil limpieza.', precio: 'Consultar' },
  { id: 37, cat: 'bombillas', img: null,            nombre: 'Bombilla de alpaca labrada',    desc: 'Trabajo de cincelado a mano sobre alpaca, con filtro desmontable.', precio: 'Consultar' },
  // ── Termos ───────────────────────────────────────────────
  { id: 17, cat: 'termos',    img: 'termo-negro',   nombre: 'Termo Escotto matero · Negro',  desc: 'Acero inoxidable de doble pared, pico cebador y manija.', precio: '$ 2.600' },
  { id: 18, cat: 'termos',    img: 'termo-rojo',    nombre: 'Termo Escotto 1 L · Rojo',      desc: 'El clásico uruguayo en rojo profundo, tapón cebador.', precio: '$ 2.400' },
  { id: 19, cat: 'termos',    img: 'termo-trio',    nombre: 'Línea Escotto · Colores',       desc: 'Rojo, negro o blanco. Garantía oficial Escotto.', precio: '$ 2.400' },
  // ── Lapiceras ────────────────────────────────────────────
  { id: 20, cat: 'lapiceras', img: 'parker-set',    nombre: 'Lapicera Parker · Estuche',     desc: 'Bolígrafo Parker con estuche y bolsa de regalo.', precio: '$ 1.900' },
  { id: 21, cat: 'lapiceras', img: 'parker-duo',    nombre: 'Set escritura Parker',          desc: 'Dúo de lapiceras Parker, el regalo empresarial perfecto.', precio: '$ 2.900' },
]

/* El orden de la vista "Todo" sigue siempre el orden de CATEGORIAS. */
const ORDEN_CAT = CATEGORIAS.map((c) => c.key)

export const PRODUCTOS = [...LISTA].sort(
  (a, b) => ORDEN_CAT.indexOf(a.cat) - ORDEN_CAT.indexOf(b.cat)
)

export const DESTACADOS = [1, 5, 17, 16, 20, 4].map((id) =>
  PRODUCTOS.find((p) => p.id === id)
)
