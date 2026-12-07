# Un año contigo

Página de aniversario en React + Vite.

```bash
npm install
npm run dev
npm run build
```

## Estructura

```
src/
  assets/
    images/        70 fotos en JPG (2000 px, convertidas desde HEIC)
    videos/        6 videos en MP4 H.264 (máx. 720 px de ancho)
    index.js       imports de las fotos que usa la página
    MANIFEST.md    fecha y tipo de cada archivo
  components/      Hero, Memories (FlipCard), Soundtrack (SpotifyEmbed), Reasons, Letter
  data/content.js  todo el texto, fechas, canciones y configuración
  lib/             format.js (fechas), spotify.js (ID de canción)
  hooks/           useElapsed (contador desde el 7 de diciembre de 2025)
  styles/          tokens.css (colores, fuentes) y app.css
```

Para usar otra foto: importarla en `src/assets/index.js` y referenciarla desde `src/data/content.js`.
Vite solo empaqueta lo que se importa, así que lo demás no pesa en el build.

Los prompts para Claude Code están en `PROMPTS.md`; el contexto del proyecto, en `CLAUDE.md`.

## Pendiente

- Texto de cada recuerdo (`memories[].text`) y revisar las fechas, que salen del EXIF.
- Las 8 razones, la primera canción y las 5 canciones (con su `spotifyUrl`).
- La carta final.
