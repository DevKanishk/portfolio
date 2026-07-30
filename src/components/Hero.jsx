import { profile } from '../data/portfolioData'
import './Hero.css'

function SocialIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7A11.3 11.3 0 0 0 8.4 22.8c.6.1.8-.3.8-.6v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.6-1.4-5.6-6a4.7 4.7 0 0 1 1.2-3.2 4.4 4.4 0 0 1 .1-3.1s1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2a4.4 4.4 0 0 1 .1 3.1 4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.6 6 .4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A11.3 11.3 0 0 0 12 .7Z" /></svg>
    )
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.3 7.8H1.7V22h3.6V7.8ZM3.5 2A2.1 2.1 0 1 0 3.5 6.2 2.1 2.1 0 0 0 3.5 2Zm18.8 11.9c0-4.3-2.3-6.4-5.4-6.4a4.7 4.7 0 0 0-4.2 2.3v-2h-3.6c0 1.3.1 14.2.1 14.2h3.6v-7.9c0-.4 0-.8.2-1.1.4-.8 1.1-1.7 2.5-1.7 1.8 0 2.6 1.4 2.6 3.4V22h3.6l.6-8.1Z" /></svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h14a2.5 2.5 0 0 1 2.5 2.5v13A2.5 2.5 0 0 1 19 21H5a2.5 2.5 0 0 1-2.5-2.5v-13Zm2.2-.4 7.3 5.7 7.3-5.7H4.7Zm14.8 2.3-6.9 5.4a1 1 0 0 1-1.2 0L4.5 7.4v11.1c0 .3.2.5.5.5h14c.3 0 .5-.2.5-.5V7.4Z" /></svg>
  )
}

function HeroIllustration() {
  return (
    <div className="hero-visual" aria-label="Illustration of a developer working across connected applications" role="img">
      <div className="hero-orbit hero-orbit--one" />
      <div className="hero-orbit hero-orbit--two" />
      <div className="visual-window">
        <div className="visual-window-bar"><span /><span /><span /></div>
        <div className="visual-code">
          <span className="code-line code-line--one" />
          <span className="code-line code-line--two" />
          <span className="code-line code-line--three" />
          <span className="code-line code-line--four" />
          <div className="visual-terminal">
            <span>&gt; build --production</span>
            <span className="terminal-success">✓ all services healthy</span>
          </div>
        </div>
      </div>
      <div className="visual-node visual-node--react"><strong>R</strong><span>React</span></div>
      <div className="visual-node visual-node--dotnet"><strong>.N</strong><span>.NET</span></div>
      <div className="visual-node visual-node--java"><strong>J</strong><span>Java</span></div>
      <div className="visual-node visual-node--cloud"><strong>☁</strong><span>Cloud</span></div>
      <div className="visual-person">
        <div className="person-head" />
        <div className="person-body" />
        <div className="person-arm person-arm--left" />
        <div className="person-arm person-arm--right" />
      </div>
    </div>
  )
}

export default function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`

  return (
    <section id="top" className="hero section-block">
      <div className="page-width hero-grid">
        <div className="hero-copy reveal">
          <p className="hero-kicker">Hello, I’m</p>
          <h1>{profile.name}<span className="wave" aria-label="waving hand">👋</span></h1>
          <h2>{profile.role}</h2>
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="social-links" aria-label="Social links">
            <a href={`mailto:${profile.email}`} aria-label="Email"><SocialIcon type="email" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon type="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon type="linkedin" /></a>
          </div>

          <div className="hero-actions">
            <a className="button button--primary" href="#contact">Contact me</a>
            <a className="button button--secondary" href={resumeUrl} target="_blank" rel="noreferrer">View résumé</a>
          </div>
        </div>
        <HeroIllustration />
      </div>
    </section>
  )
}
