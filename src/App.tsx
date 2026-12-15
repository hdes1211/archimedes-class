import { Route, Routes } from 'react-router-dom'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import HomePage from './pages/HomePage'
import ArchivePage from './pages/ArchivePage'
import StudentDirectoryPage from './pages/StudentDirectoryPage'
import StudentProfilePage from './pages/StudentProfilePage'
import TeacherProfilePage from './pages/TeacherProfilePage'
import { useLanguage } from './context/LanguageContext'
import { copy } from './data/copy'

export default function App() {
  const { language } = useLanguage()
  const t = copy[language]

  return (
    <div className="site-shell">
      <button
        className="skip-link"
        type="button"
        onClick={() => {
          const main = document.getElementById('main-content')
          main?.focus({ preventScroll: true })
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
          main?.scrollIntoView({ behavior })
        }}
      >
        {language === 'id' ? 'Lewati ke konten' : 'Skip to content'}
      </button>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentDirectoryPage />} />
          <Route path="/students/:studentId" element={<StudentProfilePage />} />
          <Route path="/teacher" element={<TeacherProfilePage />} />
          <Route path="/memories" element={<ArchivePage section={t.nav.memories} subtitle={t.pages.memories} />} />
          <Route path="/journey" element={<ArchivePage section={t.nav.journey} subtitle={t.pages.journey} />} />
          <Route path="/messages" element={<ArchivePage section={t.nav.messages} subtitle={t.pages.messages} />} />
          <Route path="/archive" element={<ArchivePage section={t.nav.archive} subtitle={t.pages.archive} />} />
          <Route path="*" element={<ArchivePage section="404" subtitle={t.pages.missing} />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
