// Descarga la portada de cada canción de content.js a src/assets/covers/<id>.jpg.
// Usa el oEmbed público de Spotify (sin claves ni dependencias): devuelve thumbnail_url.
// Así la página nunca pide nada a Spotify para mostrar portadas; solo sirve los JPG locales.
//
// Correr:  npm run covers
//
// Si una canción falla, se avisa en el resumen y la página usa un recuadro con el número.

import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'src/assets/covers')
mkdirSync(outDir, { recursive: true })

// Toma todos los spotifyUrl de content.js (incluye el de firstSong) y quita duplicados.
const content = readFileSync(join(root, 'src/data/content.js'), 'utf8')
const urls = [...new Set([...content.matchAll(/spotifyUrl:\s*'([^']+)'/g)].map((m) => m[1]))]
const idOf = (u) => u.match(/track[/:]([A-Za-z0-9]{22})/)?.[1] ?? null

let ok = 0
let skipped = 0
const failed = []
for (const url of urls) {
  const id = idOf(url)
  if (!id) { failed.push(url); continue }
  // Idempotente: si ya existe la portada, no la vuelve a descargar.
  if (existsSync(join(outDir, `${id}.jpg`))) { skipped++; console.log(`skip ${id}  (ya existe)`); continue }
  try {
    const meta = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`).then((r) => r.json())
    const img = await fetch(meta.thumbnail_url).then((r) => r.arrayBuffer())
    writeFileSync(join(outDir, `${id}.jpg`), Buffer.from(img))
    ok++
    console.log(`ok  ${id}  ${meta.title ?? ''}`)
  } catch (e) {
    failed.push(id)
    console.log(`err ${id}  ${e.message}`)
  }
}

console.log(`\nPortadas: ${ok} nuevas, ${skipped} ya estaban, ${urls.length} en total en src/assets/covers/`)
if (failed.length) console.log(`Faltan (usan recuadro con número): ${failed.join(', ')}`)
