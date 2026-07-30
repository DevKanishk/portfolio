import { projects } from '../data/portfolioData'
import './Projects.css'

function ProjectIcon({ index }) {
  const symbols = ['⌁', '◫', '✓', '▣', '⇄', '◉']
  return <span aria-hidden="true">{symbols[index % symbols.length]}</span>
}

export default function Projects() {
  return (
    <section id="projects" className="section-block section-tint">
      <div className="page-width">
        <div className="section-heading section-heading--center">
          <p className="section-kicker">Selected work</p>
          <h2>Projects I’ve built</h2>
          <p>Production systems and learning projects spanning workflow automation, messaging, portals, mobile, and integrations.</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${project.featured ? 'project-card--featured' : ''}`} key={project.name}>
              <div className="project-card-top">
                <div className="project-icon"><ProjectIcon index={index} /></div>
                <span className={`project-status project-status--${project.status.toLowerCase().replaceAll(' ', '-')}`}>
                  {project.status}
                </span>
              </div>
              <p className="project-period">{project.period}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-impact"><strong>Impact:</strong> {project.impact}</p>
              <div className="project-stack">
                {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              {project.links.length > 0 && (
                <div className="project-links">
                  {project.links.map((link) => (
                    <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} ↗</a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
