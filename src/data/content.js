import { memoryPhotos as mp, reasonPhotos as rp, reasonVideos as rv } from '../assets/index.js'

// Todo el texto de la página vive aquí. Lo que está entre [corchetes] aún es un marcador.

const pendingMemory = '[Escribe aquí este recuerdo]'

export const couple = {
  partnerName: 'David',
  yourName: 'Flavio',
  startedAt: '2025-12-07T00:00:00',
  anniversaryDate: '7 de diciembre de 2026',
}

export const hero = {
  sub: 'No sé hacer regalos grandes, pero sé hacer esto. Para mi chiquito, todo lo que fue este año.',
  counterNote: 'empezamos el 7 de diciembre de 2025',
}

// Boleto de la primera cita. La fecha entre [corchetes] aún es un marcador:
// mientras tenga corchetes, el boleto no la muestra.
export const firstDate = {
  film: 'Superman, 2025',
  date: '[Fecha de nuestra primera cita]',
}

// date: 'AAAA-MM-DD'. Salen del EXIF de cada foto, así que revísalas. Sin fecha, no se muestra.
// focus: punto del encuadre cuadrado ('x% y%'), solo si la foto se corta mal.
export const memories = [
  { photo: mp.m0, date: '2025-07-11', text: 'Nuestra primera cita. Fuimos a ver Superman.', rotate: -1.5, tape: 2, focus: '50% 18%' },
  { photo: mp.m1, date: '2025-12-06', text: 'Una de las primeras veces que saliste conmigo y mis amigos. Ese día conociste a varios de ellos por primera vez.', rotate: -2, tape: 3, focus: '50% 4%' },
  { photo: mp.m2, date: '2025-12-13', text: 'Nosotros acostados y abrazados en mi cama. Un recuerdo que guardo con cariño.', rotate: 1.5, tape: -4 },
  { photo: mp.m3, date: '2026-05-02', text: 'Estábamos en un centro comercial y te pedí que me dieras un beso para la foto. Me lo diste.', rotate: -1, tape: 2 },
  { photo: mp.m4, date: '2026-05-20', text: 'Tu cumpleaños. Veníamos de regreso a mi casa después de una cita que preparé con mucho amor para ti.', rotate: 2, tape: -3 },
  { photo: mp.m5, date: '2026-05-23', text: 'Fuimos juntos al concierto de Ed Sheeran.', rotate: -1.8, tape: 4 },
  { photo: mp.m6, date: '2026-06-11', text: 'Aquel día estábamos afuera, donde la veci de los papipollos, comiendo los dos. De esas tardes sencillas que terminan quedándose contigo.', rotate: 1.2, tape: -2 },
  { photo: mp.m7, date: '2026-06-28', text: 'Otra tarde abrazados en mi cama, tu cuerpo contra el mío y el mundo entero afuera sin ninguna prisa. Podría quedarme ahí, en ese silencio tibio contigo, el resto de mi vida.', rotate: -1.4, tape: 3 },
  { photo: mp.m8, date: '2026-10-04', text: 'A mí me dan miedo las alturas y esas atracciones nunca me han gustado. Pero ese día, contigo al lado, encontré el valor de subir y hacerlo yo también. Así eres tú: me vuelves valiente donde antes solo había miedo.', rotate: 2.2, tape: -4 },
  { photo: mp.m9, date: '', text: 'Un viaje con mi familia al Quilotoa. No tengo buena condición física y aun así subí, porque quería acompañarte en una aventura nueva. Contigo hasta el cansancio vale la pena.', rotate: -2, tape: 2 },
  { photo: mp.m10, date: '2026-10-31', text: 'Esa noche fuimos a las catacumbas y a las torres de la Basílica. Allá arriba el miedo a las alturas me ganó y no pude subir al último lugar. Pero tenerte cerca hizo que ni esa noche me importara demasiado haberme quedado a medias.', rotate: 1, tape: -3, focus: '66% 42%' },
  { photo: mp.m11, date: '2026-11-28', text: 'A mí nunca me llamaron mucho los postres, pero desde que te conocí hemos ido a lugares que me dejan fascinado, y sé lo mucho que a ti te encantan. Resulta que me gusta más de lo que creía, siempre que sea compartiéndolo contigo.', rotate: -1.2, tape: 4 },
  { photo: mp.m12, date: '2026-08-02', text: 'Un paseo al campo con mis tres mejores amigos y tú. Verte ahí, parte de mi mundo y de mi gente, me dejó claro lo bien que encajas en mi vida.', rotate: 1.8, tape: -2 },
]

// spotifyUrl: link de la canción en Spotify (compartir > copiar enlace). Con null no aparece el reproductor.
export const firstSong = {
  title: 'die 4 u',
  artist: 'Hayley Kiyoko y Young Miko',
  why: 'La canción que te dediqué tal vez no es la más conocida o popular, pero todo lo que dice es exactamente lo que siento cuando te veo, y a pesar de que no es una canción que tú escuches, quiero que guardes el mensaje en tu corazón.',
  spotifyUrl: 'https://open.spotify.com/intl-es/track/6m23hIW0TYTnSdHJOHoZnl',
}

