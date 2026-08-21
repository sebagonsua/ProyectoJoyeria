/**
 * Genera las imágenes optimizadas del sitio.
 *
 *   npm run imagenes
 *
 * Lee todas las fotos de /fotos-nuevas y por cada una escribe en /public/img
 * las 8 versiones que espera el componente <Pic>:
 *
 *   nombre-480.avif   nombre-480.webp
 *   nombre-800.avif   nombre-800.webp   nombre-800.jpg
 *   nombre-1200.avif  nombre-1200.webp
 *
 * El nombre del archivo original es el que después usás en productos.js.
 * Ejemplo: fotos-nuevas/esclava-plata.jpg  ->  img: 'esclava-plata'
 *
 * Nombres válidos: minúsculas, números y guiones. Sin espacios ni tildes.
 */

import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ENTRADA = 'fotos-nuevas'
const SALIDA = 'public/img'
const ANCHOS = [480, 800, 1200]
const EXTENSIONES = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.heic'])

const limpio = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

await mkdir(ENTRADA, { recursive: true })
await mkdir(SALIDA, { recursive: true })

const archivos = (await readdir(ENTRADA)).filter((f) =>
  EXTENSIONES.has(path.extname(f).toLowerCase())
)

if (archivos.length === 0) {
  console.log(`\nNo hay fotos en /${ENTRADA}. Poné ahí las imágenes y volvé a correr.\n`)
  process.exit(0)
}

for (const archivo of archivos) {
  const nombre = limpio(path.basename(archivo, path.extname(archivo)))
  const origen = sharp(path.join(ENTRADA, archivo)).rotate()
  const { width } = await origen.metadata()

  for (const ancho of ANCHOS) {
    if (width && width < ancho && ancho !== 800) continue // no agrandamos de más
    const base = origen.clone().resize({ width: ancho, withoutEnlargement: false })
    await base.clone().avif({ quality: 55 }).toFile(`${SALIDA}/${nombre}-${ancho}.avif`)
    await base.clone().webp({ quality: 78 }).toFile(`${SALIDA}/${nombre}-${ancho}.webp`)
    if (ancho === 800) {
      await base.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${SALIDA}/${nombre}-${ancho}.jpg`)
    }
  }

  console.log(`✓ ${archivo}  ->  img: '${nombre}'`)
}

console.log(`\nListo. Usá el nombre de la derecha en el campo img de src/data/productos.js\n`)
