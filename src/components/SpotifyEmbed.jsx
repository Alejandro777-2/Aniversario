import { trackId } from '../lib/spotify.js'

// No quitar "encrypted-media" del atributo allow: sin él Spotify solo reproduce fragmentos.
export default function SpotifyEmbed({ url, title, height = 152, theme }) {
  const id = trackId(url)
  if (!id) return null

  const themeParam = theme === 0 ? '&theme=0' : ''
  return (
    <iframe
      className="embed"
      title={`Spotify: ${title}`}
      src={`https://open.spotify.com/embed/track/${id}?utm_source=generator${themeParam}`}
      width="100%"
      height={height}
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
    />
  )
}
