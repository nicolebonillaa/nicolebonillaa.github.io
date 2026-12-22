import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import Phone from './Phone'
import Sparkle from './Sparkle'

interface Props {
  project: Project
  mirror?: boolean
}

export default function FeatureCard({ project, mirror = false }: Props) {
  const shots = project.screenshots
  return (
    <article className={`feature ${mirror ? 'mirror' : ''}`}>
      <div className={`panel panel-${project.panel}`}>
        <Phone
          className="p1"
          image={shots[0]}
          alt={`${project.title} screenshot`}
        />
        <Phone
          className="p2"
          image={shots[1]}
          alt={`${project.title} screenshot`}
        />
        <Sparkle className="panel-sparkle" size={40} color="#fff" />
      </div>

      <div className="feature-text">
        <div className="title-row">
          {project.icon && <img className="app-icon" src={project.icon} alt="" />}
          <h3>{project.title}</h3>
        </div>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="muted">{project.summary}</p>
        <p className="hand green role">{project.role}</p>
        {project.caseStudy ? (
          <Link className="btn btn-dark" to={`/projects/${project.slug}`}>
            Read the case study &rarr;
          </Link>
        ) : (
          <span className="btn btn-disabled" aria-disabled="true">
            Case study coming soon
          </span>
        )}
      </div>
    </article>
  )
}
