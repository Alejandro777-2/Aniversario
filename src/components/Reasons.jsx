import { useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { reasons } from '../data/content.js'

export default function Reasons() {
  const [open, setOpen] = useState(() => new Set())
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section aria-labelledby="t-razones">
      <SectionHead id="t-razones" kicker="Los créditos · toca para leer" title="Razones por las que te quiero" />
      <div className="reasons">
        {reasons.map((r, i) => {
          const isOpen = open.has(i)
          const style = { '--r': `${r.rotate}deg`, '--t': `${r.tape}deg`, ...(r.focus ? { '--focus': r.focus } : {}) }
          return (
            <button
              key={r.photo || r.video}
              type="button"
              className="reason"
              style={style}
              aria-pressed={isOpen}
              onClick={() => toggle(i)}
            >
              <span className="pic">
                {r.video ? (
                  <video
                    src={r.video}
                    muted
                    loop
                    playsInline
                    autoPlay={!reduce}
                    preload="metadata"
                    aria-label={`Razón ${i + 1}`}
                  />
                ) : (
                  <img src={r.photo} alt={`Razón ${i + 1}`} loading="lazy" />
                )}
                <span className="veil" aria-hidden={!isOpen}>
                  <span>{r.text}</span>
                </span>
              </span>
              <span className="label">
                razón {i + 1}
                <small>{isOpen ? (r.video ? 'ver video' : 'ver foto') : 'toca para leer'}</small>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
