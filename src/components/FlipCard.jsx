import { useState } from 'react'
import { shortDate, longDate } from '../lib/format.js'

const scene = (i) => `Escena ${String(i + 1).padStart(2, '0')}`

export default function FlipCard({ index, photo, date, text, rotate = 0, focus }) {
  const [flipped, setFlipped] = useState(false)
  const style = { '--r': `${rotate}deg`, ...(focus ? { '--focus': focus } : {}) }

  return (
    <button
      type="button"
      className={`flip${flipped ? ' is-flipped' : ''}`}
      style={style}
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
    >
      <span className="flip-inner">
        <span className="face front" aria-hidden={flipped}>
          <span className="pic">
            <img src={photo} alt={`Recuerdo ${index + 1}`} loading="lazy" />
            <span className="overlay">
              <span className="scene">{scene(index)}</span>
              {date && <span className="date">{shortDate(date)}</span>}
            </span>
          </span>
        </span>
        <span className="face back" aria-hidden={!flipped}>
          <span className="scene">{scene(index)}</span>
          {date && <span className="date">{longDate(date)}</span>}
          <span className="text">{text}</span>
        </span>
      </span>
    </button>
  )
}
