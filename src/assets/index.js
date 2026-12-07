// Solo se empaquetan las fotos que se importan aquí. El resto de images/ y videos/ queda disponible
// sin pesar en el build. Fecha y tipo de cada archivo: ver MANIFEST.md.

import cover from './images/IMG_1053.jpg'
import m0 from './images/MV5BMWFiZjUwZmEtMGVjYi00MjI0LTk5MzAtMjM0MjRkODcyNjI5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'
import m1 from './images/IMG_7161.jpg'
import m2 from './images/IMG_7236.jpg'
import m3 from './images/IMG_0063.jpg'
import m4 from './images/IMG_0320.jpg'
import m5 from './images/IMG_0438.jpg'
import m6 from './images/IMG_0913.jpg'
import m7 from './images/IMG_1178.jpg'
import m8 from './images/IMG_2428.jpg'
import m9 from './images/1bf1d1b2-ed19-4b37-8022-92afef052c88.jpg'
import m10 from './images/043dbb80-5ee0-42a0-9031-2b8991455de6.jpg'
import m11 from './images/IMG_2875.jpg'
import m12 from './images/IMG_1753.jpg'

import r1 from './images/IMG_1176.jpg'
import r2 from './images/IMG_1053.jpg'
import r3 from './images/IMG_1506.jpg'
import r4 from './images/699f6444-4e86-490a-8d3b-1618dc31c235.jpg'
import r5 from './images/87ad9dbb-2be8-4514-9629-d1880e7f4c5b.jpg'
import r6 from './images/IMG_0321.jpg'
import r7 from './images/IMG_0426.jpg'
import r8 from './images/988cf3e6-f52b-47a7-ac02-444487e8191a.jpg'

import rv3 from './videos/c2deac63-eb89-4701-8be7-83e15b3ffa20.mp4'
import rv4 from './videos/IMG_2598.mp4'
import rv5 from './videos/682af789-f34c-4449-8886-95fc51aa2993.mp4'

// Portadas de álbum bajadas por scripts/fetch-covers.mjs (covers/<id de Spotify>.jpg).
// Glob: toma solo las que existen, así una canción sin portada no rompe el build.
const coverMods = import.meta.glob('./covers/*.jpg', { eager: true, query: '?url', import: 'default' })
export const songCovers = Object.fromEntries(
  Object.entries(coverMods).map(([path, url]) => [path.split('/').pop().replace('.jpg', ''), url]),
)

export const coverPhoto = cover
export const memoryPhotos = { m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12 }
export const reasonPhotos = { r1, r2, r3, r4, r5, r6, r7, r8 }
export const reasonVideos = { rv3, rv4, rv5 }
