import { ArrowLeft, Construction } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { copy } from '../data/copy'

type Props = { section: string; subtitle: string }

export default function ArchivePage({ section, subtitle }: Props) {
  const { language } = useLanguage()
  const t = copy[language]

  return (
    <section className="page-width placeholder-page">
      <div className="section-kicker">ARCHIMEDES CLASS <span>/</span> ARCHIVE</div>
      <span className="placeholder-icon"><Construction size={22} /></span>
      <h1>{section}<span>.</span></h1>
      <p>{subtitle}</p>
      <div className="placeholder-status"><span className="status-dot" /> {t.pages.status}</div>
      <Link className="text-link" to="/"><ArrowLeft size={15} /> {t.pages.backHome}</Link>
    </section>
  )
}
