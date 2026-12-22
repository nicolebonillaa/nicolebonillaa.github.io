import { site } from '../data/site'
import Sparkle from './Sparkle'

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Highlights">
      <div className="container highlights-inner">
        {site.highlights.map((h) => (
          <div className="highlight" key={h}>
            <Sparkle size={34} color="#fff" />
            <span>{h}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
