// Genera las miniaturas del collage "Escenas extra" en src/assets/collage/.
// Toma todas las fotos de src/assets/images/ que NO usa el resto de la página
// (portada, memoryPhotos, reasonPhotos) y que no estén en collageExclude.
// Las redimensiona con sharp para bajar el peso que carga el celular.
//
// El nombre de cada miniatura lleva la fecha y las dimensiones ya calculadas:
//   <fecha>__<ancho>x<alto>__<archivo original>.jpg   (sin fecha => zzzz-zz-zz, va al final)
// Así el componente solo hace import.meta.glob y ordena por nombre, sin layout shift.
//
// Correr:  npm run thumbs   (requiere sharp instalado)

import { readFileSync, rmSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const imagesDir = join(root, 'src/assets/images')
const outDir = join(root, 'src/assets/collage')

const MAX_EDGE = 800 // px, borde largo: suficiente para piezas pequeñas en pantalla retina
const QUALITY = 70

const read = (p) => readFileSync(join(root, p), 'utf8')

// Archivos que ya usa la página: salen de los imports de index.js
const used = new Set([...read('src/assets/index.js').matchAll(/images\/([^'"\s]+)/g)].map((m) => m[1]))

// Exclusiones manuales declaradas en content.js
const excludeBlock = read('src/data/content.js').match(/collageExclude\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? ''
const exclude = new Set([...excludeBlock.matchAll(/'([^']+)'/g)].map((m) => m[1]))

// Fecha de cada archivo, tomada del MANIFEST
const dates = {}
for (const line of read('src/assets/MANIFEST.md').split('\n')) {
  const cols = line.split('|').map((c) => c.trim())
  const file = cols[1]?.replace(/^images\//, '')
  const date = cols[3]
  if (file && /^\d{4}-\d{2}-\d{2}$/.test(date)) dates[file] = date
}

const included = readdirSync(imagesDir)
  .filter((f) => /\.jpe?g$/i.test(f))
  .filter((f) => !used.has(f) && !exclude.has(f))

rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })

let total = 0
for (const file of included) {
  const { data, info } = await sharp(join(imagesDir, file))
    .rotate() // respeta la orientación EXIF para no sacar fotos giradas
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toBuffer({ resolveWithObject: true })

  const prefix = dates[file] ?? 'zzzz-zz-zz'
  const out = join(outDir, `${prefix}__${info.width}x${info.height}__${file}`)
  writeFileSync(out, data)
  total += data.length
}

const mb = (n) => (n / 1048576).toFixed(2)
const finalBytes = readdirSync(outDir).reduce((s, f) => s + statSync(join(outDir, f)).size, 0)
console.log(`Collage: ${included.length} miniaturas en src/assets/collage/ — ${mb(finalBytes)} MB`)
