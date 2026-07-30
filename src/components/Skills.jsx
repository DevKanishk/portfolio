import { capabilities } from '../data/portfolioData'
import './Skills.css'

const iconLabels = {
  frontend: ['</>', 'UI'],
  backend: ['{ }', 'API'],
  cloud: ['↗', 'OPS'],
}

function SkillsIllustration() {
  return (
    <div className="skills-illustration" aria-hidden="true">
      <div className="skills-screen">
        <div className="skills-screen-top"><span /><span /><span /></div>
        <div className="skills-layout">
          <div className="skills-sidebar">
            <i /><i /><i /><i />
          </div>
          <div className="skills-main-panel">
            <div className="skills-chart">
              <span style={{ height: '42%' }} />
              <span style={{ height: '70%' }} />
              <span style={{ height: '55%' }} />
              <span style={{ height: '88%' }} />
              <span style={{ height: '68%' }} />
            </div>
            <div className="skills-lines"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <div className="skills-float skills-float--api">API</div>
      <div className="skills-float skills-float--db">DB</div>
      <div className="skills-float skills-float--cloud">CLOUD</div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-block section-tint">
      <div className="page-width">
        <div className="section-heading section-heading--center">
          <p className="section-kicker">What I do</p>
          <h2>Skills & capabilities</h2>
          <p>I work across the full delivery lifecycle, from interface design to production deployment.</p>
        </div>

        <div className="skills-intro-grid">
          <SkillsIllustration />
          <div className="skills-intro-copy">
            <h3>Full-stack development with a business-first mindset</h3>
            <p>
              My focus is not just writing code. I map the workflow, understand the operational problem,
              select a maintainable architecture, and build the complete solution around it.
            </p>
            <div className="skills-chip-cloud">
              {capabilities.flatMap((item) => item.skills).filter((value, index, array) => array.indexOf(value) === index).map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.title}>
              <div className={`capability-icon capability-icon--${capability.icon}`}>
                <strong>{iconLabels[capability.icon][0]}</strong>
                <small>{iconLabels[capability.icon][1]}</small>
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <ul>
                {capability.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
