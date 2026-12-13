import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { site } from '../data/site'
import { copy } from '../data/copy'
import { useLanguage } from '../context/LanguageContext'

type Theme = 'dark' | 'light'

export default function SiteHeader() {
  const { language, setLanguage } = useLanguage()
  const t = copy[language]
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem('archimedes-theme')
    return saved === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('archimedes-theme', theme)
  }, [theme])

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/students', label: t.nav.students },
    { to: '/memories', label: t.nav.memories },
    { to: '/journey', label: t.nav.journey },
    { to: '/messages', label: t.nav.messages },
    { to: '/archive', label: t.nav.archive },
  ]

  return (
    <header className="site-header-wrap" id="top">
      <div className="site-header glass-panel">
        <NavLink className="brand" to="/" aria-label={language === 'id' ? 'Beranda Archimedes Class' : 'Archimedes Class home'}>
          <span className="brand-mark" aria-hidden="true">A<span>.</span></span>
          <span className="brand-copy">
            <strong>ARCHIMEDES</strong>
            <small>CLASS · 2024–27</small>
          </span>
        </NavLink>

        <nav className="main-nav" aria-label={language === 'id' ? 'Navigasi utama' : 'Main navigation'}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-tools">
          <div className="language-toggle" role="group" aria-label={language === 'id' ? 'Pilih bahasa' : 'Select language'}>
            <button type="button" className={language === 'id' ? 'language-option active' : 'language-option'} onClick={() => setLanguage('id')} aria-pressed={language === 'id'}>ID</button>
            <button type="button" className={language === 'en' ? 'language-option active' : 'language-option'} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button>
          </div>
          <button
            className="theme-toggle icon-button"
            type="button"
            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            aria-label={language === 'id'
              ? `Ubah ke mode ${theme === 'dark' ? 'terang' : 'gelap'}`
              : `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={language === 'id'
              ? `Ubah ke mode ${theme === 'dark' ? 'terang' : 'gelap'}`
              : `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </div>
      <div className="mobile-nav-hint" aria-hidden="true">{language === 'id' ? 'Geser untuk menjelajahi arsip →' : 'Swipe to explore the archive →'}</div>
      <span className="sr-only">{site.name}</span>
    </header>
  )
}
