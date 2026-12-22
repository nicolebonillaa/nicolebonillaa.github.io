import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies'
import ContactBand from '../components/ContactBand'
import Phone from '../components/Phone'
import Sparkle from '../components/Sparkle'
import NotFound from './NotFound'

import sipIcon from '../assets/icons/simply-sip-icon.png'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const cs = caseStudies.find((c) => c.slug === slug)

  useEffect(() => {
    if (cs) document.title = `${cs.title} case study | Nicole Uribe`
  }, [cs])

  if (!cs) return <NotFound />

  return (
    <>
      <article className="case-study">
        <header className="cs-header">
          <div className="container">
            <Link className="back-link" to="/#projects">
              &larr; Back to projects
            </Link>
            <p className="hand green">Senior design project</p>
            <div className="cs-title-row">
              <div className ="title-row title-row-lg">
                <img className="app-icon" src={sipIcon} alt="" />
                <h1>{cs.title}</h1>
              </div>
              <span className="sticker sticker-ios">{cs.sticker}</span>
              <Sparkle className="cs-s1" size={56} color="var(--sage)" />
              <Sparkle className="cs-s2" size={34} color="var(--blue2)" />
            </div>
            <p className="cs-summary">{cs.summary}</p>

            <dl className="meta-card">
              {cs.meta.map((m) => (
                <div key={m.label}>
                  <dt className="hand green">{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container">
          <div className="hero-panel" role="img" aria-label={`${cs.title} app screens`}>
            <Sparkle className="hp-s1" size={46} color="#fff" />
            <Sparkle className="hp-s2" size={56} color="#fff" />
            <div className="hero-phones">
              {cs.screens.map((label, i) => (
                <Phone
                  key={label}
                  label={label}
                  image={cs.images[i]}
                  alt={`${cs.title} ${label} screen`}
                  className={i === 1 ? 'center' : i === 0 ? 'left' : 'right'}
                />
              ))}
            </div>
            <span className="sticker sticker-rn">React Native</span>
          </div>

          <section className="cs-section">
            <h2>The problem</h2>
            <div className="cs-body">
              <p className="big">{cs.problem}</p>
            </div>
          </section>

          <section className="cs-section">
            <h2>What I built</h2>
            <div className="cs-body">
              <p className="big">{cs.built.intro}</p>
              <div className="built-cards">
                {cs.built.cards.map((c) => (
                  <div key={c.title} className={`built-card bc-${c.color}`}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <Sparkle className="bc-sparkle" size={36} color="#fff" />
                  </div>
                ))}
              </div>
              <p className="muted">{cs.built.note}</p>
            </div>
          </section>

          <section className="cs-section">
            <h2>Decisions and challenges</h2>
            <ol className="cs-body decisions">
              {cs.decisions.map((d, i) => (
                <li key={d.title}>
                  <span className="num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{d.title}</h3>
                    <p className="muted">{d.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="cs-section">
            <h2>How we worked</h2>
            <div className="cs-body">
              <p className="big">{cs.process}</p>
            </div>
          </section>

          <section className="cs-section">
            <h2>What I learned</h2>
            <div className="cs-body">
              {cs.learned.map((l) => (
                <p key={l} className="big">
                  {l}
                </p>
              ))}
              <div className="cs-links">
                {cs.links.map((l) => (
                  <a
                    key={l.href}
                    className={`btn ${l.primary ? 'btn-dark' : 'btn-light'}`}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>

      <ContactBand/>
    </>
  )
}
