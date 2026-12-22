import { useEffect } from 'react'
import Hero from '../components/Hero'
import Highlights from '../components/Highlights'
import FeatureCard from '../components/FeatureCard'
import SmallCard from '../components/SmallCard'
import ContactBand from '../components/ContactBand'
import { featured, others } from '../data/projects'

export default function Home() {
  useEffect(() => {
    document.title = 'Nicole Uribe | Full-Stack Developer'
  }, [])

  return (
    <>
      <Hero />
      <Highlights />

      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Things I&rsquo;ve made</h2>
          <p className="muted section-sub">A few projects I&rsquo;m proud of, with the story behind each one.</p>

          <div className="feature-list">
            {featured.map((p, i) => (
              <FeatureCard key={p.slug} project={p} mirror={i % 2 === 1} />
            ))}
          </div>

          <div className="small-grid">
            {others.map((p) => (
              <SmallCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
