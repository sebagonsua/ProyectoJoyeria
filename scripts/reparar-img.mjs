import { readdir, access } from 'node:fs/promises'
import sharp from 'sharp'
const SALIDA='public/img', ANCHOS=[480,800,1200]
const existe = async p => { try { await access(p); return true } catch { return false } }
const fuentes = await readdir('fotos-procesadas')
let hechos = 0
for (const f of fuentes) {
  if (!f.endsWith('.jpg')) continue
  const base = f.slice(0,-4)
  for (const a of ANCHOS) {
    const tareas = [[`${a}.avif`,'avif'],[`${a}.webp`,'webp']]
    if (a===800) tareas.push([`${a}.jpg`,'jpeg'])
    for (const [suf,fmt] of tareas) {
      const destino = `${SALIDA}/${base}-${suf}`
      if (await existe(destino)) continue
      const img = sharp(`fotos-procesadas/${f}`).rotate().resize({width:a, withoutEnlargement:false})
      if (fmt==='avif') await img.avif({quality:55}).toFile(destino)
      else if (fmt==='webp') await img.webp({quality:78}).toFile(destino)
      else await img.jpeg({quality:82, mozjpeg:true}).toFile(destino)
      console.log('generado', `${base}-${suf}`)
      hechos++
      if (hechos>=6) { console.log('(corte por tiempo, volvé a correr)'); process.exit(0) }
    }
  }
}
console.log(hechos ? `listo, ${hechos} archivos` : 'nada que reparar')
