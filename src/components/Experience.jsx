import { experiences } from '../data/portfolioData'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="page-width">
        <div className="section-heading">
          <p className="section-kicker">Where I’ve worked</p>
          <h2>Work experience</h2>
          <p>Hands-on engineering across business software, automation, integrations, and cloud delivery.</p>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article className="experience-card" key={`${experience.company}-${experience.role}`}>
              <div className="experience-logo" aria-hidden="true">{experience.monogram}</div>
              <div className="experience-body">
                <div className="experience-head">
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="experience-company">{experience.company}</p>
                  </div>
                  <div className="experience-meta">
                    <span>{experience.period}</span>
                    <span>{experience.location}</span>
                  </div>
                </div>
                <p className="experience-description">{experience.description}</p>
                <ul className="experience-highlights">
                  {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
