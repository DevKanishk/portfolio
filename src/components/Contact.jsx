import { profile } from '../data/portfolioData'
import './Contact.css'

function ContactIllustration() {
  return (
    <div className="contact-illustration" aria-hidden="true">
      <div className="contact-envelope">
        <div className="envelope-paper">
          <span />
          <span />
          <span />
        </div>
        <div className="envelope-front" />
      </div>
      <div className="contact-bubble contact-bubble--one">@</div>
      <div className="contact-bubble contact-bubble--two">✓</div>
      <div className="contact-bubble contact-bubble--three">...</div>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section-block contact-section">
      <div className="page-width contact-grid">
        <div className="contact-copy">
          <p className="section-kicker">Reach out</p>
          <h2>Let’s build something useful</h2>
          <p>
            I’m open to full-stack development opportunities and projects involving Java, Spring Boot,
            microservices, React, React Native, and C#/.NET.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="contact-phone">{profile.phone}</p>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <ContactIllustration />
      </div>
    </section>
  )
}
