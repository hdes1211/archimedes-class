import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Student } from '../data/students'
import StudentPortrait from './StudentPortrait'

type StudentCardProps = {
  student: Student
  portraitAlt: string
  profileLink: string
}

export default function StudentCard({ student, portraitAlt, profileLink }: StudentCardProps) {
  const interests = (student.interests ?? []).map((interest) => interest.trim()).filter(Boolean).slice(0, 3)

  return (
    <Link className="student-card" to={`/students/${encodeURIComponent(student.id)}`}>
      <div className="student-card-portrait">
        <StudentPortrait portrait={student.portrait} alt={`${portraitAlt} ${student.fullName}`} />
      </div>
      <div className="student-card-content">
        <div className="student-card-name-row">
          <div>
            <h2>{student.fullName}</h2>
            {student.nickname?.trim() && <p className="student-card-nickname">{student.nickname}</p>}
          </div>
          <ArrowUpRight className="student-card-arrow" size={18} aria-hidden="true" />
        </div>
        {student.bio?.trim() && <p className="student-card-bio">{student.bio}</p>}
        {interests.length > 0 && (
          <ul className="student-interest-list" aria-label={interests.join(', ')}>
            {interests.map((interest) => <li className="student-interest-tag" key={interest}>{interest}</li>)}
          </ul>
        )}
        <span className="student-card-link-label">{profileLink}</span>
      </div>
    </Link>
  )
}
