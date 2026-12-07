import Hero from './components/Hero.jsx'
import Memories from './components/Memories.jsx'
import Soundtrack from './components/Soundtrack.jsx'
import Reasons from './components/Reasons.jsx'
import Letter from './components/Letter.jsx'
import Extras from './components/Extras.jsx'
import Surprise from './components/Surprise.jsx'
import { couple } from './data/content.js'

export default function App() {
  return (
    <main>
      <Hero />
      <Memories />
      <Soundtrack />
      <Reasons />
      <Letter />
      <Extras />
      <Surprise />
      <footer>
        <span className="fin">Fin</span>
        <span>Pero primero, el postre.</span>
        <span className="colophon">{couple.anniversaryDate} · hecho línea por línea</span>
      </footer>
    </main>
  )
}
