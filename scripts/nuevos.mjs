/**
 * Procesa las fotos nuevas del catálogo.
 *
 *   npm run nuevos            → procesa todo lo que falte
 *   npm run nuevos joyeria    → sólo esa categoría
 *
 * Cómo funciona
 * -------------
 * Recorre /fotos-productos/<Categoria>/<Producto N>/ y, por cada carpeta que
 * tenga fotos sin procesar, genera en /public/img las versiones optimizadas
 * que usa el sitio y te imprime la línea lista para pegar en
 * src/data/productos.js.
 *
 * Vos sólo tenés que:
 *   1. Crear la carpeta del producto (ej. fotos-productos/Joyeria/Joya 22)
 *   2. Poner adentro las fotos, en el orden que quieras que se vean
 *   3. Correr `npm run nuevos`
 *   4. Copiar la línea que imprime a src/data/productos.js y completar
 *      nombre, desc, precio y sub.
 *
 * El nombre del archivo original no importa: se renombra solo según la
 * carpeta (Joya 22 → joya-22, joya-22-b, joya-22-c...).
 */

import { mkdir, readdir, writeFile, readFile, stat, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ENTRADA = 'fotos-productos'
const SALIDA = 'public/img'
const ANCHOS = [480, 800, 1200]
const EXT_FOTO = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.heic'])

/* Cada categoría define el prefijo de los archivos y la clave `cat` que va en
   productos.js. Para sumar una categoría nueva, agregala acá. */
const CATEGORIAS = {
  Joyeria:     { prefijo: 'joya',      cat: 'joyeria' },
  Relojes:     { prefijo: 'reloj',     cat: 'relojes' },
  Mates:       { prefijo: 'mate',      cat: 'mates' },
  Bombillas:   { prefijo: 'bombilla',  cat: 'bombillas' },
  Termos:      { prefijo: 'termo',     cat: 'termos' },
  Cuchilleria: { prefijo: 'cuchillo',  cat: 'cuchillos' },
  Lapiceras:   { prefijo: 'lapicera',  cat: 'lapiceras' },
  Matriceria:  { prefijo: 'matriz',    cat: 'matrices' },
  Billeteras:  { prefijo: 'billetera', cat: 'billeteras' },
}

/* joya-22, joya-22-b, joya-22-c, ... (mismo criterio que ya usan los relojes) */
const sufijo = (i) => (i === 0 ? '' : '-' + String.fromCharCode(97 + i))

/* ¿Ya están generadas las 5-8 variantes de esta imagen? */
const yaProcesada = (base, archivos) =>
  archivos.some((f) => f.startsWith(base + '-800.'))

const soloFotos = (lista) =>
  lista.filter((f) => EXT_FOTO.has(path.extname(f).toLowerCase())).sort()

/**
 * Escribe un archivo y verifica que no haya quedado vacio.
 *
 * Si la codificacion falla a mitad de camino, sharp puede dejar un archivo de
 * 0 bytes. El navegador elige el <source> por tipo ANTES de decodificarlo, asi
 * que un avif vacio no cae al webp: la foto queda en blanco. Por eso, si el
 * resultado no tiene un tamano razonable, lo borramos y cortamos con error.
 */
async function escribir(pipeline, destino) {
  await pipeline.toFile(destino)
  const { size } = await stat(destino)
  if (size < 1024) {
    await rm(destino, { force: true })
    throw new Error(`La codificacion de ${destino} fallo (quedo en ${size} bytes).`)
  }
}

async function generar(origenPath, base) {
  const origen = sharp(origenPath).rotate()
  const { width } = await origen.metadata()
  for (const ancho of ANCHOS) {
    const img = origen.clone().resize({ width: ancho, withoutEnlargement: false })
    await escribir(img.clone().avif({ quality: 55 }), `${SALIDA}/${base}-${ancho}.avif`)
    await escribir(img.clone().webp({ quality: 78 }), `${SALIDA}/${base}-${ancho}.webp`)
    if (ancho === 800) {
      await escribir(img.clone().jpeg({ quality: 82, mozjpeg: true }), `${SALIDA}/${base}-${ancho}.jpg`)
    }
  }
}

/* Próximo id libre, para que la línea sugerida no choque con nada. */
async function proximoId() {
  const txt = await readFile('src/data/productos.js', 'utf8')
  const ids = [...txt.matchAll(/\{ id: (\d+),/g)].map((m) => Number(m[1]))
  return Math.max(0, ...ids) + 1
}

const filtro = process.argv[2]?.toLowerCase()

await mkdir(SALIDA, { recursive: true })
await mkdir(ENTRADA, { recursive: true })

const archivosSalida = await readdir(SALIDA)
let id = await proximoId()
const lineas = []
let procesadas = 0
let sinFoto = []

for (const [carpeta, { prefijo, cat }] of Object.entries(CATEGORIAS)) {
  if (filtro && !carpeta.toLowerCase().includes(filtro) && cat !== filtro) continue
  const dir = path.join(ENTRADA, carpeta)
  if (!existsSync(dir)) continue

  const productos = (await readdir(dir, { withFileTypes: true }))
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    // "Joya 2" antes que "Joya 10"
    .sort((a, b) => (parseInt(a.match(/\d+/)?.[0] ?? 0) - parseInt(b.match(/\d+/)?.[0] ?? 0)))

  for (const producto of productos) {
    const num = producto.match(/\d+/)?.[0]
    if (!num) continue
    const fotos = soloFotos(await readdir(path.join(dir, producto)))
    if (!fotos.length) { sinFoto.push(`${carpeta}/${producto}`); continue }

    const bases = fotos.map((_, i) => `${prefijo}-${num}${sufijo(i)}`)
    const pendientes = bases.filter((b) => !yaProcesada(b, archivosSalida))
    if (!pendientes.length) continue

    for (let i = 0; i < fotos.length; i++) {
      if (yaProcesada(bases[i], archivosSalida)) continue
      await generar(path.join(dir, producto, fotos[i]), bases[i])
      archivosSalida.push(`${bases[i]}-800.jpg`)
      procesadas++
      console.log(`  ✓ ${carpeta}/${producto}/${fotos[i]}  →  ${bases[i]}`)
    }

    const campoImg = bases.length === 1
      ? `img: '${bases[0]}',`
      : `imgs: [${bases.map((b) => `'${b}'`).join(', ')}],`
    const sub = cat === 'joyeria' ? " sub: 'anillos'," : ''
    lineas.push(
      `  { id: ${id++}, cat: '${cat}',${sub} ${campoImg} nombre: 'COMPLETAR — ${producto}', desc: 'COMPLETAR', precio: 'Consultar' },`
    )
  }
}

console.log('')
if (!procesadas) {
  console.log('No hay fotos nuevas para procesar. Todo al día.\n')
} else {
  console.log(`${procesadas} foto(s) procesada(s).\n`)
  console.log('Pegá estas líneas en src/data/productos.js (array LISTA) y completá')
  console.log('nombre, desc y precio:\n')
  console.log(lineas.join('\n'))
  console.log('')
  await writeFile('fotos-productos/_pendientes.txt', lineas.join('\n') + '\n')
  console.log('(También quedaron guardadas en fotos-productos/_pendientes.txt)\n')
}

if (sinFoto.length) {
  console.log('Carpetas creadas pero todavía sin fotos:')
  for (const c of sinFoto) console.log('  · ' + c)
  console.log('')
}