// reason: una frase tuya de qué te recuerda a David. Mientras tenga [corchetes], la fila no la muestra.
export const songs = [
  { title: 'Cuando Nadie Ve', artist: 'Morat', reason: '[Qué me recuerda a David de esta canción]', spotifyUrl: 'https://open.spotify.com/intl-es/track/71iAechwVKGu26pahzFL0k' },
  { title: 'Este Corazón', artist: 'RBD', reason: '[Qué me recuerda a David de esta canción]', spotifyUrl: 'https://open.spotify.com/intl-es/track/0bMVCO35RJiUhAfvFsLjIF' },
  { title: 'Deseándote', artist: 'Frankie Ruiz', reason: '[Qué me recuerda a David de esta canción]', spotifyUrl: 'https://open.spotify.com/intl-es/track/1THrLq1IPWwpisMdF9Ivya' },
  { title: 'Corazón de Acero', artist: 'Yiyo Sarante', reason: '[Qué me recuerda a David de esta canción]', spotifyUrl: 'https://open.spotify.com/intl-es/track/2HTcwN3oJm9lqFBnGIJ0pN' },
  { title: 'PA K', artist: 'Marc Seguí y Álvaro Díaz', reason: '[Qué me recuerda a David de esta canción]', spotifyUrl: 'https://open.spotify.com/intl-es/track/3YOKeu2skm73rfn4bGPQHz' },
  { title: 'Mónaco', artist: 'Lagos y Danny Ocean', reason: '[Qué me recuerda a David de esta canción]', spotifyUrl: 'https://open.spotify.com/intl-es/track/3HgvO4B5LLmdPOT2d8cSZd' },
]

export const reasons = [
  { photo: rp.r1, text: 'Tienes un corazón muy noble.', rotate: -1.5, tape: -5 },
  { photo: rp.r2, text: 'Me encanta cuando me haces reír y, sobre todo, cuando tú ríes.', rotate: 1.2, tape: 4 },
  { video: rv.rv3, text: 'Admiro tus logros y los sacrificios que hiciste para conseguirlos.', rotate: -0.8, tape: -2 },
  { video: rv.rv4, text: 'Cuando cumples todos mis caprichos y lo haces como si también fueran tuyos.', rotate: 1.6, tape: 5 },
  { video: rv.rv5, text: 'Me fascina cómo puedes escucharme siempre. Sé que eres de pocas palabras, pero yo también podría escucharte hablar todo el día.', rotate: -1.2, tape: -4 },
  { photo: rp.r6, text: 'Cuando estoy contigo, el mundo parece que se aleja y solo somos tú y yo.', rotate: 0.9, tape: 3 },
  { photo: rp.r7, text: 'Me gusta la calma que siento a tu lado, incluso cuando no hacemos nada.', rotate: -1.6, tape: -3 },
  { photo: rp.r8, text: 'Admiro tu paciencia, sobre todo cuando yo no la tengo.', rotate: 1.4, tape: 4, focus: '72% 50%' },
]

export const letter = {
  paragraphs: [
    'Mi amor, un año desde que me pediste que sea tu novio. La verdad, recuerdo el día que te conocí como si fuera ayer. Si le cuento al Alejandro de ese día lo que hemos vivido en este año, no me creería a mí mismo.',
    'Te amo demasiado y, aunque sé que te lo digo todos los días, el de hoy es especial, porque no me creo todavía que ya han pasado 365 días.',
    'Cada momento, cada instante, cada vez que hago algo contigo me enamoro más de ti. Quiero seguir construyendo esta relación contigo, quiero seguir a tu lado y que sigas en mi vida.',
    'Muchas gracias por aquel 7 de diciembre del 2025, porque ese día mi vida dio un giro de 180°. Te amo mi chiquito.',
  ],
  signature: 'Flavio',
}

// Escenas extra: collage en movimiento con las fotos/videos que no usa el resto de la página.
// El subtítulo va en primera persona de Flavio, corto, sin frases de tarjeta.
export const extras = {
  kicker: 'Tomas descartadas',
  title: 'Escenas extra',
  sub: 'Lo que no entró en el corte final, y que no quería dejar fuera.',
}

// Fotos de images/ que NO van al collage aunque no las use el resto de la página.
// Son las que no son "de David y yo": fútbol/estadios, un bebé, capturas de BeReal,
// grupos de amigos y duplicados exactos. El filtro del collage saca estas por nombre.
// (La selección se revisó foto por foto; para cambiarla, edita esta lista.)
export const collageExclude = [
  // fútbol / estadios / logos
  'IMG_0854.jpg', 'IMG_0855.jpg', '8755377E-A5B8-4A68-B9A6-A28A3101D8D7.jpg', 'IMG_2627.jpg',
  'IMG_1522.jpg', 'IMG_1523.jpg', 'IMG_1524.jpg', 'IMG_1525.jpg', 'IMG_1526.jpg', 'IMG_1527.jpg', 'IMG_1528.jpg',
  // bebé
  'f3b9dd83-33f2-4535-9960-22ae5422d217.jpg',
  // capturas de BeReal
  'IMG_7114.jpg', 'IMG_2355.jpg',
  // grupos de amigos
  'IMG_7303.jpg', 'ccc57bf9-8596-44b7-a355-6d5a46097184.jpg',
  // duplicados exactos de una foto que sí entra
  'IMG_0255.jpg', 'IMG_1166.jpg', 'IMG_1519.jpg', 'd6146849-efd3-44cf-9cf7-c09e4cf8bcea.jpg',
]

// Final sorpresa. Se revela solo al abrir el boleto. No pongas el título ni "entradas"
// en teaser/openLabel (es lo único visible antes de abrir). Campos sin dato: déjalos con
// [corchetes] y avisará en consola (modo dev). seats vacío si no hay asientos numerados.
export const surprise = {
  teaser: 'Tengo algo más para ti',
  openLabel: 'abrir',
  film: 'Avengers: Doomsday',
  tickets: 'dos entradas',
  date: '2026-12-19',
  time: '13:10',
  cinema: 'Multicines CCI',
  seats: '',
  line: 'Quiero repetir nuestra primera cita, ahora con la película que llevamos tanto tiempo esperando. Vamos juntos.',
}
