import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import { copy } from '../data/copy'
import { useLanguage } from '../context/LanguageContext'

export default function SiteFooter() {
  const { language } = useLanguage()
  const t = copy[language]

  return (
    <footer className="site-footer page-width">
      <div>
        <div className="footer-wordmark">ARCHIMEDES<span>.</span></div>
        <p>{t.footer}</p>
      </div>
      <div className="footer-meta">
        <span>{site.school}</span>
        <span>{site.cohort}</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t.back} <ArrowUpRight size={14} />
        </button>
      </div>
    </footer>
  )
}
