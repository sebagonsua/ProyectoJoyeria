import sharp from 'sharp'
import { stat } from 'node:fs/promises'
const SRC = 'fotos-procesadas/joya-6-b.jpg'
for (const a of [800, 1200]) {
  const out = `public/img/joya-6-b-${a}.avif`
  await sharp(SRC).resize({ width: a, withoutEnlargement: false }).avif({ quality: 55 }).toFile(out)
  const { size } = await stat(out)
  console.log(out, size, 'bytes', size > 2000 ? 'OK' : 'FALLO')
}
