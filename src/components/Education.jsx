import { education, certifications } from '../data/portfolioData'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section-block">
      <div className="page-width">
        <div className="section-heading">
          <p className="section-kicker">Background</p>
          <h2>Education & certifications</h2>
          <p>Formal education paired with focused certifications in programming fundamentals.</p>
        </div>

        <div className="education-grid">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card" key={item.school}>
                <div className="education-logo" aria-hidden="true">🎓</div>
                <div>
                  <h3>{item.credential}</h3>
                  <p className="education-school">{item.school}</p>
                  <p className="education-period">{item.period}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="certifications-card">
            <h3>Certifications</h3>
            <ul className="certifications-list">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
