import useElapsed from '../hooks/useElapsed.js'
import { couple, hero, firstDate } from '../data/content.js'
import { coverPhoto } from '../assets/index.js'

const pad = (n) => String(n).padStart(2, '0')
const hasPlaceholder = (s) => s.includes('[')

export default function Hero() {
  const { days, hours, minutes, seconds } = useElapsed(couple.startedAt)

  return (
    <header className="hero">
      <div className="cover">
        <img className="cover-img" src={coverPhoto} alt={`${couple.yourName} y ${couple.partnerName}`} />
        <div className="cover-content">
          <p className="credits">
            <span>Un film de {couple.yourName}</span>
            <span>Con {couple.partnerName}</span>
          </p>
          <h1>Un año contigo</h1>

          <div className="counter-block">
            <p className="counter-label">Llevamos</p>
            <div className="counter" aria-label="Tiempo que llevamos juntos">
              <div className="tick"><b>{days}</b><span>días</span></div>
              <div className="tick"><b>{pad(hours)}</b><span>horas</span></div>
              <div className="tick"><b>{pad(minutes)}</b><span>minutos</span></div>
              <div className="tick"><b>{pad(seconds)}</b><span>segundos</span></div>
            </div>
            <p className="counter-note">{hero.counterNote}</p>
          </div>
        </div>
      </div>

      <p className="hero-sub">{hero.sub}</p>

      <div className="ticket">
        <span className="ticket-stub" aria-hidden="true">Admit one</span>
        <span className="ticket-main">
          <span className="ticket-title">{firstDate.film}</span>
          <span className="ticket-sub">Nuestra primera cita</span>
          {!hasPlaceholder(firstDate.date) && (
            <span className="ticket-date">{firstDate.date}</span>
          )}
        </span>
      </div>
    </header>
  )
}
