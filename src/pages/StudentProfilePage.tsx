import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { directoryStudents } from '../data/studentDirectory'
import { copy } from '../data/copy'
import { useLanguage } from '../context/LanguageContext'
import StudentPortrait from '../components/StudentPortrait'
import StudentGallery from '../components/StudentGallery'
import ProfileExternalLinks from '../components/ProfileExternalLinks'

export default function StudentProfilePage() {
  const { studentId } = useParams()
  const { language } = useLanguage()
  const languageCopy = copy[language]
  const t = languageCopy.directory
  const profileCopy = t.profile
  const student = directoryStudents.find((item) => item.id === studentId)

  if (!student) {
    return (
      <div className="page-width student-profile-page">
        <Link className="back-to-directory" to="/students"><ArrowLeft size={16} aria-hidden="true" /> {profileCopy.back}</Link>
        <section className="profile-not-found" aria-labelledby="profile-not-found-title">
          <div className="section-kicker">{profileCopy.kicker} <span>/</span> 404</div>
          <h1 id="profile-not-found-title">{profileCopy.notFoundTitle}</h1>
          <p>{profileCopy.notFoundDescription}</p>
        </section>
      </div>
    )
  }

  const interests = (student.interests ?? []).map((interest) => interest.trim()).filter(Boolean)

  return (
    <div className="page-width student-profile-page">
      <Link className="back-to-directory" to="/students"><ArrowLeft size={16} aria-hidden="true" /> {profileCopy.back}</Link>
      <article className="student-profile-layout">
        <div className="student-profile-portrait" key={student.id}>
          <StudentPortrait portrait={student.portrait} alt={`${t.portraitAlt} ${student.fullName}`} eager />
        </div>
        <div className="student-profile-content">
          <div className="section-kicker">{profileCopy.kicker} <span>/</span> {student.id}</div>
          <h1>{student.fullName}</h1>
          {student.nickname?.trim() && <p className="student-profile-nickname">{student.nickname}</p>}

          {student.bio?.trim() && (
            <section className="student-profile-section">
              <h2>{profileCopy.biography}</h2>
              <p>{student.bio}</p>
            </section>
          )}
          {interests.length > 0 && (
            <section className="student-profile-section">
              <h2>{profileCopy.interests}</h2>
              <ul className="student-interest-list student-profile-interests">
                {interests.map((interest) => <li className="student-interest-tag" key={interest}>{interest}</li>)}
              </ul>
            </section>
          )}
          {student.funFact?.trim() && (
            <section className="student-profile-section">
              <h2>{profileCopy.funFact}</h2>
              <p>{student.funFact}</p>
            </section>
          )}
          {student.quote?.trim() && (
            <blockquote className="student-profile-quote">
              <span>{profileCopy.quote}</span>
              <p>“{student.quote}”</p>
            </blockquote>
          )}
          <ProfileExternalLinks spotifyUrl={student.spotifyUrl} socials={student.socials} labels={languageCopy.profileLinks} />
        </div>
      </article>
      <StudentGallery
        key={student.id}
        photos={student.gallery}
        heading={profileCopy.gallery}
        photoAlt={(index) => profileCopy.galleryPhotoAlt(student.fullName, index)}
      />
    </div>
  )
}
