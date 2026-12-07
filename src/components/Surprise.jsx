import { useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { surprise } from '../data/content.js'
import { weekdayDate } from '../lib/format.js'

const hasBracket = (v) => typeof v === 'string' && v.includes('[')

export default function Surprise() {
  const [open, setOpen] = useState(false)

  const reveal = () => {
    setOpen(true)
    if (import.meta.env.DEV) {
      const pending = Object.entries(surprise)
        .filter(([, v]) => hasBracket(v))
        .map(([k]) => k)
      if (pending.length) {
        console.warn('surprise: campos pendientes entre [corchetes]:', pending.join(', '))
      }
    }
  }

  return (
    <section aria-labelledby="t-sorpresa">
      <SectionHead id="t-sorpresa" kicker="Todavía no acaba" title="Una última escena" />
      <div className="surprise">
        {!open ? (
          <button
            type="button"
            className="surprise-closed"
            aria-expanded="false"
            onClick={reveal}
          >
            <span className="surprise-teaser">{surprise.teaser}</span>
            <span className="surprise-open">{surprise.openLabel}</span>
          </button>
        ) : (
          <div className="surprise-reveal" aria-live="polite">
            <p className="surprise-kicker">Nuestra próxima escena</p>
            <p className="surprise-film">{surprise.film}</p>
            <p className="surprise-tickets">{surprise.tickets}</p>
            <dl className="surprise-meta">
              <div><dt>Fecha</dt><dd>{weekdayDate(surprise.date)}</dd></div>
              <div><dt>Hora</dt><dd>{surprise.time}</dd></div>
              <div><dt>Cine</dt><dd>{surprise.cinema}</dd></div>
              {surprise.seats && <div><dt>Asientos</dt><dd>{surprise.seats}</dd></div>}
            </dl>
            <p className="surprise-line">{surprise.line}</p>
          </div>
        )}
      </div>
    </section>
  )
}
