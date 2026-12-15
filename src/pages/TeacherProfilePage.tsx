import { Link } from 'react-router-dom'
import { ArrowLeft, UserRound } from 'lucide-react'
import { teacher } from '../data/teacher'
import { copy } from '../data/copy'
import { useLanguage } from '../context/LanguageContext'
import StudentPortrait from '../components/StudentPortrait'
import ProfileExternalLinks from '../components/ProfileExternalLinks'

export default function TeacherProfilePage() {
  const { language } = useLanguage()
  const t = copy[language]

  if (!teacher) {
    return (
      <div className="page-width student-profile-page teacher-profile-page">
        <Link className="back-to-directory" to="/students"><ArrowLeft size={16} aria-hidden="true" /> {t.teacher.back}</Link>
        <section className="teacher-profile-empty directory-empty" aria-labelledby="teacher-empty-title">
          <div className="directory-empty-icon" aria-hidden="true"><UserRound size={27} strokeWidth={1.4} /></div>
          <div>
            <div className="section-kicker">{t.teacher.kicker}</div>
            <h1 id="teacher-empty-title">{t.teacher.fallbackTitle}</h1>
            <p>{t.teacher.fallbackDescription}</p>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="page-width student-profile-page teacher-profile-page">
      <Link className="back-to-directory" to="/students"><ArrowLeft size={16} aria-hidden="true" /> {t.teacher.back}</Link>
      <article className="student-profile-layout teacher-profile-layout">
        <div className="student-profile-portrait">
          <StudentPortrait portrait={teacher.portrait} alt={`${t.teacher.portraitAlt} ${teacher.fullName}`} eager />
        </div>
        <div className="student-profile-content">
          <div className="section-kicker">{t.teacher.kicker}</div>
          <h1>{teacher.fullName}</h1>
          {teacher.role.trim() && <p className="teacher-profile-role">{teacher.role}</p>}
          {teacher.bio.trim() && (
            <section className="student-profile-section">
              <h2>{t.teacher.biography}</h2>
              <p>{teacher.bio}</p>
            </section>
          )}
          {teacher.quote?.trim() && (
            <blockquote className="student-profile-quote">
              <span>{t.teacher.quote}</span>
              <p>“{teacher.quote}”</p>
            </blockquote>
          )}
          <ProfileExternalLinks socials={teacher.socials} labels={t.profileLinks} />
        </div>
      </article>
    </div>
  )
}
