import { Link } from 'react-router-dom'
import { site } from '../data/site'
import Sparkle from './Sparkle'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1>
            Hi, I&rsquo;m {site.firstName}! I&rsquo;m a <span className="nowrap">full-stack</span> developer,
            designer, and maker of helpful health apps.
          </h1>
          <p className="lead">{site.intro}</p>
          <div className="hero-buttons">
            <Link className="btn btn-dark" to="/#projects">
              See my projects
            </Link>
            <Link className="btn btn-light" to="/#about">
              Read about me
            </Link>
          </div>
        </div>

        <div className="hero-art">
          <Sparkle className="s1" size={56} color="var(--sage)" />
          <Sparkle className="s2" size={40} color="var(--blue2)" />
          <Sparkle className="s3" size={46} color="var(--butter)" />
          <div className="arch">
            {site.photo ? (
              <img src={site.photo} alt={site.photoAlt} />
            ) : (
              <span className="hand">
                your photo
                <br />
                here
              </span>
            )}
          </div>
          <span className="sticker sticker-hello">hello!</span>
          <span className="sticker sticker-csun">CS @ CSUN &rsquo;27</span>
        </div>
      </div>
    </section>
  )
}
