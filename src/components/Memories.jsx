import SectionHead from './SectionHead.jsx'
import FlipCard from './FlipCard.jsx'
import { memories } from '../data/content.js'

export default function Memories() {
  return (
    <section aria-labelledby="t-recuerdos">
      <SectionHead id="t-recuerdos" kicker="Las escenas · toca para voltear" title="Recuerdos del primer año" />
      <div className="memories">
        {memories.map((m, i) => (
          <FlipCard key={m.photo} index={i} {...m} />
        ))}
      </div>
    </section>
  )
}
