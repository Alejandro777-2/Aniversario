import { useCallback, useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { extras } from '../data/content.js'

// Miniaturas generadas por scripts/collage-thumbs.mjs. El nombre trae fecha y dimensiones:
//   <fecha>__<ancho>x<alto>__<archivo>.jpg   (sin fecha => zzzz-zz-zz, va al final)
const thumbMods = import.meta.glob('../assets/collage/*.jpg', { eager: true, query: '?url', import: 'default' })
const videoMods = import.meta.glob('../assets/videos/*.mp4', { eager: true, query: '?url', import: 'default' })

const photos = Object.entries(thumbMods)
  .map(([path, url]) => {
    const [, date, w, h, key] = path.split('/').pop().match(/^(.+?)__(\d+)x(\d+)__(.+)$/)
    return { type: 'img', url, date, w: +w, h: +h, key }
  })
  .sort((a, b) => a.date.localeCompare(b.date))

const videos = Object.entries(videoMods).map(([path, url]) => ({ type: 'video', url, key: path.split('/').pop() }))

// Los videos no traen fecha fiable (el MANIFEST marca su fecha como exportación), así que en vez
// de amontonarlos al final los repartimos a intervalos regulares entre las fotos ya ordenadas.
const pieces = []
const gap = videos.length ? (photos.length + videos.length) / videos.length : Infinity
let vi = 0
photos.forEach((p) => {
  pieces.push(p)
  if (vi < videos.length && pieces.length >= Math.round((vi + 1) * gap)) pieces.push(videos[vi++])
})
while (vi < videos.length) pieces.push(videos[vi++])

// Tres filas: se reparten en round-robin, así cada fila queda en orden cronológico.
const ROWS = 3
const rows = Array.from({ length: ROWS }, (_, r) => pieces.filter((_, i) => i % ROWS === r))
const DURATIONS = ['68s', '92s', '78s'] // velocidades distintas por fila
const SIZES = [1, 0.82, 1.14, 0.9, 1.05, 0.88]
const ROTATES = [-2, 1.4, -1, 1.8, -1.3, 0.9, -1.7]

const prefersReduce = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function VideoPiece({ url, reduce, near, register }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  useEffect(() => register(ref.current), [register])
  const setAr = (e) => {
    const v = e.currentTarget
    if (v.videoWidth) v.parentElement.style.setProperty('--ar', `${v.videoWidth}/${v.videoHeight}`)
  }
  return (
    <>
      <video
        ref={ref}
        className="extra-media"
        src={near ? url : undefined}
        muted
        loop
        playsInline
        // Sin fotograma hasta que la sección se acerca; luego 'metadata' muestra el primer
        // fotograma como póster (no bajamos el video entero salvo que entre a reproducirse).
        preload={near ? 'metadata' : 'none'}
        onLoadedMetadata={setAr}
      />
      {reduce && !started && (
        <button
          type="button"
          className="extra-play"
          aria-label="Reproducir video"
          onClick={() => {
            ref.current?.play()
            setStarted(true)
          }}
        />
      )}
    </>
  )
}

export default function Extras() {
  const [userPaused, setUserPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [near, setNear] = useState(false)
  const reduce = prefersReduce()
  const halt = userPaused || interacting

  // Cargamos la sección solo cuando se acerca a la pantalla, y ahí todas las piezas de golpe.
  // (loading="lazy" por sí solo no dispara con piezas movidas por transform: dejaría marcos en blanco.)
  const rootRef = useRef(null)
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Máximo 2 videos reproduciéndose a la vez; se reproducen solo mientras están visibles.
  const vids = useRef(new Set())
  const register = useCallback((el) => {
    if (!el) return
    vids.current.add(el)
    return () => vids.current.delete(el)
  }, [])

  useEffect(() => {
    if (reduce) return
    const playing = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target
          if (e.isIntersecting && playing.size < 2 && !playing.has(v)) {
            v.preload = 'metadata'
            playing.add(v)
            v.play().catch(() => {})
          } else if (!e.isIntersecting && playing.has(v)) {
            playing.delete(v)
            v.pause()
          }
        }
      },
      { threshold: 0.5 },
    )
    vids.current.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [reduce])

  const renderPiece = (piece, i, copy) => {
    const style = {
      '--s': SIZES[i % SIZES.length],
      '--r': `${ROTATES[i % ROTATES.length]}deg`,
    }
    const tape = i % 4 === 1
    const cls = `extra-piece${tape ? ' has-tape' : ''}`
    if (piece.type === 'video') {
      return (
        <span key={`${copy}-${piece.key}`} className={`${cls} extra-video`} style={style} aria-hidden={copy === 1 || undefined}>
          <span className="extra-frame">
            <VideoPiece url={piece.url} reduce={reduce} near={near} register={register} />
          </span>
        </span>
      )
    }
    return (
      <span key={`${copy}-${piece.key}`} className={cls} style={{ ...style, '--ar': `${piece.w}/${piece.h}` }} aria-hidden={copy === 1 || undefined}>
        <span className="extra-frame">
          <img className="extra-media" src={near ? piece.url : undefined} alt="" loading="lazy" decoding="async" width={piece.w} height={piece.h} />
        </span>
      </span>
    )
  }

  const stop = () => setInteracting(true)
  const go = () => setInteracting(false)

  return (
    <section aria-labelledby="t-extras" aria-label="Collage de escenas extra: fotos y videos de nosotros">
      <SectionHead id="t-extras" kicker={extras.kicker} title={extras.title} />
      <p className="extra-sub">{extras.sub}</p>

      <div
        ref={rootRef}
        className="extra-rows"
        data-reduce={reduce || undefined}
        onMouseEnter={stop}
        onMouseLeave={go}
        onFocusCapture={stop}
        onBlurCapture={go}
        onPointerDown={stop}
        onPointerUp={go}
        onPointerCancel={go}
      >
        {rows.map((row, r) => (
          <div className="extra-row" key={r} style={{ '--dur': DURATIONS[r] }}>
            <div className="extra-track" style={{ animationPlayState: halt ? 'paused' : 'running' }}>
              {row.map((p, i) => renderPiece(p, i, 0))}
              {!reduce && row.map((p, i) => renderPiece(p, i, 1))}
            </div>
          </div>
        ))}
      </div>

      {!reduce && (
        <div className="extra-controls">
          <button type="button" className="extra-toggle" aria-pressed={userPaused} onClick={() => setUserPaused((v) => !v)}>
            {userPaused ? 'reanudar' : 'pausar'}
          </button>
        </div>
      )}
    </section>
  )
}
