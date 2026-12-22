import type { SmallProject } from '../data/projects'
import Sparkle from './Sparkle'

export default function SmallCard({ project }: { project: SmallProject }) {
  const content = (
    <>
      <h3>{project.title}</h3>
      <p className="muted">{project.summary}</p>
      <span className="tag-pill">{project.tag}</span>
      <Sparkle className="small-sparkle" size={40} color="#fff" />
    </>
  )

  if (project.href) {
    return (
      <a className={`small-card small-${project.color}`} href={project.href} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }
  return <div className={`small-card small-${project.color}`}>{content}</div>
}
