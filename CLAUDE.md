# CLAUDE.md

Página web de regalo para el primer aniversario de Flavio (autor) y David (destinatario). Empezaron el 7 de diciembre de 2025; el aniversario es el 7 de diciembre de 2026. Es una sola página que David abrirá en el celular, así que el celular es la prioridad.

## Stack

- React 19 + Vite 8, JavaScript (sin TypeScript), CSS plano (sin Tailwind ni librerías de UI).
- Sin backend. Se despliega como sitio estático.
- Comandos: `npm run dev`, `npm run build`, `npm run preview`.
- No agregues dependencias sin preguntarme antes.

## Estructura

- `src/data/content.js`: todo el texto, fechas, canciones y configuración. Cambiar contenido es editar solo este archivo.
- `src/components/`: un componente por sección (`Hero`, `Memories` + `FlipCard`, `Soundtrack` + `SpotifyEmbed`, `Reasons`, `Letter`).
- `src/assets/images/` (70 JPG) y `src/assets/videos/` (6 MP4): fotos y videos de ellos. `src/assets/MANIFEST.md` lista cada archivo con su fecha.
- `src/assets/index.js`: importa las fotos que usa la página. Vite solo empaqueta lo que se importa.
- `src/styles/tokens.css`: colores y fuentes, con modo claro y oscuro. `src/styles/app.css`: estilos de todo lo demás.
- `src/lib/`: `format.js` (fechas en español) y `spotify.js` (saca el ID de una canción desde su link).
- `src/hooks/useElapsed.js`: contador de tiempo juntos desde `couple.startedAt`.

## Reglas

- Texto en español, en primera persona de Flavio hablándole a David. Tono cercano y natural, sin frases de tarjeta de felicitación. Sin emojis.
- Lo que está entre `[corchetes]` en `content.js` es un marcador que Flavio aún no escribe. No lo reemplaces con texto inventado: si no tienes la información, pregúntame.
- No inventes datos de la relación (fechas, lugares, anécdotas). Las fechas de las fotos vienen del EXIF y pueden estar mal.
- Nunca borres archivos de `src/assets/`. Para cambiar una foto, importa la nueva en `src/assets/index.js`.
- Los colores y fuentes salen de los tokens de `tokens.css`; no pongas colores sueltos en un solo tema. Todo debe verse bien en claro y oscuro.
- Respeta `prefers-reduced-motion` en toda animación nueva.
- Las tarjetas son `<button>` con `aria-pressed`. Mantén el foco visible y la navegación por teclado.
- Spotify: el `<iframe>` debe conservar `allow="... encrypted-media ..."`; sin ese permiso solo reproduce fragmentos. Solo un reproductor abierto a la vez.
- Antes de dar algo por terminado, corre `npm run build` y revisa el resultado a 390 px de ancho.
