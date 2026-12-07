# Prompts para Claude Code

## Cómo usarlos

```bash
cd un-ano-contigo
npm install
git init && git add -A && git commit -m "Base de la página"
claude
```

Claude Code lee `CLAUDE.md` solo, no hace falta explicarle el proyecto. Usa un prompt a la vez, revisa en `npm run dev` y haz commit antes del siguiente, así puedes deshacer lo que no te guste con `git restore .`.

Lo que está entre `<...>` es lo que tú pones.

---

## 1. Escribir los textos de los 12 recuerdos (el más importante)

Mejor que lo cuentes tú y Claude lo redacte, para que no suene a plantilla.

```
Lee CLAUDE.md y src/data/content.js. Quiero llenar el texto de los 12 recuerdos de `memories`.
Entrevístame de a uno, en orden. En cada uno dime el número, el nombre del archivo de la foto
(míralo en src/assets/index.js) y la fecha que tiene, y espera a que yo te cuente qué pasó.
Con lo que te diga escribe `text`: 2 a 4 frases, en primera persona, con mi voz y sin frases de
tarjeta. Usa solo lo que yo te cuente, no inventes detalles. Si te digo que la fecha está mal,
corrige `date` (formato AAAA-MM-DD) o déjala vacía. Guarda en content.js después de cada recuerdo.
No toques otros archivos.
```

## 2. Escribir las 8 razones

```
Lee CLAUDE.md y src/data/content.js. Voy a decirte las 8 razones por las que quiero a David,
con mis palabras sueltas. Ordénalas, redáctalas en 1 o 2 frases cada una (máximo 160 caracteres,
porque se leen sobre la foto) y ponlas en `reasons[].text`. Mantén mi forma de hablar.
Si una razón no combina con su foto, dime cuál y propón con qué foto de src/assets/MANIFEST.md
cambiarla, sin tocar nada hasta que yo confirme.

Mis razones:
<escribe aquí, una por línea>
```

## 3. Canciones de Spotify

En Spotify: canción → tres puntos → Compartir → Copiar enlace de la canción.

```
Lee CLAUDE.md y src/data/content.js. Completa la sección de canciones:

Primera canción que le dediqué:
- Link: <link de Spotify>
- Título y artista: <...>
- Fecha: <...>
- Por qué la elegí: <cuéntalo como quieras>

Canciones que me recuerdan a él (en este orden):
1. <link> - <por qué me la recuerda>
2. <link> - <por qué me la recuerda>
3. <link> - <por qué me la recuerda>
4. <link> - <por qué me la recuerda>
5. <link> - <por qué me la recuerda>

Pon cada link en `spotifyUrl`. Redacta `why` y `reason` con mi voz usando solo lo que te conté.
Si necesito más o menos de 5 canciones, ajusta la lista. Comprueba con `npm run dev` que el
reproductor carga y que solo suena una canción a la vez.
```

## 4. Pulir la carta final

```
Lee CLAUDE.md y src/data/content.js. Este es el borrador de mi carta para David:

<pega tu borrador>

Mejora la redacción sin cambiar mi voz ni lo que digo: corrige ortografía y puntuación, quita
repeticiones y ordena las ideas si hace falta. No agregues frases bonitas que yo no escribí.
Muéstrame primero el resultado y qué cambiaste, y solo después lo guardas en `letter.paragraphs`.
```

## 5. Cambiar, quitar o reordenar fotos

```
Lee CLAUDE.md y src/assets/MANIFEST.md. Haz estos cambios en las fotos:
- Recuerdo <n>: reemplaza la foto por <nombre de archivo>.
- Razón <n>: reemplaza la foto por <nombre de archivo>.
- Mueve el recuerdo <n> a la posición <m>.
Importa las fotos nuevas en src/assets/index.js, actualiza content.js y la fecha según el
MANIFEST. Revisa en 390 px que ninguna cara quede cortada y ajusta `focus` si hace falta.
```

## 6. Poner videos como recuerdos

Los 6 videos ya están en `src/assets/videos/`.

```
Lee CLAUDE.md. Quiero que un recuerdo pueda ser un video en lugar de una foto. En `memories`,
si el item trae `video`, la cara frontal muestra el video (`muted`, `playsInline`, `loop`,
`preload="metadata"`, con la primera imagen como póster) y se reproduce solo mientras la tarjeta
está a la vista y sin voltear; al voltearla se pausa. Respeta `prefers-reduced-motion` (sin
autoplay). Usa <nombre del video> como el recuerdo <n>. Importa el video en src/assets/index.js.
```

## 7. Bajar el peso de la página

Las fotos pesan entre 150 KB y 700 KB cada una, y en el celular importa.

```
Lee CLAUDE.md. Revisa el peso de lo que carga la página (corre `npm run build` y mira dist/).
Propón cómo reducirlo sin que se note la pérdida: por ejemplo imágenes en WebP o AVIF y a un
ancho máximo de 1200 px, usando un script de Node con `sharp` que corra antes del build o un
plugin de Vite. Dime las opciones con pros y contras antes de instalar nada, y no modifiques las
fotos originales de src/assets/images/.
```

## 8. Pantalla de entrada tipo sobre (opcional)

```
Lee CLAUDE.md. Agrega una pantalla inicial: un sobre cerrado con el texto "Para David" y un
botón "abrir". Al tocarlo, el sobre se abre con una animación corta (máximo 1.2 s) y aparece la
página. Que funcione con teclado, que respete `prefers-reduced-motion` y que recuerde en
sessionStorage (dentro de try/catch) si ya se abrió. Usa los tokens de tokens.css, sin librerías.
```

## 9. Revisión en celular

```
Lee CLAUDE.md. Revisa la página a 360, 390 y 430 px de ancho, en modo claro y oscuro:
desbordamientos horizontales, texto cortado, tarjetas que se voltean mal, tocables menores de
44 px y contraste bajo. Corrige lo que encuentres con cambios mínimos y dime qué arreglaste.
No cambies el diseño ni el contenido.
```

## 10. Publicarla con link

```
Lee CLAUDE.md. Prepara el deploy como sitio estático en <Vercel | Netlify | GitHub Pages>
usando su CLI. Agrega <meta name="robots" content="noindex"> en index.html y public/robots.txt
con "Disallow: /" para que no salga en Google. Dime los comandos exactos, qué carpeta se publica
(dist) y cómo ver el link final. Verifica antes que `npm run build` pasa sin errores.
```

## 11. Revisión final antes de enviarla

```
Lee CLAUDE.md. Haz una revisión final: busca en src/ cualquier texto entre [corchetes] que siga
sin reemplazar, links de Spotify en null, fechas vacías o dudosas, y `couple.startedAt`. Corre
`npm run build`. Dame una lista de lo que falta, sin arreglar nada todavía.
```
