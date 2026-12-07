// Acepta https://open.spotify.com/track/ID?si=..., https://open.spotify.com/intl-es/track/ID o spotify:track:ID
export function trackId(input) {
  if (!input) return null
  const match = String(input).match(/track[/:]([A-Za-z0-9]{22})/)
  return match ? match[1] : null
}
