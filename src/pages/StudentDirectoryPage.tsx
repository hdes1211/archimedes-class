import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, UsersRound, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { directoryStudents } from '../data/studentDirectory'
import { copy } from '../data/copy'
import { useLanguage } from '../context/LanguageContext'
import StudentCard from '../components/StudentCard'

function normalizeSearchText(value: string, language: 'id' | 'en') {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase(language)
}

export default function StudentDirectoryPage() {
  const { language } = useLanguage()
  const t = copy[language].directory
  const [query, setQuery] = useState('')
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null)

  const interests = useMemo(() => {
    const unique = new Map<string, string>()
    for (const interest of directoryStudents.flatMap((student) => student.interests ?? [])) {
      const label = interest.trim()
      const key = normalizeSearchText(label, language)
      if (label && !unique.has(key)) unique.set(key, label)
    }
    return [...unique.values()].sort((a, b) => a.localeCompare(b, language))
  }, [language])

  const filteredStudents = useMemo(() => {
    const search = normalizeSearchText(query.trim(), language)

    return directoryStudents.filter((student) => {
      const matchesInterest = !selectedInterest || student.interests?.some((interest) => (
        normalizeSearchText(interest.trim(), language) === normalizeSearchText(selectedInterest, language)
      ))
      const searchableText = [
        student.fullName,
        student.nickname,
        student.bio,
        ...(student.interests ?? []),
        student.funFact,
        student.quote,
      ].filter(Boolean).join(' ')
      const matchesSearch = !search || normalizeSearchText(searchableText, language).includes(search)
      return matchesInterest && matchesSearch
    })
  }, [language, query, selectedInterest])

  const hasActiveFilters = query.trim().length > 0 || selectedInterest !== null
  const emptyDirectory = directoryStudents.length === 0

  return (
    <div className="page-width directory-page">
      <header className="directory-heading-row">
        <div className="directory-heading-copy">
          <div className="section-kicker">{t.kicker} <span>/</span> 003</div>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <Link className="directory-teacher-link" to="/teacher">
            {t.teacherLink}<ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="directory-stats" aria-label={t.kicker}>
        <div className="directory-stat">
          <span>{t.totalStudents}</span>
          <strong>{site.studentCount}</strong>
        </div>
        <div className="directory-stat">
          <span>{t.publishedProfiles}</span>
          <strong>{directoryStudents.length}</strong>
        </div>
        <div className="directory-stat directory-stat-progress">
          <div className="directory-stat-progress-label">
            <span>{t.publicationProgress}</span>
            <strong>{directoryStudents.length} / {site.studentCount}</strong>
          </div>
          <progress value={directoryStudents.length} max={site.studentCount} aria-label={t.publishedCount(directoryStudents.length, site.studentCount)} />
        </div>
      </section>

      <section className="directory-controls" aria-label={t.searchLabel}>
        <div className="directory-search-wrap">
          <label className="sr-only" htmlFor="student-search">{t.searchLabel}</label>
          <div className={directoryStudents.length === 0 ? 'directory-search-field disabled' : 'directory-search-field'}>
            <Search size={18} aria-hidden="true" />
            <input
              id="student-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
              autoComplete="off"
              disabled={directoryStudents.length === 0}
            />
            {query && (
              <button className="directory-clear-search" type="button" onClick={() => setQuery('')} aria-label={t.clearSearch}>
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </div>
          {directoryStudents.length === 0 && <p className="directory-search-helper">{t.searchAvailable}</p>}
        </div>

        {interests.length > 0 && (
          <div className="directory-filters">
            <div className="directory-filter-label">{t.filterLabel}</div>
            <div className="directory-filter-options">
              <button
                className={selectedInterest === null ? 'interest-filter active' : 'interest-filter'}
                type="button"
                aria-pressed={selectedInterest === null}
                onClick={() => setSelectedInterest(null)}
              >
                {t.allInterests}
              </button>
              {interests.map((interest) => (
                <button
                  className={selectedInterest === interest ? 'interest-filter active' : 'interest-filter'}
                  key={interest}
                  type="button"
                  aria-pressed={selectedInterest === interest}
                  onClick={() => setSelectedInterest(interest)}
                >
                  {interest}
                </button>
              ))}
              {hasActiveFilters && (
                <button className="directory-clear-filters" type="button" onClick={() => { setQuery(''); setSelectedInterest(null) }}>
                  {t.clearFilters}
                </button>
              )}
            </div>
          </div>
        )}
        {!interests.length && hasActiveFilters && (
          <button className="directory-clear-filters directory-clear-search-only" type="button" onClick={() => { setQuery(''); setSelectedInterest(null) }}>
            {t.clearFilters}
          </button>
        )}
      </section>

      {directoryStudents.length > 0 && (
        <div className="directory-results-summary" aria-live="polite" aria-atomic="true">
          {t.resultCount(filteredStudents.length)}
        </div>
      )}

      {emptyDirectory ? (
        <section className="directory-empty" aria-labelledby="directory-empty-title">
          <div className="directory-empty-icon" aria-hidden="true"><UsersRound size={27} strokeWidth={1.4} /></div>
          <div>
            <h2 id="directory-empty-title">{t.emptyTitle}</h2>
            <p>{t.emptyDescription}</p>
          </div>
        </section>
      ) : filteredStudents.length === 0 ? (
        <section className="directory-empty directory-no-results" aria-labelledby="directory-no-results-title">
          <h2 id="directory-no-results-title">{t.noResultsTitle}</h2>
          <p>{t.noResultsDescription}</p>
        </section>
      ) : (
        <div className="student-card-grid">
          {filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              portraitAlt={t.portraitAlt}
              profileLink={t.profileLink}
            />
          ))}
        </div>
      )}
    </div>
  )
}
