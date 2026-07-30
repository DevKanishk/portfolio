import { profile } from '../data/portfolioData'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page-width footer-inner">
        <p>Made with care by {profile.name}</p>
        <p>© {new Date().getFullYear()} · React + Vite · GitHub Pages ready</p>
      </div>
    </footer>
  )
}
