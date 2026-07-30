import { useState } from 'react'
import { profile } from '../data/portfolioData'
import './Header.css'

const links = [
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="header">
      <div className="page-width header-inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Back to top">
          <span className="brand-bracket">&lt;</span>
          <span className="brand-name">{profile.username}</span>
          <span className="brand-bracket">/&gt;</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header-nav ${open ? 'header-nav--open' : ''}`} aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span className="theme-toggle-track">
              <span className="theme-toggle-thumb">{theme === 'dark' ? '☾' : '☀'}</span>
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
