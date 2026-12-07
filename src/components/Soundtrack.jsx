import { useState } from 'react'
import SpotifyEmbed from './SpotifyEmbed.jsx'
import { trackId } from '../lib/spotify.js'
import { firstSong, songs } from '../data/content.js'
import { songCovers } from '../assets/index.js'

export default function Soundtrack() {
  // Un solo reproductor montado a la vez (destacada o lista): al abrir otro se desmonta el
  // anterior y deja de sonar, así nunca suenan dos canciones juntas. 'first' = la destacada.
  const [open, setOpen] = useState(null)
  const firstId = trackId(firstSong.spotifyUrl)
  const firstPlayable = Boolean(firstId)
  const firstCover = firstId ? songCovers[firstId] : null
  const firstOpen = open === 'first'

  return (
    <section aria-labelledby="t-musica">
      <article className="first-song">
        {/* Funda (portada) al frente; vinilo detrás asomando a la derecha. Gira/desliza al abrir. */}
        <div className="disc-stage" data-playing={firstOpen}>
          <div className="vinyl" aria-hidden="true">
            <div className="vinyl-disc" style={firstCover ? { '--label': `url(${firstCover})` } : undefined} />
          </div>
          {firstCover ? (
            <img className="sleeve" src={firstCover} alt="" width="260" height="260" />
          ) : (
            <div className="sleeve sleeve--empty" aria-hidden="true" />
          )}
        </div>
        <div className="song-info">
          <span className="kicker">la primera que te dediqué</span>
          <h3>{firstSong.title}</h3>
          <p className="artist">
            {firstSong.artist}{firstSong.date ? ` · ${firstSong.date}` : ''}
          </p>
          <div className="why">
            <b>Por qué fue esa</b>
            <p>{firstSong.why}</p>
          </div>
          {firstPlayable && (
            <button
              type="button"
              className="listen-btn"
              aria-expanded={firstOpen}
              aria-controls="first-player"
              onClick={() => setOpen(firstOpen ? null : 'first')}
            >
              {firstOpen ? 'ocultar reproductor' : 'escuchar'}
            </button>
          )}
        </div>
        {firstPlayable && firstOpen && (
          <div className="embed-row" id="first-player">
            <div className="player-ink">
              <SpotifyEmbed url={firstSong.spotifyUrl} title={firstSong.title} height={80} theme={0} />
              <a className="player-link" href={firstSong.spotifyUrl} target="_blank" rel="noopener">
                Abrir en Spotify
              </a>
              <p className="player-note">Si no oyes la canción completa, ábrela en Spotify.</p>
            </div>
          </div>
        )}
      </article>

      {/* Encabezado de la lista: mismo estilo que las demás secciones, etiqueta roja debajo del H2. */}
      <div className="sec-head list-head">
        <h2>Banda sonora</h2>
        <span className="kicker">canciones que me recuerdan a ti</span>
      </div>

      <ol className="tracks">
        {songs.map((s, i) => {
          const id = trackId(s.spotifyUrl)
          const cover = id && songCovers[id]
          const isOpen = open === i
          const panelId = `track-panel-${i}`
          const btnId = `track-btn-${i}`
          // Marcador [entre corchetes] => aún no hay frase: no se muestra.
          const reason = s.reason && !s.reason.startsWith('[') ? s.reason : null
          return (
            <li key={i}>
              <button
                type="button"
                id={btnId}
                className="track-row"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="track-art">
                  <span className="track-n">{i + 1}</span>
                  {cover ? (
                    <img className="track-cover" src={cover} alt="" width="72" height="72" loading="lazy" decoding="async" />
                  ) : (
                    <span className="track-cover track-cover--n" aria-hidden="true">{i + 1}</span>
                  )}
                </span>
                <span className="track-text">
                  <span className="track-title">{s.title}</span>
                  <span className="track-artist">{s.artist}</span>
                  {reason && <span className="track-reason">{reason}</span>}
                </span>
                <span className="track-play" aria-hidden="true" />
              </button>

              <div id={panelId} role="region" aria-labelledby={btnId} className={`track-panel${isOpen ? ' open' : ''}`}>
                <div className="track-panel-inner">
                  {isOpen && id && (
                    <div className="player-ink">
                      <SpotifyEmbed url={s.spotifyUrl} title={s.title} theme={0} />
                      <a className="player-link" href={s.spotifyUrl} target="_blank" rel="noopener">
                        Abrir en Spotify
                      </a>
                      <p className="player-note">Si no oyes la canción completa, ábrela en Spotify.</p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
