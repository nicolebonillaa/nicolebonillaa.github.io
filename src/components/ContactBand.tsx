import { site } from '../data/site'

interface Props {
  showLookingFor?: boolean
}

export default function ContactBand({ showLookingFor = true }: Props) {
  return (
    <section id="about" className="about-band">
      <div className="container band-grid">
        {showLookingFor ? (
          <div className="looking">
            <p className="contact-title">Looking for</p>
            <p>{site.lookingFor}</p>
          </div>
        ) : (
          <div />
        )}

        <div id="contact" className="contact">
          <h2 className="contact-title">Contact</h2>
          <div className="contact-links">
            <a className="btn btn-light" href={`mailto:${site.email}`}>
              Email
            </a>
            {site.linkedin && (
              <a className="btn btn-light" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            <a className="btn btn-light" href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}