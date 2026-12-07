import SectionHead from './SectionHead.jsx'
import { letter } from '../data/content.js'

export default function Letter() {
  return (
    <section aria-labelledby="t-carta">
      <SectionHead id="t-carta" kicker="Después de los créditos" title="Escena post-créditos" />
      <div className="letter">
        {letter.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="sign">{letter.signature}</p>
      </div>
    </section>
  )
}
