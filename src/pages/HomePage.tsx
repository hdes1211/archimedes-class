import { ArrowDownRight, ArrowRight, ArrowUpRight, Camera, Clock3, Users, Images, Milestone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { copy } from '../data/copy'
import { useLanguage } from '../context/LanguageContext'

const destinations = [
  { number: '01', to: '/students', icon: Users },
  { number: '02', to: '/memories', icon: Images },
  { number: '03', to: '/journey', icon: Milestone },
]

export default function HomePage() {
  const { language } = useLanguage()
  const t = copy[language]
  const graduationText = site.graduationDate
    ? new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-GB', { dateStyle: 'long' }).format(new Date(`${site.graduationDate}T00:00:00`))
    : t.stats.graduation

  return (
    <div className="page-width home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> {site.school} <span className="eyebrow-divider">/</span> {site.cohort}</div>
          <h1>{t.hero.titleA}<br /><span>{t.hero.titleB}</span></h1>
          <p className="hero-lede">{site.motto || t.hero.lede}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/students">{t.hero.primary} <ArrowUpRight size={16} /></Link>
            <Link className="text-link" to="/memories">{t.hero.secondary} <ArrowDownRight size={16} /></Link>
          </div>
          <div className="hero-footnote">
            <span className="footnote-line" />
            <span>{t.hero.footnote}</span>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-photo-frame">
            <img src={site.heroImage} alt={language === 'id' ? 'Ilustrasi sementara untuk foto bersama kelas Archimedes' : 'Abstract placeholder artwork for the Archimedes Class group photograph'} />
            <div className="photo-overlay-top"><span>FIG. 01</span><span>{language === 'id' ? 'KELAS KITA, BERSAMA' : 'THE CLASS, TOGETHER'}</span></div>
            <div className="photo-overlay-bottom">
              <div>
                <span className="photo-caption-label">{language === 'id' ? 'BAB YANG KITA BAGIKAN' : 'OUR SHARED CHAPTER'}</span>
                <strong>Archimedes Class</strong>
              </div>
              <span className="photo-index">24—27</span>
            </div>
          </div>
          <div className="floating-note glass-panel">
            <span className="floating-note-icon"><Camera size={15} /></span>
            <span><strong>{site.studentCount} {language === 'id' ? 'cerita' : 'stories'}</strong><small>{language === 'id' ? 'dan terus bertambah' : 'and counting'}</small></span>
          </div>
          <div className="hero-visual-index">AC — 001</div>
        </div>
      </section>

      <section className="stats-row" aria-label={language === 'id' ? 'Informasi kelas' : 'Class information'}>
        <div className="stat-item"><span className="stat-number">{String(site.studentCount).padStart(2, '0')}</span><span className="stat-label">{t.stats.students}</span></div>
        <div className="stat-item"><span className="stat-number">03</span><span className="stat-label">{t.stats.years}</span></div>
        <div className="stat-item"><span className="stat-number">{site.cohort}</span><span className="stat-label">{t.stats.cohort}</span></div>
        <div className="stat-note"><Clock3 size={15} /><span>{graduationText}</span></div>
      </section>

      <section className="intro-section section-space">
        <div className="section-kicker">{t.intro.kicker} <span>—</span> 001</div>
        <div className="intro-grid">
          <h2>{t.intro.headingA}<br />{t.intro.headingB}</h2>
          <div className="intro-body">
            <p>{t.intro.body}</p>
            <p className="intro-secondary">{t.intro.secondary}</p>
          </div>
        </div>
      </section>

      <section className="destination-section section-space">
        <div className="section-heading-row">
          <div>
            <div className="section-kicker">{t.archive.kicker} <span>—</span> 002</div>
            <h2>{t.archive.heading}</h2>
          </div>
          <span className="section-aside">{t.archive.aside} <ArrowDownRight size={15} /></span>
        </div>
        <div className="destination-grid">
          {destinations.map((item, index) => {
            const Icon = item.icon
            const content = t.archive.destinations[index]
            return (
              <Link className="destination-card" key={item.number} to={item.to}>
                <div className="destination-card-top"><span>{item.number}</span><Icon size={19} strokeWidth={1.6} /></div>
                <div className="destination-card-bottom">
                  <span className="destination-label">{content.label}</span>
                  <h3>{content.title}</h3>
                  <p>{content.description}</p>
                  <span className="destination-arrow"><ArrowRight size={17} /></span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="closing-note glass-panel section-space">
        <div className="closing-index">{t.closing.kicker}</div>
        <p>{t.closing.text}</p>
        <Link to="/messages" className="text-link">{t.closing.link} <ArrowUpRight size={15} /></Link>
      </section>
    </div>
  )
}
